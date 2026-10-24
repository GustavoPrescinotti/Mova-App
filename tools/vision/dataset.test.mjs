import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { avaliarModelo, dividirPorParticipante, treinarModelo, validarRegistros } from './dataset.mjs';

// Dados sintéticos servem apenas para verificar software; não medem desempenho clínico.
function registroSintetico(pessoa, sessao, classe, timestampMs = 0) {
    const landmarks = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 1 }));
    for (const [indice, x, y] of [[11, 0.4, 0.3], [12, 0.6, 0.3], [23, 0.43, 0.6], [24, 0.57, 0.6],
        [14, 0.7, 0.45], [16, classe === 'final' ? 0.65 : 0.8, classe === 'final' ? 0.2 : 0.6]]) {
        landmarks[indice] = { x, y, z: 0, visibility: 1 };
    }
    return {
        versao: 1, participanteId: pessoa, sessaoId: sessao, exercicioId: 'teste-sintetico',
        classe, timestampMs, landmarks, sintetico: true,
    };
}

function datasetSintetico() {
    return Array.from({ length: 6 }, (_, pessoa) => Array.from({ length: 2 }, (_, sessao) => [
        registroSintetico(`p-${pessoa}`, `s-${pessoa}-${sessao}`, 'inicio'),
        registroSintetico(`p-${pessoa}`, `s-${pessoa}-${sessao}`, 'final', 100),
    ]).flat()).flat();
}

const OPCOES = { lado: 'direito', pares: [[12, 14], [14, 16], [12, 16]] };

test('divisão mantém todas as sessões de uma pessoa no mesmo grupo', () => {
    const dataset = datasetSintetico();
    const divisao = dividirPorParticipante(dataset);
    const conjuntos = ['treino', 'validacao', 'teste'].map((nome) => new Set(divisao[nome].map((registro) => registro.participanteId)));
    for (const pessoa of new Set(dataset.map((registro) => registro.participanteId))) {
        assert.equal(conjuntos.filter((conjunto) => conjunto.has(pessoa)).length, 1);
    }
    assert.deepEqual(dividirPorParticipante([...dataset].reverse()).grupos, divisao.grupos);
    assert.equal(divisao.treino.length + divisao.validacao.length + divisao.teste.length, dataset.length);
});

test('treino e avaliação sintéticos geram artefato finito e relatório sem IDs brutos', () => {
    const { modelo, relatorio } = treinarModelo(datasetSintetico(), OPCOES);
    assert.equal(modelo.tipo, 'mova-pose-knn');
    assert.equal(modelo.exercicioId, 'teste-sintetico');
    assert.equal(modelo.metadados.aprovadoClinicamente, false);
    assert.ok(modelo.amostras.every((amostra) => amostra.embedding.every(Number.isFinite)));
    assert.equal(JSON.stringify(modelo).includes('p-0'), false);
    assert.equal(relatorio.teste.acuraciaBalanceada, 1);
    assert.equal(relatorio.teste.matrizConfusao.inicio.inicio, 2);
    assert.ok(relatorio.avisos.length > 0);
});

test('avaliação recusa mesma pessoa em outra sessão e mesma sessão em outra pessoa', () => {
    const dataset = datasetSintetico();
    const divisao = dividirPorParticipante(dataset);
    const { modelo } = treinarModelo(dataset, OPCOES);
    const pessoaTreino = divisao.treino[0].participanteId;
    const sessaoTreino = divisao.treino[0].sessaoId;
    for (const [pessoa, sessao] of [[pessoaTreino, 'sessao-nova'], ['pessoa-nova', sessaoTreino]]) {
        assert.throws(() => avaliarModelo([
            registroSintetico(pessoa, sessao, 'inicio'), registroSintetico(pessoa, sessao, 'final', 100),
        ], modelo), /recusada/);
    }
});

test('rejeições contam como falsos negativos e reduzem cobertura', () => {
    const { modelo } = treinarModelo(datasetSintetico(), OPCOES);
    const dataset = [registroSintetico('nova', 'nova-s', 'inicio'), registroSintetico('nova', 'nova-s', 'final', 100)];
    dataset[1].landmarks[16] = null;
    const relatorio = avaliarModelo(dataset, modelo);
    assert.equal(relatorio.acuracia, 0.5);
    assert.equal(relatorio.acuraciaBalanceada, 0.5);
    assert.equal(relatorio.cobertura, 0.5);
    assert.equal(relatorio.porClasse.final.falsosNegativos, 1);
    assert.equal(relatorio.matrizConfusao.final.__desconhecido__, 1);
});

test('negativos anotados medem falsos positivos e classes ausentes ficam explícitas', () => {
    const { modelo } = treinarModelo(datasetSintetico(), OPCOES);
    const dataset = [registroSintetico('nova', 'nova-s', 'inicio'), registroSintetico('nova', 'nova-s', 'inicio', 100)];
    dataset[1].classe = 'negativo'; // A mesma geometria rotulada como negativa testa o relatório.
    const relatorio = avaliarModelo(dataset, modelo);
    assert.equal(relatorio.porClasse.inicio.falsosPositivos, 1);
    assert.equal(relatorio.porClasse.inicio.taxaFalsosPositivos, 1);
    assert.equal(relatorio.porClasse.final.sensibilidade, null);
    assert.equal(relatorio.porClasse.negativo.sensibilidade, 0);
});

test('entrada não mistura exercícios, pessoas/sessões, versões ou conjuntos pequenos', () => {
    const dataset = datasetSintetico();
    const apenasDuasPessoas = dataset.filter((registro) => ['p-0', 'p-1'].includes(registro.participanteId));
    assert.throws(() => treinarModelo(apenasDuasPessoas, OPCOES), /3 pessoas/);
    for (const alterar of [
        (dados) => { dados[0].exercicioId = 'outro'; },
        (dados) => { dados[0].versao = 2; },
        (dados) => { dados[0].timestampMs = NaN; },
        (dados) => { dados[0].landmarks.pop(); },
        (dados) => { dados[0].sessaoId = dados[4].sessaoId; },
    ]) {
        const dados = structuredClone(dataset);
        alterar(dados);
        assert.throws(() => validarRegistros(dados));
    }
});

test('CLI treina, avalia pessoas novas e faz replay sem sobrescrever arquivo', async () => {
    const pasta = await mkdtemp(join(tmpdir(), 'mova-vision-sintetico-'));
    const cli = fileURLToPath(new URL('./cli.mjs', import.meta.url));
    const dataset = join(pasta, 'coleta.jsonl');
    const modelo = join(pasta, 'modelo.json');
    const relatorio = join(pasta, 'treino.json');
    const independente = join(pasta, 'independente.jsonl');
    const replay = join(pasta, 'replay.jsonl');
    const pares = join(pasta, 'pares.json');
    try {
        await writeFile(dataset, datasetSintetico().map((registro) => JSON.stringify(registro)).join('\n'));
        await writeFile(pares, JSON.stringify(OPCOES.pares));
        const invocar = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8', stdio: 'pipe' });
        const treino = JSON.parse(invocar('train', '--data', dataset, '--out', modelo, '--report', relatorio,
            '--side', 'direito', '--pairs', pares));
        assert.ok(treino.amostras > 0);
        const dadosNovos = [registroSintetico('novo', 'nova-s', 'inicio'), registroSintetico('novo', 'nova-s', 'final', 100)];
        await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        const avaliacao = JSON.parse(invocar('evaluate', '--data', independente, '--model', modelo,
            '--report', join(pasta, 'independente.json')));
        assert.equal(avaliacao.acuracia, 1);
        const resumo = JSON.parse(invocar('replay', '--data', independente, '--model', modelo, '--out', replay));
        assert.equal(resumo.erroMedioAbsolutoAnguloGraus, null);
        assert.equal(resumo.erroMedioAbsolutoRepeticoes, null);
        assert.equal(resumo.registros, 2);
        const linhas = (await readFile(replay, 'utf8')).trim().split('\n').map((linha) => JSON.parse(linha));
        assert.equal(linhas[1].classificacao.classe, 'final');
        assert.throws(() => invocar('replay', '--data', independente, '--model', modelo, '--out', replay), /EEXIST/);

        const prescricao = join(pasta, 'prescricao.json');
        await writeFile(prescricao, JSON.stringify({
            id_exercicio: 'teste-sintetico', numero_articulacao: 14, angulo_inicial: 180, angulo_final: 60,
            tolerancia: 15, series: 1, repeticoes: 2, compensacoes: [],
        }));
        dadosNovos[0].groundTruth = { angulo: 180, repeticoes: 0 };
        dadosNovos[1].groundTruth = { angulo: 25, repeticoes: 0 };
        await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        const resumoMotor = JSON.parse(invocar('replay', '--data', independente, '--model', modelo,
            '--config', prescricao, '--out', join(pasta, 'replay-motor.jsonl')));
        assert.equal(resumoMotor.quadrosComAnguloAnotado, 2);
        assert.equal(resumoMotor.quadrosAnguloAnotadosEComparaveis, 2);
        assert.ok(Number.isFinite(resumoMotor.erroMedioAbsolutoAnguloGraus));
        assert.equal(resumoMotor.erroMedioAbsolutoRepeticoes, 0);

        delete dadosNovos[1].groundTruth;
        await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        const resumoParcial = JSON.parse(invocar('replay', '--data', independente, '--model', modelo,
            '--config', prescricao, '--out', join(pasta, 'replay-parcial.jsonl')));
        assert.equal(resumoParcial.sessoesComContagemAnotada, 0);
        assert.equal(resumoParcial.erroMedioAbsolutoRepeticoes, null);
    } finally {
        await rm(pasta, { recursive: true, force: true });
    }
});
