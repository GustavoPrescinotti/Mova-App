#!/usr/bin/env node
// Ferramentas locais. Nenhuma conexão de rede, envio de vídeo ou paciente sintético é necessário.
// Importa os módulos ou valores indicados: import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
// Importa os módulos ou valores indicados: import { Buffer } from 'node:buffer';
import { Buffer } from 'node:buffer';
// Importa os módulos ou valores indicados: import { dirname, resolve } from 'node:path';
import { dirname, resolve } from 'node:path';
// Importa os módulos ou valores indicados: import { criarClassificador } from '../../services/vision/classificador.js';
import { criarClassificador } from '../../services/vision/classificador.js';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: avaliarModelo, obterPontosRegistro, treinarModelo, validarRegistros,
    avaliarModelo, obterPontosRegistro, treinarModelo, validarRegistros,
// Continua a instrução iniciada nas linhas anteriores: } from './dataset.mjs';
} from './dataset.mjs';

// Declara ou atualiza os dados usados por este trecho: const AJUDA = `Uso (Node 22 ou superior, sem dependências adicionais):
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

// Define uma função para agrupar este comportamento: function argumentos(args) {
function argumentos(args) {
    // Declara ou atualiza os dados usados por este trecho: const [comando, ...restante] = args;
    const [comando, ...restante] = args;
    // Controla este caminho condicional: if (!comando || ['--help', '-h', 'help'].includes(comando)) return { comando: 'help', opcoes: {} };
    if (!comando || ['--help', '-h', 'help'].includes(comando)) return { comando: 'help', opcoes: {} };
    // Controla este caminho condicional: if (!['train', 'evaluate', 'replay'].includes(comando)) throw new Error(`Comando desconhecido: ${comando}
    if (!['train', 'evaluate', 'replay'].includes(comando)) throw new Error(`Comando desconhecido: ${comando}`);
    // Declara ou atualiza os dados usados por este trecho: const permitidos = new Set(['data', 'out', 'report', 'model', 'space', 'side', 'pairs',
    const permitidos = new Set(['data', 'out', 'report', 'model', 'space', 'side', 'pairs',
        // Continua a instrução iniciada nas linhas anteriores: 'max-per-class', 'seed', 'distance', 'confidence', 'margin', 'config']);
        'max-per-class', 'seed', 'distance', 'confidence', 'margin', 'config']);
    // Declara ou atualiza os dados usados por este trecho: const opcoes = {};
    const opcoes = {};
    // Repete este bloco conforme a condição indicada: for (let indice = 0; indice < restante.length; indice += 2) {
    for (let indice = 0; indice < restante.length; indice += 2) {
        // Declara ou atualiza os dados usados por este trecho: const chave = restante[indice];
        const chave = restante[indice];
        // Declara ou atualiza os dados usados por este trecho: const valor = restante[indice + 1];
        const valor = restante[indice + 1];
        // Controla este caminho condicional: if (!chave?.startsWith('--') || !permitidos.has(chave.slice(2)) || valor === undefined || valor.startsWit
        if (!chave?.startsWith('--') || !permitidos.has(chave.slice(2)) || valor === undefined || valor.startsWith('--')) {
            // Sinaliza uma falha lançando este erro: throw new Error(`Opção inválida ou sem valor: ${chave}`);
            throw new Error(`Opção inválida ou sem valor: ${chave}`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (opcoes[chave.slice(2)] !== undefined) throw new Error(`Opção repetida: ${chave}`);
        if (opcoes[chave.slice(2)] !== undefined) throw new Error(`Opção repetida: ${chave}`);
        // Continua a instrução iniciada nas linhas anteriores: opcoes[chave.slice(2)] = valor;
        opcoes[chave.slice(2)] = valor;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (!opcoes.data) throw new Error('Informe --data arquivo.jsonl.');
    if (!opcoes.data) throw new Error('Informe --data arquivo.jsonl.');
    // Controla este caminho condicional: if (comando === 'train' && (!opcoes.out || !opcoes.report)) throw new Error('Treino exige --out e --repor
    if (comando === 'train' && (!opcoes.out || !opcoes.report)) throw new Error('Treino exige --out e --report.');
    // Controla este caminho condicional: if (comando !== 'train' && !opcoes.model) throw new Error('Informe --model modelo.json.');
    if (comando !== 'train' && !opcoes.model) throw new Error('Informe --model modelo.json.');
    // Controla este caminho condicional: if (comando === 'evaluate' && !opcoes.report) throw new Error('Avaliação exige --report.');
    if (comando === 'evaluate' && !opcoes.report) throw new Error('Avaliação exige --report.');
    // Controla este caminho condicional: if (comando === 'replay' && !opcoes.out) throw new Error('Replay exige --out.');
    if (comando === 'replay' && !opcoes.out) throw new Error('Replay exige --out.');
    // Declara ou atualiza os dados usados por este trecho: const entradas = [opcoes.data, opcoes.model, opcoes.config, opcoes.pairs].filter(Boolean).map((arquivo) =
    const entradas = [opcoes.data, opcoes.model, opcoes.config, opcoes.pairs].filter(Boolean).map((arquivo) => resolve(arquivo));
    // Declara ou atualiza os dados usados por este trecho: const saidas = [opcoes.out, opcoes.report].filter(Boolean).map((arquivo) => resolve(arquivo));
    const saidas = [opcoes.out, opcoes.report].filter(Boolean).map((arquivo) => resolve(arquivo));
    // Controla este caminho condicional: if (saidas.some((arquivo) => entradas.includes(arquivo)) || new Set(saidas).size !== saidas.length) {
    if (saidas.some((arquivo) => entradas.includes(arquivo)) || new Set(saidas).size !== saidas.length) {
        // Sinaliza uma falha lançando este erro: throw new Error('Os caminhos de saída precisam ser distintos das entradas e entre si.');
        throw new Error('Os caminhos de saída precisam ser distintos das entradas e entre si.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return { comando, opcoes };
    return { comando, opcoes };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function lerJson(caminho, limite = 5 * 1024 * 1024) {
async function lerJson(caminho, limite = 5 * 1024 * 1024) {
    // Controla este caminho condicional: if ((await stat(caminho)).size > limite) throw new Error(`JSON excede limite de ${limite} bytes: ${caminh
    if ((await stat(caminho)).size > limite) throw new Error(`JSON excede limite de ${limite} bytes: ${caminho}`);
    // Devolve o resultado desta função: return JSON.parse((await readFile(caminho, 'utf8')).replace(/^\uFEFF/, ''));
    return JSON.parse((await readFile(caminho, 'utf8')).replace(/^\uFEFF/, ''));
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function lerDataset(caminho) {
async function lerDataset(caminho) {
    // Controla este caminho condicional: if ((await stat(caminho)).size > 512 * 1024 * 1024) throw new Error('JSONL excede 512 MB. Divida a coleta
    if ((await stat(caminho)).size > 512 * 1024 * 1024) throw new Error('JSONL excede 512 MB. Divida a coleta.');
    // Declara ou atualiza os dados usados por este trecho: const texto = (await readFile(caminho, 'utf8')).replace(/^\uFEFF/, '');
    const texto = (await readFile(caminho, 'utf8')).replace(/^\uFEFF/, '');
    // Declara ou atualiza os dados usados por este trecho: const registros = texto.split(/\r?\n/).filter((linha) => linha.trim()).map((linha, indice) => {
    const registros = texto.split(/\r?\n/).filter((linha) => linha.trim()).map((linha, indice) => {
        // Organiza o tratamento de erros neste trecho: try { return JSON.parse(linha); }
        try { return JSON.parse(linha); }
        // Organiza o tratamento de erros neste trecho: catch { throw new Error(`JSON inválido na linha ${indice + 1}.`); }
        catch { throw new Error(`JSON inválido na linha ${indice + 1}.`); }
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Continua a instrução iniciada nas linhas anteriores: validarRegistros(registros);
    validarRegistros(registros);
    // Devolve o resultado desta função: return registros;
    return registros;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function salvar(caminho, conteudo) {
async function salvar(caminho, conteudo) {
    // Aguarda a conclusão da operação assíncrona: await mkdir(dirname(resolve(caminho)), { recursive: true });
    await mkdir(dirname(resolve(caminho)), { recursive: true });
    // Não sobrescreve datasets, modelos ou relatórios antigos por engano.
    // Aguarda a conclusão da operação assíncrona: await writeFile(caminho, conteudo, { encoding: 'utf8', flag: 'wx' });
    await writeFile(caminho, conteudo, { encoding: 'utf8', flag: 'wx' });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function numero(opcoes, nome, padrao) {
function numero(opcoes, nome, padrao) {
    // Controla este caminho condicional: if (opcoes[nome] === undefined) return padrao;
    if (opcoes[nome] === undefined) return padrao;
    // Declara ou atualiza os dados usados por este trecho: const valor = Number(opcoes[nome]);
    const valor = Number(opcoes[nome]);
    // Controla este caminho condicional: if (!Number.isFinite(valor)) throw new Error(`Opção --${nome} precisa ser um número finito.`);
    if (!Number.isFinite(valor)) throw new Error(`Opção --${nome} precisa ser um número finito.`);
    // Devolve o resultado desta função: return valor;
    return valor;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function replay(registros, modelo, opcoes) {
async function replay(registros, modelo, opcoes) {
    // Declara ou atualiza os dados usados por este trecho: const classificador = criarClassificador(modelo);
    const classificador = criarClassificador(modelo);
    // Controla este caminho condicional: if (registros.some((registro) => registro.exercicioId !== modelo.exercicioId)) {
    if (registros.some((registro) => registro.exercicioId !== modelo.exercicioId)) {
        // Sinaliza uma falha lançando este erro: throw new Error('Exercício do replay não corresponde ao modelo.');
        throw new Error('Exercício do replay não corresponde ao modelo.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: let motor = null;
    let motor = null;
    // Declara ou atualiza os dados usados por este trecho: let config = null;
    let config = null;
    // Controla este caminho condicional: if (opcoes.config) {
    if (opcoes.config) {
        // Atribui o valor calculado a partir desta expressão: motor = await import('../../services/vision/processamento.js');
        motor = await import('../../services/vision/processamento.js');
        // Declara ou atualiza os dados usados por este trecho: const { prepararConfiguracao } = await import('../../services/vision/configuracao.js');
        const { prepararConfiguracao } = await import('../../services/vision/configuracao.js');
        // Atribui o valor calculado a partir desta expressão: config = prepararConfiguracao(await lerJson(opcoes.config));
        config = prepararConfiguracao(await lerJson(opcoes.config));
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const sessoes = new Map();
    const sessoes = new Map();
    // Declara ou atualiza os dados usados por este trecho: const resultados = [];
    const resultados = [];
    // Declara ou atualiza os dados usados por este trecho: const errosAngulo = [];
    const errosAngulo = [];
    // Declara ou atualiza os dados usados por este trecho: const errosRepeticoes = [];
    const errosRepeticoes = [];
    // Declara ou atualiza os dados usados por este trecho: let quadrosComAnguloAnotado = 0;
    let quadrosComAnguloAnotado = 0;
    // Declara ou atualiza os dados usados por este trecho: let rejeicoes = 0;
    let rejeicoes = 0;
    // Repete este bloco conforme a condição indicada: for (const registro of registros) {
    for (const registro of registros) {
        // Declara ou atualiza os dados usados por este trecho: const chave = `${registro.participanteId}\u0000${registro.sessaoId}`;
        const chave = `${registro.participanteId}\u0000${registro.sessaoId}`;
        // Declara ou atualiza os dados usados por este trecho: let sessao = sessoes.get(chave);
        let sessao = sessoes.get(chave);
        // Controla este caminho condicional: if (!sessao) {
        if (!sessao) {
            // Atribui o valor calculado a partir desta expressão: sessao = { ultimoTimestamp: -1, estado: motor?.criarSessaoExercicio(), groundTruthRepeticoes: null }
            sessao = { ultimoTimestamp: -1, estado: motor?.criarSessaoExercicio(), groundTruthRepeticoes: null };
            // Continua a instrução iniciada nas linhas anteriores: sessoes.set(chave, sessao);
            sessoes.set(chave, sessao);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (registro.timestampMs <= sessao.ultimoTimestamp) {
        if (registro.timestampMs <= sessao.ultimoTimestamp) {
            // Sinaliza uma falha lançando este erro: throw new Error('Replay exige timestamps estritamente crescentes dentro de cada sessão.');
            throw new Error('Replay exige timestamps estritamente crescentes dentro de cada sessão.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Atribui o valor calculado a partir desta expressão: sessao.ultimoTimestamp = registro.timestampMs;
        sessao.ultimoTimestamp = registro.timestampMs;
        // Declara ou atualiza os dados usados por este trecho: const classificacao = classificador.classificar(obterPontosRegistro(registro, modelo.espaco), {
        const classificacao = classificador.classificar(obterPontosRegistro(registro, modelo.espaco), {
            // Continua a instrução iniciada nas linhas anteriores: exercicioId: registro.exercicioId, lado: modelo.lado, espaco: modelo.espaco,
            exercicioId: registro.exercicioId, lado: modelo.lado, espaco: modelo.espaco,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Controla este caminho condicional: if (!classificacao.valido) rejeicoes += 1;
        if (!classificacao.valido) rejeicoes += 1;
        // Declara ou atualiza os dados usados por este trecho: let motorResultado = null;
        let motorResultado = null;
        // Controla este caminho condicional: if (motor) {
        if (motor) {
            // Atribui o valor calculado a partir desta expressão: sessao.estado = motor.processarQuadro(sessao.estado, {
            sessao.estado = motor.processarQuadro(sessao.estado, {
                // Continua a instrução iniciada nas linhas anteriores: landmarks: registro.landmarks,
                landmarks: registro.landmarks,
                // Continua a instrução iniciada nas linhas anteriores: worldLandmarks: obterPontosRegistro(registro, 'world'),
                worldLandmarks: obterPontosRegistro(registro, 'world'),
                // Continua a instrução iniciada nas linhas anteriores: imageWidth: registro.imageWidth,
                imageWidth: registro.imageWidth,
                // Continua a instrução iniciada nas linhas anteriores: imageHeight: registro.imageHeight,
                imageHeight: registro.imageHeight,
                // Continua a instrução iniciada nas linhas anteriores: timestampMs: registro.timestampMs,
                timestampMs: registro.timestampMs,
            // Continua a instrução iniciada nas linhas anteriores: }, config, registro.timestampMs);
            }, config, registro.timestampMs);
            // Atribui o valor calculado a partir desta expressão: motorResultado = {
            motorResultado = {
                // Continua a instrução iniciada nas linhas anteriores: angulo: sessao.estado.anguloAtual,
                angulo: sessao.estado.anguloAtual,
                // Continua a instrução iniciada nas linhas anteriores: repeticoes: sessao.estado.repeticoesCorretasTotal,
                repeticoes: sessao.estado.repeticoesCorretasTotal,
                // Continua a instrução iniciada nas linhas anteriores: repeticoesIncorretas: sessao.estado.repeticoesIncorretasTotal,
                repeticoesIncorretas: sessao.estado.repeticoesIncorretasTotal,
                // Continua a instrução iniciada nas linhas anteriores: mensagem: sessao.estado.mensagemStatus,
                mensagem: sessao.estado.mensagemStatus,
            // Fecha a estrutura aberta nas linhas anteriores.
            };
            // Controla este caminho condicional: if (Number.isFinite(registro.groundTruth?.angulo)) {
            if (Number.isFinite(registro.groundTruth?.angulo)) {
                // Atribui o valor calculado a partir desta expressão: quadrosComAnguloAnotado += 1;
                quadrosComAnguloAnotado += 1;
                // Controla este caminho condicional: if (Number.isFinite(motorResultado.angulo)) errosAngulo.push(motorResultado.angulo - registro.groundTruth
                if (Number.isFinite(motorResultado.angulo)) errosAngulo.push(motorResultado.angulo - registro.groundTruth.angulo);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Só compara o último instante: uma anotação parcial não é o total da sessão.
            // Atribui o valor calculado a partir desta expressão: sessao.groundTruthRepeticoes = Number.isInteger(registro.groundTruth?.repeticoes)
            sessao.groundTruthRepeticoes = Number.isInteger(registro.groundTruth?.repeticoes)
                // Continua a instrução iniciada nas linhas anteriores: && registro.groundTruth.repeticoes >= 0 ? registro.groundTruth.repeticoes : null;
                && registro.groundTruth.repeticoes >= 0 ? registro.groundTruth.repeticoes : null;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // O replay exporta resultados, sem duplicar as coordenadas do dataset.
        // Continua a instrução iniciada nas linhas anteriores: resultados.push({
        resultados.push({
            // Continua a instrução iniciada nas linhas anteriores: versao: 1, participanteId: registro.participanteId, sessaoId: registro.sessaoId,
            versao: 1, participanteId: registro.participanteId, sessaoId: registro.sessaoId,
            // Continua a instrução iniciada nas linhas anteriores: timestampMs: registro.timestampMs, classeReal: registro.classe, classificacao,
            timestampMs: registro.timestampMs, classeReal: registro.classe, classificacao,
            // Continua a instrução iniciada nas linhas anteriores: ...(motorResultado ? { motor: motorResultado } : {}),
            ...(motorResultado ? { motor: motorResultado } : {}),
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (motor) {
    if (motor) {
        // Repete este bloco conforme a condição indicada: for (const sessao of sessoes.values()) {
        for (const sessao of sessoes.values()) {
            // Controla este caminho condicional: if (sessao.groundTruthRepeticoes !== null) {
            if (sessao.groundTruthRepeticoes !== null) {
                // Continua a instrução iniciada nas linhas anteriores: errosRepeticoes.push(sessao.estado.repeticoesCorretasTotal - sessao.groundTruthRepeticoes);
                errosRepeticoes.push(sessao.estado.repeticoesCorretasTotal - sessao.groundTruthRepeticoes);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const mae = (erros) => erros.length ? erros.reduce((total, erro) => total + Math.abs(erro), 0) / erros.le
    const mae = (erros) => erros.length ? erros.reduce((total, erro) => total + Math.abs(erro), 0) / erros.length : null;
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: resultados,
        resultados,
        // Continua a instrução iniciada nas linhas anteriores: resumo: {
        resumo: {
            // Continua a instrução iniciada nas linhas anteriores: registros: registros.length, sessoes: sessoes.size, rejeicoes,
            registros: registros.length, sessoes: sessoes.size, rejeicoes,
            // Continua a instrução iniciada nas linhas anteriores: quadrosComAnguloAnotado, quadrosAnguloAnotadosEComparaveis: errosAngulo.length,
            quadrosComAnguloAnotado, quadrosAnguloAnotadosEComparaveis: errosAngulo.length,
            // Continua a instrução iniciada nas linhas anteriores: coberturaAngulo: quadrosComAnguloAnotado ? errosAngulo.length / quadrosComAnguloAnotado : null,
            coberturaAngulo: quadrosComAnguloAnotado ? errosAngulo.length / quadrosComAnguloAnotado : null,
            // Continua a instrução iniciada nas linhas anteriores: erroMedioAbsolutoAnguloGraus: mae(errosAngulo),
            erroMedioAbsolutoAnguloGraus: mae(errosAngulo),
            // Continua a instrução iniciada nas linhas anteriores: sessoesComContagemAnotada: errosRepeticoes.length, erroMedioAbsolutoRepeticoes: mae(errosRepeticoes),
            sessoesComContagemAnotada: errosRepeticoes.length, erroMedioAbsolutoRepeticoes: mae(errosRepeticoes),
            // Continua a instrução iniciada nas linhas anteriores: diferencasRepeticoesPorSessao: errosRepeticoes,
            diferencasRepeticoesPorSessao: errosRepeticoes,
            // Continua a instrução iniciada nas linhas anteriores: aviso: 'Replay não mede desempenho da câmera/inferência nativa. Anotações são necessárias para medir erro real
            aviso: 'Replay não mede desempenho da câmera/inferência nativa. Anotações são necessárias para medir erro real.',
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function main() {
async function main() {
    // Declara ou atualiza os dados usados por este trecho: const { comando, opcoes } = argumentos(process.argv.slice(2));
    const { comando, opcoes } = argumentos(process.argv.slice(2));
    // Controla este caminho condicional: if (comando === 'help') { process.stdout.write(`${AJUDA}\n`); return; }
    if (comando === 'help') { process.stdout.write(`${AJUDA}\n`); return; }
    // Declara ou atualiza os dados usados por este trecho: const registros = await lerDataset(opcoes.data);
    const registros = await lerDataset(opcoes.data);
    // Controla este caminho condicional: if (comando === 'train') {
    if (comando === 'train') {
        // Declara ou atualiza os dados usados por este trecho: const { modelo, relatorio } = treinarModelo(registros, {
        const { modelo, relatorio } = treinarModelo(registros, {
            // Continua a instrução iniciada nas linhas anteriores: espaco: opcoes.space ?? 'imagem', lado: opcoes.side ?? 'bilateral',
            espaco: opcoes.space ?? 'imagem', lado: opcoes.side ?? 'bilateral',
            // Continua a instrução iniciada nas linhas anteriores: pares: opcoes.pairs ? await lerJson(opcoes.pairs) : undefined,
            pares: opcoes.pairs ? await lerJson(opcoes.pairs) : undefined,
            // Continua a instrução iniciada nas linhas anteriores: maximoPorClasse: numero(opcoes, 'max-per-class', 200), seed: opcoes.seed ?? 'mova-v1',
            maximoPorClasse: numero(opcoes, 'max-per-class', 200), seed: opcoes.seed ?? 'mova-v1',
            // Continua a instrução iniciada nas linhas anteriores: parametros: {
            parametros: {
                // Continua a instrução iniciada nas linhas anteriores: distanciaMaxima: numero(opcoes, 'distance', 0.25),
                distanciaMaxima: numero(opcoes, 'distance', 0.25),
                // Continua a instrução iniciada nas linhas anteriores: confiancaMinima: numero(opcoes, 'confidence', 0.7), margemMinima: numero(opcoes, 'margin', 0.15),
                confiancaMinima: numero(opcoes, 'confidence', 0.7), margemMinima: numero(opcoes, 'margin', 0.15),
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Declara ou atualiza os dados usados por este trecho: const jsonModelo = `${JSON.stringify(modelo)}\n`;
        const jsonModelo = `${JSON.stringify(modelo)}\n`;
        // Controla este caminho condicional: if (Buffer.byteLength(jsonModelo, 'utf8') > 5 * 1024 * 1024) {
        if (Buffer.byteLength(jsonModelo, 'utf8') > 5 * 1024 * 1024) {
            // Sinaliza uma falha lançando este erro: throw new Error('Modelo ultrapassa 5 MB. Reduza --max-per-class ou os pares para importar no app.');
            throw new Error('Modelo ultrapassa 5 MB. Reduza --max-per-class ou os pares para importar no app.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Aguarda a conclusão da operação assíncrona: await salvar(opcoes.out, jsonModelo);
        await salvar(opcoes.out, jsonModelo);
        // Aguarda a conclusão da operação assíncrona: await salvar(opcoes.report, `${JSON.stringify(relatorio, null, 2)}\n`);
        await salvar(opcoes.report, `${JSON.stringify(relatorio, null, 2)}\n`);
        // Continua a instrução iniciada nas linhas anteriores: process.stdout.write(`${JSON.stringify({ modelo: opcoes.out, relatorio: opcoes.report,
        process.stdout.write(`${JSON.stringify({ modelo: opcoes.out, relatorio: opcoes.report,
            amostras: modelo.amostras.length, acuraciaBalanceadaTeste: relatorio.teste.acuraciaBalanceada,
            avisos: relatorio.avisos }, null, 2)}\n`);
        // Devolve o resultado desta função: return;
        return;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const modelo = await lerJson(opcoes.model);
    const modelo = await lerJson(opcoes.model);
    // Controla este caminho condicional: if (comando === 'evaluate') {
    if (comando === 'evaluate') {
        // Declara ou atualiza os dados usados por este trecho: const relatorio = avaliarModelo(registros, modelo);
        const relatorio = avaliarModelo(registros, modelo);
        // Aguarda a conclusão da operação assíncrona: await salvar(opcoes.report, `${JSON.stringify(relatorio, null, 2)}\n`);
        await salvar(opcoes.report, `${JSON.stringify(relatorio, null, 2)}\n`);
        // Continua a instrução iniciada nas linhas anteriores: process.stdout.write(`${JSON.stringify(relatorio, null, 2)}\n`);
        process.stdout.write(`${JSON.stringify(relatorio, null, 2)}\n`);
        // Devolve o resultado desta função: return;
        return;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const resultado = await replay(registros, modelo, opcoes);
    const resultado = await replay(registros, modelo, opcoes);
    // Aguarda a conclusão da operação assíncrona: await salvar(opcoes.out, `${resultado.resultados.map((registro) => JSON.stringify(registro)).join('\
    await salvar(opcoes.out, `${resultado.resultados.map((registro) => JSON.stringify(registro)).join('\n')}\n`);
    // Controla este caminho condicional: if (opcoes.report) await salvar(opcoes.report, `${JSON.stringify(resultado.resumo, null, 2)}\n`);
    if (opcoes.report) await salvar(opcoes.report, `${JSON.stringify(resultado.resumo, null, 2)}\n`);
    // Continua a instrução iniciada nas linhas anteriores: process.stdout.write(`${JSON.stringify(resultado.resumo, null, 2)}\n`);
    process.stdout.write(`${JSON.stringify(resultado.resumo, null, 2)}\n`);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Continua a instrução iniciada nas linhas anteriores: main().catch((erro) => {
main().catch((erro) => {
    // Continua a instrução iniciada nas linhas anteriores: process.stderr.write(`Visão Mova: ${erro.message}\n`);
    process.stderr.write(`Visão Mova: ${erro.message}\n`);
    // Atribui o valor calculado a partir desta expressão: process.exitCode = 1;
    process.exitCode = 1;
// Fecha a estrutura aberta nas linhas anteriores.
});
