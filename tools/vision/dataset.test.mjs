// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
// Importa os módulos ou valores indicados: import { tmpdir } from 'node:os';
import { tmpdir } from 'node:os';
// Importa os módulos ou valores indicados: import { join } from 'node:path';
import { join } from 'node:path';
// Importa os módulos ou valores indicados: import { execFileSync } from 'node:child_process';
import { execFileSync } from 'node:child_process';
// Importa os módulos ou valores indicados: import { fileURLToPath } from 'node:url';
import { fileURLToPath } from 'node:url';
// Importa os módulos ou valores indicados: import { avaliarModelo, dividirPorParticipante, treinarModelo, validarRegistros } from './dataset.mj
import { avaliarModelo, dividirPorParticipante, treinarModelo, validarRegistros } from './dataset.mjs';

// Dados sintéticos servem apenas para verificar software; não medem desempenho clínico.
// Define uma função para agrupar este comportamento: function registroSintetico(pessoa, sessao, classe, timestampMs = 0) {
function registroSintetico(pessoa, sessao, classe, timestampMs = 0) {
    // Declara ou atualiza os dados usados por este trecho: const landmarks = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 1 }));
    const landmarks = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 1 }));
    // Repete este bloco conforme a condição indicada: for (const [indice, x, y] of [[11, 0.4, 0.3], [12, 0.6, 0.3], [23, 0.43, 0.6], [24, 0.57, 0.6],
    for (const [indice, x, y] of [[11, 0.4, 0.3], [12, 0.6, 0.3], [23, 0.43, 0.6], [24, 0.57, 0.6],
        // Abre ou continua uma estrutura de dados ou chamada: [14, 0.7, 0.45], [16, classe === 'final' ? 0.65 : 0.8, classe === 'final' ? 0.2 : 0.6]]) {
        [14, 0.7, 0.45], [16, classe === 'final' ? 0.65 : 0.8, classe === 'final' ? 0.2 : 0.6]]) {
        // Atribui o valor calculado a partir desta expressão: landmarks[indice] = { x, y, z: 0, visibility: 1 };
        landmarks[indice] = { x, y, z: 0, visibility: 1 };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: versao: 1, participanteId: pessoa, sessaoId: sessao, exercicioId: 'teste-sintetico',
        versao: 1, participanteId: pessoa, sessaoId: sessao, exercicioId: 'teste-sintetico',
        // Continua a instrução iniciada nas linhas anteriores: classe, timestampMs, landmarks, sintetico: true,
        classe, timestampMs, landmarks, sintetico: true,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function datasetSintetico() {
function datasetSintetico() {
    // Devolve o resultado desta função: return Array.from({ length: 6 }, (_, pessoa) => Array.from({ length: 2 }, (_, sessao) => [
    return Array.from({ length: 6 }, (_, pessoa) => Array.from({ length: 2 }, (_, sessao) => [
        // Continua a instrução iniciada nas linhas anteriores: registroSintetico(`p-${pessoa}`, `s-${pessoa}-${sessao}`, 'inicio'),
        registroSintetico(`p-${pessoa}`, `s-${pessoa}-${sessao}`, 'inicio'),
        // Continua a instrução iniciada nas linhas anteriores: registroSintetico(`p-${pessoa}`, `s-${pessoa}-${sessao}`, 'final', 100),
        registroSintetico(`p-${pessoa}`, `s-${pessoa}-${sessao}`, 'final', 100),
    // Continua a instrução iniciada nas linhas anteriores: ]).flat()).flat();
    ]).flat()).flat();
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const OPCOES = { lado: 'direito', pares: [[12, 14], [14, 16], [12, 16]] };
const OPCOES = { lado: 'direito', pares: [[12, 14], [14, 16], [12, 16]] };

// Continua a instrução iniciada nas linhas anteriores: test('divisão mantém todas as sessões de uma pessoa no mesmo grupo', () => {
test('divisão mantém todas as sessões de uma pessoa no mesmo grupo', () => {
    // Declara ou atualiza os dados usados por este trecho: const dataset = datasetSintetico();
    const dataset = datasetSintetico();
    // Declara ou atualiza os dados usados por este trecho: const divisao = dividirPorParticipante(dataset);
    const divisao = dividirPorParticipante(dataset);
    // Declara ou atualiza os dados usados por este trecho: const conjuntos = ['treino', 'validacao', 'teste'].map((nome) => new Set(divisao[nome].map((registro) =>
    const conjuntos = ['treino', 'validacao', 'teste'].map((nome) => new Set(divisao[nome].map((registro) => registro.participanteId)));
    // Repete este bloco conforme a condição indicada: for (const pessoa of new Set(dataset.map((registro) => registro.participanteId))) {
    for (const pessoa of new Set(dataset.map((registro) => registro.participanteId))) {
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(conjuntos.filter((conjunto) => conjunto.has(pessoa)).length, 1);
        assert.equal(conjuntos.filter((conjunto) => conjunto.has(pessoa)).length, 1);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(dividirPorParticipante([...dataset].reverse()).grupos, divisao.grupos);
    assert.deepEqual(dividirPorParticipante([...dataset].reverse()).grupos, divisao.grupos);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(divisao.treino.length + divisao.validacao.length + divisao.teste.length, dataset.length);
    assert.equal(divisao.treino.length + divisao.validacao.length + divisao.teste.length, dataset.length);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('treino e avaliação sintéticos geram artefato finito e relatório sem IDs brutos', () => {
test('treino e avaliação sintéticos geram artefato finito e relatório sem IDs brutos', () => {
    // Declara ou atualiza os dados usados por este trecho: const { modelo, relatorio } = treinarModelo(datasetSintetico(), OPCOES);
    const { modelo, relatorio } = treinarModelo(datasetSintetico(), OPCOES);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(modelo.tipo, 'mova-pose-knn');
    assert.equal(modelo.tipo, 'mova-pose-knn');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(modelo.exercicioId, 'teste-sintetico');
    assert.equal(modelo.exercicioId, 'teste-sintetico');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(modelo.metadados.aprovadoClinicamente, false);
    assert.equal(modelo.metadados.aprovadoClinicamente, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.ok(modelo.amostras.every((amostra) => amostra.embedding.every(Number.isFinite)));
    assert.ok(modelo.amostras.every((amostra) => amostra.embedding.every(Number.isFinite)));
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(JSON.stringify(modelo).includes('p-0'), false);
    assert.equal(JSON.stringify(modelo).includes('p-0'), false);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.teste.acuraciaBalanceada, 1);
    assert.equal(relatorio.teste.acuraciaBalanceada, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.teste.matrizConfusao.inicio.inicio, 2);
    assert.equal(relatorio.teste.matrizConfusao.inicio.inicio, 2);
    // Continua a instrução iniciada nas linhas anteriores: assert.ok(relatorio.avisos.length > 0);
    assert.ok(relatorio.avisos.length > 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('avaliação recusa mesma pessoa em outra sessão e mesma sessão em outra pessoa', () => {
test('avaliação recusa mesma pessoa em outra sessão e mesma sessão em outra pessoa', () => {
    // Declara ou atualiza os dados usados por este trecho: const dataset = datasetSintetico();
    const dataset = datasetSintetico();
    // Declara ou atualiza os dados usados por este trecho: const divisao = dividirPorParticipante(dataset);
    const divisao = dividirPorParticipante(dataset);
    // Declara ou atualiza os dados usados por este trecho: const { modelo } = treinarModelo(dataset, OPCOES);
    const { modelo } = treinarModelo(dataset, OPCOES);
    // Declara ou atualiza os dados usados por este trecho: const pessoaTreino = divisao.treino[0].participanteId;
    const pessoaTreino = divisao.treino[0].participanteId;
    // Declara ou atualiza os dados usados por este trecho: const sessaoTreino = divisao.treino[0].sessaoId;
    const sessaoTreino = divisao.treino[0].sessaoId;
    // Repete este bloco conforme a condição indicada: for (const [pessoa, sessao] of [[pessoaTreino, 'sessao-nova'], ['pessoa-nova', sessaoTreino]]) {
    for (const [pessoa, sessao] of [[pessoaTreino, 'sessao-nova'], ['pessoa-nova', sessaoTreino]]) {
        // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => avaliarModelo([
        assert.throws(() => avaliarModelo([
            // Continua a instrução iniciada nas linhas anteriores: registroSintetico(pessoa, sessao, 'inicio'), registroSintetico(pessoa, sessao, 'final', 100),
            registroSintetico(pessoa, sessao, 'inicio'), registroSintetico(pessoa, sessao, 'final', 100),
        // Continua a instrução iniciada nas linhas anteriores: ], modelo), /recusada/);
        ], modelo), /recusada/);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('rejeições contam como falsos negativos e reduzem cobertura', () => {
test('rejeições contam como falsos negativos e reduzem cobertura', () => {
    // Declara ou atualiza os dados usados por este trecho: const { modelo } = treinarModelo(datasetSintetico(), OPCOES);
    const { modelo } = treinarModelo(datasetSintetico(), OPCOES);
    // Declara ou atualiza os dados usados por este trecho: const dataset = [registroSintetico('nova', 'nova-s', 'inicio'), registroSintetico('nova', 'nova-s', 'fina
    const dataset = [registroSintetico('nova', 'nova-s', 'inicio'), registroSintetico('nova', 'nova-s', 'final', 100)];
    // Atribui o valor calculado a partir desta expressão: dataset[1].landmarks[16] = null;
    dataset[1].landmarks[16] = null;
    // Declara ou atualiza os dados usados por este trecho: const relatorio = avaliarModelo(dataset, modelo);
    const relatorio = avaliarModelo(dataset, modelo);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.acuracia, 0.5);
    assert.equal(relatorio.acuracia, 0.5);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.acuraciaBalanceada, 0.5);
    assert.equal(relatorio.acuraciaBalanceada, 0.5);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.cobertura, 0.5);
    assert.equal(relatorio.cobertura, 0.5);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.porClasse.final.falsosNegativos, 1);
    assert.equal(relatorio.porClasse.final.falsosNegativos, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.matrizConfusao.final.__desconhecido__, 1);
    assert.equal(relatorio.matrizConfusao.final.__desconhecido__, 1);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('negativos anotados medem falsos positivos e classes ausentes ficam explícitas', () => {
test('negativos anotados medem falsos positivos e classes ausentes ficam explícitas', () => {
    // Declara ou atualiza os dados usados por este trecho: const { modelo } = treinarModelo(datasetSintetico(), OPCOES);
    const { modelo } = treinarModelo(datasetSintetico(), OPCOES);
    // Declara ou atualiza os dados usados por este trecho: const dataset = [registroSintetico('nova', 'nova-s', 'inicio'), registroSintetico('nova', 'nova-s', 'inic
    const dataset = [registroSintetico('nova', 'nova-s', 'inicio'), registroSintetico('nova', 'nova-s', 'inicio', 100)];
    // Atribui o valor calculado a partir desta expressão: dataset[1].classe = 'negativo'; // A mesma geometria rotulada como negativa testa o relatório.
    dataset[1].classe = 'negativo'; // A mesma geometria rotulada como negativa testa o relatório.
    // Declara ou atualiza os dados usados por este trecho: const relatorio = avaliarModelo(dataset, modelo);
    const relatorio = avaliarModelo(dataset, modelo);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.porClasse.inicio.falsosPositivos, 1);
    assert.equal(relatorio.porClasse.inicio.falsosPositivos, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.porClasse.inicio.taxaFalsosPositivos, 1);
    assert.equal(relatorio.porClasse.inicio.taxaFalsosPositivos, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.porClasse.final.sensibilidade, null);
    assert.equal(relatorio.porClasse.final.sensibilidade, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(relatorio.porClasse.negativo.sensibilidade, 0);
    assert.equal(relatorio.porClasse.negativo.sensibilidade, 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('entrada não mistura exercícios, pessoas/sessões, versões ou conjuntos pequenos', () => {
test('entrada não mistura exercícios, pessoas/sessões, versões ou conjuntos pequenos', () => {
    // Declara ou atualiza os dados usados por este trecho: const dataset = datasetSintetico();
    const dataset = datasetSintetico();
    // Declara ou atualiza os dados usados por este trecho: const apenasDuasPessoas = dataset.filter((registro) => ['p-0', 'p-1'].includes(registro.participanteId));
    const apenasDuasPessoas = dataset.filter((registro) => ['p-0', 'p-1'].includes(registro.participanteId));
    // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => treinarModelo(apenasDuasPessoas, OPCOES), /3 pessoas/);
    assert.throws(() => treinarModelo(apenasDuasPessoas, OPCOES), /3 pessoas/);
    // Repete este bloco conforme a condição indicada: for (const alterar of [
    for (const alterar of [
        // Abre ou continua uma estrutura de dados ou chamada: (dados) => { dados[0].exercicioId = 'outro'; },
        (dados) => { dados[0].exercicioId = 'outro'; },
        // Abre ou continua uma estrutura de dados ou chamada: (dados) => { dados[0].versao = 2; },
        (dados) => { dados[0].versao = 2; },
        // Abre ou continua uma estrutura de dados ou chamada: (dados) => { dados[0].timestampMs = NaN; },
        (dados) => { dados[0].timestampMs = NaN; },
        // Abre ou continua uma estrutura de dados ou chamada: (dados) => { dados[0].landmarks.pop(); },
        (dados) => { dados[0].landmarks.pop(); },
        // Abre ou continua uma estrutura de dados ou chamada: (dados) => { dados[0].sessaoId = dados[4].sessaoId; },
        (dados) => { dados[0].sessaoId = dados[4].sessaoId; },
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Declara ou atualiza os dados usados por este trecho: const dados = structuredClone(dataset);
        const dados = structuredClone(dataset);
        // Continua a instrução iniciada nas linhas anteriores: alterar(dados);
        alterar(dados);
        // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => validarRegistros(dados));
        assert.throws(() => validarRegistros(dados));
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('CLI treina, avalia pessoas novas e faz replay sem sobrescrever arquivo', async () => {
test('CLI treina, avalia pessoas novas e faz replay sem sobrescrever arquivo', async () => {
    // Declara ou atualiza os dados usados por este trecho: const pasta = await mkdtemp(join(tmpdir(), 'mova-vision-sintetico-'));
    const pasta = await mkdtemp(join(tmpdir(), 'mova-vision-sintetico-'));
    // Declara ou atualiza os dados usados por este trecho: const cli = fileURLToPath(new URL('./cli.mjs', import.meta.url));
    const cli = fileURLToPath(new URL('./cli.mjs', import.meta.url));
    // Declara ou atualiza os dados usados por este trecho: const dataset = join(pasta, 'coleta.jsonl');
    const dataset = join(pasta, 'coleta.jsonl');
    // Declara ou atualiza os dados usados por este trecho: const modelo = join(pasta, 'modelo.json');
    const modelo = join(pasta, 'modelo.json');
    // Declara ou atualiza os dados usados por este trecho: const relatorio = join(pasta, 'treino.json');
    const relatorio = join(pasta, 'treino.json');
    // Declara ou atualiza os dados usados por este trecho: const independente = join(pasta, 'independente.jsonl');
    const independente = join(pasta, 'independente.jsonl');
    // Declara ou atualiza os dados usados por este trecho: const replay = join(pasta, 'replay.jsonl');
    const replay = join(pasta, 'replay.jsonl');
    // Declara ou atualiza os dados usados por este trecho: const pares = join(pasta, 'pares.json');
    const pares = join(pasta, 'pares.json');
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Aguarda a conclusão da operação assíncrona: await writeFile(dataset, datasetSintetico().map((registro) => JSON.stringify(registro)).join('\n'));
        await writeFile(dataset, datasetSintetico().map((registro) => JSON.stringify(registro)).join('\n'));
        // Aguarda a conclusão da operação assíncrona: await writeFile(pares, JSON.stringify(OPCOES.pares));
        await writeFile(pares, JSON.stringify(OPCOES.pares));
        // Declara ou atualiza os dados usados por este trecho: const invocar = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8', stdio: 'p
        const invocar = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8', stdio: 'pipe' });
        // Declara ou atualiza os dados usados por este trecho: const treino = JSON.parse(invocar('train', '--data', dataset, '--out', modelo, '--report', relatorio,
        const treino = JSON.parse(invocar('train', '--data', dataset, '--out', modelo, '--report', relatorio,
            // Continua a instrução iniciada nas linhas anteriores: '--side', 'direito', '--pairs', pares));
            '--side', 'direito', '--pairs', pares));
        // Continua a instrução iniciada nas linhas anteriores: assert.ok(treino.amostras > 0);
        assert.ok(treino.amostras > 0);
        // Declara ou atualiza os dados usados por este trecho: const dadosNovos = [registroSintetico('novo', 'nova-s', 'inicio'), registroSintetico('novo', 'nova-s', 'f
        const dadosNovos = [registroSintetico('novo', 'nova-s', 'inicio'), registroSintetico('novo', 'nova-s', 'final', 100)];
        // Aguarda a conclusão da operação assíncrona: await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        // Declara ou atualiza os dados usados por este trecho: const avaliacao = JSON.parse(invocar('evaluate', '--data', independente, '--model', modelo,
        const avaliacao = JSON.parse(invocar('evaluate', '--data', independente, '--model', modelo,
            // Continua a instrução iniciada nas linhas anteriores: '--report', join(pasta, 'independente.json')));
            '--report', join(pasta, 'independente.json')));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliacao.acuracia, 1);
        assert.equal(avaliacao.acuracia, 1);
        // Declara ou atualiza os dados usados por este trecho: const resumo = JSON.parse(invocar('replay', '--data', independente, '--model', modelo, '--out', replay));
        const resumo = JSON.parse(invocar('replay', '--data', independente, '--model', modelo, '--out', replay));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumo.erroMedioAbsolutoAnguloGraus, null);
        assert.equal(resumo.erroMedioAbsolutoAnguloGraus, null);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumo.erroMedioAbsolutoRepeticoes, null);
        assert.equal(resumo.erroMedioAbsolutoRepeticoes, null);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumo.registros, 2);
        assert.equal(resumo.registros, 2);
        // Declara ou atualiza os dados usados por este trecho: const linhas = (await readFile(replay, 'utf8')).trim().split('\n').map((linha) => JSON.parse(linha));
        const linhas = (await readFile(replay, 'utf8')).trim().split('\n').map((linha) => JSON.parse(linha));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(linhas[1].classificacao.classe, 'final');
        assert.equal(linhas[1].classificacao.classe, 'final');
        // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => invocar('replay', '--data', independente, '--model', modelo, '--out', replay), /EEXIST/);
        assert.throws(() => invocar('replay', '--data', independente, '--model', modelo, '--out', replay), /EEXIST/);

        // Declara ou atualiza os dados usados por este trecho: const prescricao = join(pasta, 'prescricao.json');
        const prescricao = join(pasta, 'prescricao.json');
        // Aguarda a conclusão da operação assíncrona: await writeFile(prescricao, JSON.stringify({
        await writeFile(prescricao, JSON.stringify({
            // Continua a instrução iniciada nas linhas anteriores: id_exercicio: 'teste-sintetico', numero_articulacao: 14, angulo_inicial: 180, angulo_final: 60,
            id_exercicio: 'teste-sintetico', numero_articulacao: 14, angulo_inicial: 180, angulo_final: 60,
            // Continua a instrução iniciada nas linhas anteriores: tolerancia: 15, series: 1, repeticoes: 2, compensacoes: [],
            tolerancia: 15, series: 1, repeticoes: 2, compensacoes: [],
        // Fecha a estrutura aberta nas linhas anteriores.
        }));
        // Atribui o valor calculado a partir desta expressão: dadosNovos[0].groundTruth = { angulo: 180, repeticoes: 0 };
        dadosNovos[0].groundTruth = { angulo: 180, repeticoes: 0 };
        // Atribui o valor calculado a partir desta expressão: dadosNovos[1].groundTruth = { angulo: 25, repeticoes: 0 };
        dadosNovos[1].groundTruth = { angulo: 25, repeticoes: 0 };
        // Aguarda a conclusão da operação assíncrona: await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        // Declara ou atualiza os dados usados por este trecho: const resumoMotor = JSON.parse(invocar('replay', '--data', independente, '--model', modelo,
        const resumoMotor = JSON.parse(invocar('replay', '--data', independente, '--model', modelo,
            // Continua a instrução iniciada nas linhas anteriores: '--config', prescricao, '--out', join(pasta, 'replay-motor.jsonl')));
            '--config', prescricao, '--out', join(pasta, 'replay-motor.jsonl')));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumoMotor.quadrosComAnguloAnotado, 2);
        assert.equal(resumoMotor.quadrosComAnguloAnotado, 2);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumoMotor.quadrosAnguloAnotadosEComparaveis, 2);
        assert.equal(resumoMotor.quadrosAnguloAnotadosEComparaveis, 2);
        // Continua a instrução iniciada nas linhas anteriores: assert.ok(Number.isFinite(resumoMotor.erroMedioAbsolutoAnguloGraus));
        assert.ok(Number.isFinite(resumoMotor.erroMedioAbsolutoAnguloGraus));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumoMotor.erroMedioAbsolutoRepeticoes, 0);
        assert.equal(resumoMotor.erroMedioAbsolutoRepeticoes, 0);

        // Continua a instrução iniciada nas linhas anteriores: delete dadosNovos[1].groundTruth;
        delete dadosNovos[1].groundTruth;
        // Aguarda a conclusão da operação assíncrona: await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        await writeFile(independente, dadosNovos.map((registro) => JSON.stringify(registro)).join('\n'));
        // Declara ou atualiza os dados usados por este trecho: const resumoParcial = JSON.parse(invocar('replay', '--data', independente, '--model', modelo,
        const resumoParcial = JSON.parse(invocar('replay', '--data', independente, '--model', modelo,
            // Continua a instrução iniciada nas linhas anteriores: '--config', prescricao, '--out', join(pasta, 'replay-parcial.jsonl')));
            '--config', prescricao, '--out', join(pasta, 'replay-parcial.jsonl')));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumoParcial.sessoesComContagemAnotada, 0);
        assert.equal(resumoParcial.sessoesComContagemAnotada, 0);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumoParcial.erroMedioAbsolutoRepeticoes, null);
        assert.equal(resumoParcial.erroMedioAbsolutoRepeticoes, null);
    // Continua a instrução iniciada nas linhas anteriores: } finally {
    } finally {
        // Aguarda a conclusão da operação assíncrona: await rm(pasta, { recursive: true, force: true });
        await rm(pasta, { recursive: true, force: true });
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});
