#!/usr/bin/env node
// Ferramentas locais. Nenhuma conexão de rede, envio de vídeo ou paciente sintético é necessário.
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { Buffer } from 'node:buffer';
import { dirname, resolve } from 'node:path';
import { criarClassificador } from '../../services/vision/classificador.js';
import {
    avaliarModelo, obterPontosRegistro, treinarModelo, validarRegistros,
} from './dataset.mjs';

const AJUDA = `Uso (Node 22 ou superior, sem dependências adicionais):
  node tools/vision/cli.mjs train --data vision-data/coleta.jsonl --out vision-models/modelo.json --report vision-models/treino.json --side direito --space world
  node tools/vision/cli.mjs evaluate --data vision-data/pessoas-novas.jsonl --model vision-models/modelo.json --report vision-models/teste-independente.json
  node tools/vision/cli.mjs replay --data vision-data/video-anotado.jsonl --model vision-models/modelo.json --out vision-models/replay.jsonl

Opções de treino:
  --space imagem|world      tipo de coordenada (padrão: imagem)
  --side esquerdo|direito|bilateral (padrão: bilateral)
  --pairs pares.json        lista opcional de pares de índices MediaPipe
  --max-per-class 200       limite de embeddings por classe (1 a 1000)
  --seed mova-v1            divisão determinística POR PESSOA
  --distance 0.25           raio máximo; ajustar só na validação
  --confidence 0.7          voto mínimo heurístico
  --margin 0.15             diferença mínima entre as duas primeiras classes

Replay aceita --config exercicio.json para executar também o motor de repetições.
Use dados reais autorizados e pseudônimos. Três participantes são o mínimo técnico
para separar treino/validação/teste; uma validação clínica exige coleta muito maior.
JSONL: {versao:1, participanteId, sessaoId, exercicioId, classe, timestampMs,
        landmarks:[33 pontos], worldLandmarks?:[33 pontos],
        groundTruth?:{angulo:number,repeticoes:number}}
Consulte docs/VISAO_TREINAMENTO.md antes de interpretar os escores.`;

function argumentos(args) {
    const [comando, ...restante] = args;
    if (!comando || ['--help', '-h', 'help'].includes(comando)) return { comando: 'help', opcoes: {} };
    if (!['train', 'evaluate', 'replay'].includes(comando)) throw new Error(`Comando desconhecido: ${comando}`);
    const permitidos = new Set(['data', 'out', 'report', 'model', 'space', 'side', 'pairs',
        'max-per-class', 'seed', 'distance', 'confidence', 'margin', 'config']);
    const opcoes = {};
    for (let indice = 0; indice < restante.length; indice += 2) {
        const chave = restante[indice];
        const valor = restante[indice + 1];
        if (!chave?.startsWith('--') || !permitidos.has(chave.slice(2)) || valor === undefined || valor.startsWith('--')) {
            throw new Error(`Opção inválida ou sem valor: ${chave}`);
        }
        if (opcoes[chave.slice(2)] !== undefined) throw new Error(`Opção repetida: ${chave}`);
        opcoes[chave.slice(2)] = valor;
    }
    if (!opcoes.data) throw new Error('Informe --data arquivo.jsonl.');
    if (comando === 'train' && (!opcoes.out || !opcoes.report)) throw new Error('Treino exige --out e --report.');
    if (comando !== 'train' && !opcoes.model) throw new Error('Informe --model modelo.json.');
    if (comando === 'evaluate' && !opcoes.report) throw new Error('Avaliação exige --report.');
    if (comando === 'replay' && !opcoes.out) throw new Error('Replay exige --out.');
    const entradas = [opcoes.data, opcoes.model, opcoes.config, opcoes.pairs].filter(Boolean).map((arquivo) => resolve(arquivo));
    const saidas = [opcoes.out, opcoes.report].filter(Boolean).map((arquivo) => resolve(arquivo));
    if (saidas.some((arquivo) => entradas.includes(arquivo)) || new Set(saidas).size !== saidas.length) {
        throw new Error('Os caminhos de saída precisam ser distintos das entradas e entre si.');
    }
    return { comando, opcoes };
}

async function lerJson(caminho, limite = 5 * 1024 * 1024) {
    if ((await stat(caminho)).size > limite) throw new Error(`JSON excede limite de ${limite} bytes: ${caminho}`);
    return JSON.parse((await readFile(caminho, 'utf8')).replace(/^\uFEFF/, ''));
}

async function lerDataset(caminho) {
    if ((await stat(caminho)).size > 512 * 1024 * 1024) throw new Error('JSONL excede 512 MB. Divida a coleta.');
    const texto = (await readFile(caminho, 'utf8')).replace(/^\uFEFF/, '');
    const registros = texto.split(/\r?\n/).filter((linha) => linha.trim()).map((linha, indice) => {
        try { return JSON.parse(linha); }
        catch { throw new Error(`JSON inválido na linha ${indice + 1}.`); }
    });
    validarRegistros(registros);
    return registros;
}

async function salvar(caminho, conteudo) {
    await mkdir(dirname(resolve(caminho)), { recursive: true });
    // Não sobrescreve datasets, modelos ou relatórios antigos por engano.
    await writeFile(caminho, conteudo, { encoding: 'utf8', flag: 'wx' });
}

function numero(opcoes, nome, padrao) {
    if (opcoes[nome] === undefined) return padrao;
    const valor = Number(opcoes[nome]);
    if (!Number.isFinite(valor)) throw new Error(`Opção --${nome} precisa ser um número finito.`);
    return valor;
}

async function replay(registros, modelo, opcoes) {
    const classificador = criarClassificador(modelo);
    if (registros.some((registro) => registro.exercicioId !== modelo.exercicioId)) {
        throw new Error('Exercício do replay não corresponde ao modelo.');
    }
    let motor = null;
    let config = null;
    if (opcoes.config) {
        motor = await import('../../services/vision/processamento.js');
        const { prepararConfiguracao } = await import('../../services/vision/configuracao.js');
        config = prepararConfiguracao(await lerJson(opcoes.config));
    }
    const sessoes = new Map();
    const resultados = [];
    const errosAngulo = [];
    const errosRepeticoes = [];
    let quadrosComAnguloAnotado = 0;
    let rejeicoes = 0;
    for (const registro of registros) {
        const chave = `${registro.participanteId}\u0000${registro.sessaoId}`;
        let sessao = sessoes.get(chave);
        if (!sessao) {
            sessao = { ultimoTimestamp: -1, estado: motor?.criarSessaoExercicio(), groundTruthRepeticoes: null };
            sessoes.set(chave, sessao);
        }
        if (registro.timestampMs <= sessao.ultimoTimestamp) {
            throw new Error('Replay exige timestamps estritamente crescentes dentro de cada sessão.');
        }
        sessao.ultimoTimestamp = registro.timestampMs;
        const classificacao = classificador.classificar(obterPontosRegistro(registro, modelo.espaco), {
            exercicioId: registro.exercicioId, lado: modelo.lado, espaco: modelo.espaco,
        });
        if (!classificacao.valido) rejeicoes += 1;
        let motorResultado = null;
        if (motor) {
            sessao.estado = motor.processarQuadro(sessao.estado, {
                landmarks: registro.landmarks,
                worldLandmarks: obterPontosRegistro(registro, 'world'),
                imageWidth: registro.imageWidth,
                imageHeight: registro.imageHeight,
                timestampMs: registro.timestampMs,
            }, config, registro.timestampMs);
            motorResultado = {
                angulo: sessao.estado.anguloAtual,
                repeticoes: sessao.estado.repeticoesCorretasTotal,
                repeticoesIncorretas: sessao.estado.repeticoesIncorretasTotal,
                mensagem: sessao.estado.mensagemStatus,
            };
            if (Number.isFinite(registro.groundTruth?.angulo)) {
                quadrosComAnguloAnotado += 1;
                if (Number.isFinite(motorResultado.angulo)) errosAngulo.push(motorResultado.angulo - registro.groundTruth.angulo);
            }
            // Só compara o último instante: uma anotação parcial não é o total da sessão.
            sessao.groundTruthRepeticoes = Number.isInteger(registro.groundTruth?.repeticoes)
                && registro.groundTruth.repeticoes >= 0 ? registro.groundTruth.repeticoes : null;
        }
        // O replay exporta resultados, sem duplicar as coordenadas do dataset.
        resultados.push({
            versao: 1, participanteId: registro.participanteId, sessaoId: registro.sessaoId,
            timestampMs: registro.timestampMs, classeReal: registro.classe, classificacao,
            ...(motorResultado ? { motor: motorResultado } : {}),
        });
    }
    if (motor) {
        for (const sessao of sessoes.values()) {
            if (sessao.groundTruthRepeticoes !== null) {
                errosRepeticoes.push(sessao.estado.repeticoesCorretasTotal - sessao.groundTruthRepeticoes);
            }
        }
    }
    const mae = (erros) => erros.length ? erros.reduce((total, erro) => total + Math.abs(erro), 0) / erros.length : null;
    return {
        resultados,
        resumo: {
            registros: registros.length, sessoes: sessoes.size, rejeicoes,
            quadrosComAnguloAnotado, quadrosAnguloAnotadosEComparaveis: errosAngulo.length,
            coberturaAngulo: quadrosComAnguloAnotado ? errosAngulo.length / quadrosComAnguloAnotado : null,
            erroMedioAbsolutoAnguloGraus: mae(errosAngulo),
            sessoesComContagemAnotada: errosRepeticoes.length, erroMedioAbsolutoRepeticoes: mae(errosRepeticoes),
            diferencasRepeticoesPorSessao: errosRepeticoes,
            aviso: 'Replay não mede desempenho da câmera/inferência nativa. Anotações são necessárias para medir erro real.',
        },
    };
}

async function main() {
    const { comando, opcoes } = argumentos(process.argv.slice(2));
    if (comando === 'help') { process.stdout.write(`${AJUDA}\n`); return; }
    const registros = await lerDataset(opcoes.data);
    if (comando === 'train') {
        const { modelo, relatorio } = treinarModelo(registros, {
            espaco: opcoes.space ?? 'imagem', lado: opcoes.side ?? 'bilateral',
            pares: opcoes.pairs ? await lerJson(opcoes.pairs) : undefined,
            maximoPorClasse: numero(opcoes, 'max-per-class', 200), seed: opcoes.seed ?? 'mova-v1',
            parametros: {
                distanciaMaxima: numero(opcoes, 'distance', 0.25),
                confiancaMinima: numero(opcoes, 'confidence', 0.7), margemMinima: numero(opcoes, 'margin', 0.15),
            },
        });
        const jsonModelo = `${JSON.stringify(modelo)}\n`;
        if (Buffer.byteLength(jsonModelo, 'utf8') > 5 * 1024 * 1024) {
            throw new Error('Modelo ultrapassa 5 MB. Reduza --max-per-class ou os pares para importar no app.');
        }
        await salvar(opcoes.out, jsonModelo);
        await salvar(opcoes.report, `${JSON.stringify(relatorio, null, 2)}\n`);
        process.stdout.write(`${JSON.stringify({ modelo: opcoes.out, relatorio: opcoes.report,
            amostras: modelo.amostras.length, acuraciaBalanceadaTeste: relatorio.teste.acuraciaBalanceada,
            avisos: relatorio.avisos }, null, 2)}\n`);
        return;
    }
    const modelo = await lerJson(opcoes.model);
    if (comando === 'evaluate') {
        const relatorio = avaliarModelo(registros, modelo);
        await salvar(opcoes.report, `${JSON.stringify(relatorio, null, 2)}\n`);
        process.stdout.write(`${JSON.stringify(relatorio, null, 2)}\n`);
        return;
    }
    const resultado = await replay(registros, modelo, opcoes);
    await salvar(opcoes.out, `${resultado.resultados.map((registro) => JSON.stringify(registro)).join('\n')}\n`);
    if (opcoes.report) await salvar(opcoes.report, `${JSON.stringify(resultado.resumo, null, 2)}\n`);
    process.stdout.write(`${JSON.stringify(resultado.resumo, null, 2)}\n`);
}

main().catch((erro) => {
    process.stderr.write(`Visão Mova: ${erro.message}\n`);
    process.exitCode = 1;
});
