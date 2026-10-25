// Importa os módulos ou valores indicados: import { calcularAngulo, confiancaPonto, pontosMundoValidos, pontosVisiveis } from './angulos.js';
import { calcularAngulo, confiancaPonto, pontosMundoValidos, pontosVisiveis } from './angulos.js';
// Importa os módulos ou valores indicados: import { criarClassificador } from './classificador.js';
import { criarClassificador } from './classificador.js';
// Importa os módulos ou valores indicados: import { avaliarCompensacoes, criarReferenciaCompensacoes } from './compensacoes.js';
import { avaliarCompensacoes, criarReferenciaCompensacoes } from './compensacoes.js';
// Importa os módulos ou valores indicados: import { avaliarEnquadramento } from './enquadramento.js';
import { avaliarEnquadramento } from './enquadramento.js';
// Importa os módulos ou valores indicados: import { obterPontosAngulo } from './pose.js';
import { obterPontosAngulo } from './pose.js';
// Importa os módulos ou valores indicados: import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
// Importa os módulos ou valores indicados: import { detalharRepeticao, resumirQualidade } from './qualidade.js';
import { detalharRepeticao, resumirQualidade } from './qualidade.js';
// Importa os módulos ou valores indicados: import { escolherArticulacao, filtrarLandmarks } from './rastreamento.js';
import { escolherArticulacao, filtrarLandmarks } from './rastreamento.js';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ESTADOS, calcularTempoRepeticao, criarEstadoExercicio,
    ESTADOS, calcularTempoRepeticao, criarEstadoExercicio,
    // Continua a instrução iniciada nas linhas anteriores: registrarRepeticaoValida, resetarMovimento, validarTempoRepeticao,
    registrarRepeticaoValida, resetarMovimento, validarTempoRepeticao,
// Continua a instrução iniciada nas linhas anteriores: } from './repeticoes.js';
} from './repeticoes.js';

// Declara ou atualiza os dados usados por este trecho: const semEventos = { serieConcluida: false, repeticaoContada: false, tentativaIncorreta: false };
const semEventos = { serieConcluida: false, repeticaoContada: false, tentativaIncorreta: false };
// Declara ou atualiza os dados usados por este trecho: const classificadores = new WeakMap();
const classificadores = new WeakMap();
// Declara ou atualiza os dados usados por este trecho: const marcosVazios = { alvoDesdeMs: null, foraDesdeMs: null, retornoDesdeMs: null,
const marcosVazios = { alvoDesdeMs: null, foraDesdeMs: null, retornoDesdeMs: null,
    // Continua a instrução iniciada nas linhas anteriores: posturaDesdeMs: null, posturaCandidata: null, opostoDesdeMs: null };
    posturaDesdeMs: null, posturaCandidata: null, opostoDesdeMs: null };

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarSessaoExercicio({ preparar = false } = {}) {
export function criarSessaoExercicio({ preparar = false } = {}) {
    // Devolve o resultado desta função: return { ...criarEstadoExercicio(), ...semEventos, ...marcosVazios,
    return { ...criarEstadoExercicio(), ...semEventos, ...marcosVazios,
        // Continua a instrução iniciada nas linhas anteriores: anguloAtual: null, anguloBruto: null, historicoAngulos: [], ultimoQuadroValidoMs: null,
        anguloAtual: null, anguloBruto: null, historicoAngulos: [], ultimoQuadroValidoMs: null,
        // Continua a instrução iniciada nas linhas anteriores: ultimoQuadroRecebidoMs: null, filtroImagem: null, filtroMundo: null, modoAngulo: null,
        ultimoQuadroRecebidoMs: null, filtroImagem: null, filtroMundo: null, modoAngulo: null,
        // Continua a instrução iniciada nas linhas anteriores: numeroArticulacaoAtiva: null, landmarksSuavizados: [], preparacao: {},
        numeroArticulacaoAtiva: null, landmarksSuavizados: [], preparacao: {},
        // Continua a instrução iniciada nas linhas anteriores: fasePreparacao: preparar ? 'enquadramento' : 'execucao',
        fasePreparacao: preparar ? 'enquadramento' : 'execucao',
        // Continua a instrução iniciada nas linhas anteriores: repeticoesDetalhadas: [], qualidadeUltima: null, resumoQualidade: resumirQualidade([]),
        repeticoesDetalhadas: [], qualidadeUltima: null, resumoQualidade: resumirQualidade([]),
        // Continua a instrução iniciada nas linhas anteriores: medicao: null, diagnostico: {}, classificacao: null, ultimaClassificacaoMs: null,
        medicao: null, diagnostico: {}, classificacao: null, ultimaClassificacaoMs: null,
        // Continua a instrução iniciada nas linhas anteriores: posicaoDesdeMs: null, confianca: 0 };
        posicaoDesdeMs: null, confianca: 0 };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function reiniciarCiclo(estado) {
function reiniciarCiclo(estado) {
    // Devolve o resultado desta função: return { ...resetarMovimento(estado), ...marcosVazios, medicao: null,
    return { ...resetarMovimento(estado), ...marcosVazios, medicao: null,
        // Continua a instrução iniciada nas linhas anteriores: referenciaCompensacoes: null, modoMovimento: null, classificacao: null,
        referenciaCompensacoes: null, modoMovimento: null, classificacao: null,
        // Continua a instrução iniciada nas linhas anteriores: classificacaoEma: null, ultimaClassificacaoMs: null };
        classificacaoEma: null, ultimaClassificacaoMs: null };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function iniciarExecucao(estado) {
export function iniciarExecucao(estado) {
    // Controla este caminho condicional: if (!estado.preparacao?.pronto) return estado;
    if (!estado.preparacao?.pronto) return estado;
    // Devolve o resultado desta função: return { ...reiniciarCiclo(estado), fasePreparacao: 'execucao', mensagemStatus: 'Assuma a posição inicial
    return { ...reiniciarCiclo(estado), fasePreparacao: 'execucao', mensagemStatus: 'Assuma a posição inicial prescrita.' };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function registrarDetalhe(estado, config, agoraMs, valido, motivo) {
function registrarDetalhe(estado, config, agoraMs, valido, motivo) {
    // Declara ou atualiza os dados usados por este trecho: const detalhe = detalharRepeticao(estado, config, agoraMs, valido, motivo);
    const detalhe = detalharRepeticao(estado, config, agoraMs, valido, motivo);
    // Declara ou atualiza os dados usados por este trecho: const repeticoesDetalhadas = [...estado.repeticoesDetalhadas, detalhe].slice(-1000);
    const repeticoesDetalhadas = [...estado.repeticoesDetalhadas, detalhe].slice(-1000);
    // Devolve o resultado desta função: return { qualidadeUltima: detalhe, repeticoesDetalhadas, resumoQualidade: resumirQualidade(repeticoesDeta
    return { qualidadeUltima: detalhe, repeticoesDetalhadas, resumoQualidade: resumirQualidade(repeticoesDetalhadas) };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function rejeitar(estado, config, agoraMs, motivo, mensagem = motivo) {
function rejeitar(estado, config, agoraMs, motivo, mensagem = motivo) {
    // Declara ou atualiza os dados usados por este trecho: const detalhes = registrarDetalhe(estado, config, agoraMs, false, motivo);
    const detalhes = registrarDetalhe(estado, config, agoraMs, false, motivo);
    // Devolve o resultado desta função: return { ...reiniciarCiclo(estado), ...detalhes, tentativaIncorreta: true,
    return { ...reiniciarCiclo(estado), ...detalhes, tentativaIncorreta: true,
        // Continua a instrução iniciada nas linhas anteriores: repeticoesIncorretasTotal: estado.repeticoesIncorretasTotal + 1,
        repeticoesIncorretasTotal: estado.repeticoesIncorretasTotal + 1,
        // Continua a instrução iniciada nas linhas anteriores: mensagemStatus: mensagem, tipoMensagem: 'aviso', motivoErro: motivo };
        mensagemStatus: mensagem, tipoMensagem: 'aviso', motivoErro: motivo };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function configurarAtiva(config, numero) {
function configurarAtiva(config, numero) {
    // Devolve o resultado desta função: return { ...config, numeroArticulacao: numero, ...obterPontosAngulo(numero) };
    return { ...config, numeroArticulacao: numero, ...obterPontosAngulo(numero) };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function referencia(pontos, config, estado) {
function referencia(pontos, config, estado) {
    // Devolve o resultado desta função: return criarReferenciaCompensacoes(pontos, config,
    return criarReferenciaCompensacoes(pontos, config,
        // Atribui o valor calculado a partir desta expressão: config.posicaoEsperada === POSICOES.AUTO ? estado.posicaoDetectada : config.posicaoEsperada);
        config.posicaoEsperada === POSICOES.AUTO ? estado.posicaoDetectada : config.posicaoEsperada);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function acompanharPosicao(estado, pontos, agoraMs) {
function acompanharPosicao(estado, pontos, agoraMs) {
    // Declara ou atualiza os dados usados por este trecho: const posicao = detectarPosicaoCorporal(pontos);
    const posicao = detectarPosicaoCorporal(pontos);
    // Controla este caminho condicional: if (!posicao) return { posicaoCandidata: null, posicaoDesdeMs: null,
    if (!posicao) return { posicaoCandidata: null, posicaoDesdeMs: null,
        // Continua a instrução iniciada nas linhas anteriores: posicaoDetectada: estado.ultimaPosicaoValidaMs != null && agoraMs - estado.ultimaPosicaoValidaMs >= 1000 ? nul
        posicaoDetectada: estado.ultimaPosicaoValidaMs != null && agoraMs - estado.ultimaPosicaoValidaMs >= 1000 ? null : estado.posicaoDetectada };
    // Declara ou atualiza os dados usados por este trecho: const desde = posicao === estado.posicaoCandidata ? (estado.posicaoDesdeMs ?? agoraMs) : agoraMs;
    const desde = posicao === estado.posicaoCandidata ? (estado.posicaoDesdeMs ?? agoraMs) : agoraMs;
    // Devolve o resultado desta função: return { posicaoCandidata: posicao, posicaoDesdeMs: desde, ultimaPosicaoValidaMs: agoraMs,
    return { posicaoCandidata: posicao, posicaoDesdeMs: desde, ultimaPosicaoValidaMs: agoraMs,
        // Continua a instrução iniciada nas linhas anteriores: posicaoDetectada: agoraMs - desde >= 300 ? posicao : estado.posicaoDetectada };
        posicaoDetectada: agoraMs - desde >= 300 ? posicao : estado.posicaoDetectada };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function inferirClasse(estado, quadro, config, agoraMs) {
function inferirClasse(estado, quadro, config, agoraMs) {
    // Declara ou atualiza os dados usados por este trecho: const modelo = config.modeloClassificador;
    const modelo = config.modeloClassificador;
    // Controla este caminho condicional: if (!modelo || String(modelo.exercicioId) !== String(config.exercicioId)) return { classificacao: null };
    if (!modelo || String(modelo.exercicioId) !== String(config.exercicioId)) return { classificacao: null };
    // Controla este caminho condicional: if (estado.ultimaClassificacaoMs != null && agoraMs - estado.ultimaClassificacaoMs < 200) return {};
    if (estado.ultimaClassificacaoMs != null && agoraMs - estado.ultimaClassificacaoMs < 200) return {};
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Declara ou atualiza os dados usados por este trecho: const lado = config.numeroArticulacao % 2 ? 'esquerdo' : 'direito';
        const lado = config.numeroArticulacao % 2 ? 'esquerdo' : 'direito';
        // Declara ou atualiza os dados usados por este trecho: let classificador = classificadores.get(modelo);
        let classificador = classificadores.get(modelo);
        // Controla este caminho condicional: if (!classificador) {
        if (!classificador) {
            // Atribui o valor calculado a partir desta expressão: classificador = criarClassificador(modelo);
            classificador = criarClassificador(modelo);
            // Continua a instrução iniciada nas linhas anteriores: classificadores.set(modelo, classificador);
            classificadores.set(modelo, classificador);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const resultado = classificador.classificar(modelo.espaco === 'world' ? quadro.worldLandmarks : (quadro.p
        const resultado = classificador.classificar(modelo.espaco === 'world' ? quadro.worldLandmarks : (quadro.points || quadro.landmarks), {
            // Continua a instrução iniciada nas linhas anteriores: lado: config.lado === 'bilateral' ? 'bilateral' : lado, exercicioId: config.exercicioId,
            lado: config.lado === 'bilateral' ? 'bilateral' : lado, exercicioId: config.exercicioId,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Controla este caminho condicional: if (!resultado.valido) return { classificacao: resultado, classificacaoEma: null, ultimaClassificacaoMs:
        if (!resultado.valido) return { classificacao: resultado, classificacaoEma: null, ultimaClassificacaoMs: agoraMs };
        // Declara ou atualiza os dados usados por este trecho: const anterior = estado.classificacaoEma;
        const anterior = estado.classificacaoEma;
        // Declara ou atualiza os dados usados por este trecho: const dt = anterior ? Math.min(1000, agoraMs - anterior.ms) : 1000;
        const dt = anterior ? Math.min(1000, agoraMs - anterior.ms) : 1000;
        // Declara ou atualiza os dados usados por este trecho: const peso = anterior ? 1 - Math.exp(-dt / 250) : 1;
        const peso = anterior ? 1 - Math.exp(-dt / 250) : 1;
        // Declara ou atualiza os dados usados por este trecho: const probabilidades = Object.fromEntries(Object.entries(resultado.probabilidades).map(([classe, valor])
        const probabilidades = Object.fromEntries(Object.entries(resultado.probabilidades).map(([classe, valor]) => [
            // Continua a instrução iniciada nas linhas anteriores: classe, peso * valor + (1 - peso) * (anterior?.valores?.[classe] || 0),
            classe, peso * valor + (1 - peso) * (anterior?.valores?.[classe] || 0),
        // Fecha a estrutura aberta nas linhas anteriores.
        ]));
        // Declara ou atualiza os dados usados por este trecho: const ranking = Object.entries(probabilidades).sort((a, b) => b[1] - a[1]);
        const ranking = Object.entries(probabilidades).sort((a, b) => b[1] - a[1]);
        // Declara ou atualiza os dados usados por este trecho: let classe = ranking[0]?.[0] ?? null;
        let classe = ranking[0]?.[0] ?? null;
        // Declara ou atualiza os dados usados por este trecho: const previa = estado.classificacao?.classe;
        const previa = estado.classificacao?.classe;
        // Controla este caminho condicional: if (previa && (probabilidades[previa] || 0) > 0.55
        if (previa && (probabilidades[previa] || 0) > 0.55
            // Continua a instrução iniciada nas linhas anteriores: && (probabilidades[classe] || 0) - probabilidades[previa] < 0.15) classe = previa;
            && (probabilidades[classe] || 0) - probabilidades[previa] < 0.15) classe = previa;
        // Declara ou atualiza os dados usados por este trecho: const confianca = probabilidades[classe] || 0;
        const confianca = probabilidades[classe] || 0;
        // Declara ou atualiza os dados usados por este trecho: const margem = ranking.length > 1 ? ranking[0][1] - ranking[1][1] : 0;
        const margem = ranking.length > 1 ? ranking[0][1] - ranking[1][1] : 0;
        // Controla este caminho condicional: if (confianca < (modelo.parametros?.confiancaMinima ?? 0.6)
        if (confianca < (modelo.parametros?.confiancaMinima ?? 0.6)
            // Continua a instrução iniciada nas linhas anteriores: || margem < (modelo.parametros?.margemMinima ?? 0.15)) classe = null;
            || margem < (modelo.parametros?.margemMinima ?? 0.15)) classe = null;
        // Devolve o resultado desta função: return { classificacao: { ...resultado, classe, valido: classe !== null, confianca, margem, probabilidade
        return { classificacao: { ...resultado, classe, valido: classe !== null, confianca, margem, probabilidades,
            // Continua a instrução iniciada nas linhas anteriores: motivo: classe ? null : 'aguardando_estabilidade' },
            motivo: classe ? null : 'aguardando_estabilidade' },
        // Continua a instrução iniciada nas linhas anteriores: classificacaoEma: { ms: agoraMs, valores: probabilidades }, ultimaClassificacaoMs: agoraMs };
        classificacaoEma: { ms: agoraMs, valores: probabilidades }, ultimaClassificacaoMs: agoraMs };
    // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
    } catch (erro) {
        // Devolve o resultado desta função: return { classificacao: { valido: false, classe: null, motivo: erro.message }, ultimaClassificacaoMs: ago
        return { classificacao: { valido: false, classe: null, motivo: erro.message }, ultimaClassificacaoMs: agoraMs };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function processarQuadro(estadoAtual, entrada, configuracao, agoraArgumento) {
export function processarQuadro(estadoAtual, entrada, configuracao, agoraArgumento) {
    // Declara ou atualiza os dados usados por este trecho: const quadro = Array.isArray(entrada) ? { points: entrada } : (entrada || {});
    const quadro = Array.isArray(entrada) ? { points: entrada } : (entrada || {});
    // Declara ou atualiza os dados usados por este trecho: const agoraMs = agoraArgumento ?? quadro.timestampMs ?? Date.now();
    const agoraMs = agoraArgumento ?? quadro.timestampMs ?? Date.now();
    // Declara ou atualiza os dados usados por este trecho: let s = { ...estadoAtual, ...semEventos };
    let s = { ...estadoAtual, ...semEventos };
    // Controla este caminho condicional: if (!Number.isFinite(agoraMs) || s.exercicioConcluido) return s;
    if (!Number.isFinite(agoraMs) || s.exercicioConcluido) return s;
    // Controla este caminho condicional: if (s.ultimoQuadroRecebidoMs != null && agoraMs <= s.ultimoQuadroRecebidoMs) return s;
    if (s.ultimoQuadroRecebidoMs != null && agoraMs <= s.ultimoQuadroRecebidoMs) return s;
    // Declara ou atualiza os dados usados por este trecho: const dtMs = s.ultimoQuadroRecebidoMs == null ? 0 : agoraMs - s.ultimoQuadroRecebidoMs;
    const dtMs = s.ultimoQuadroRecebidoMs == null ? 0 : agoraMs - s.ultimoQuadroRecebidoMs;
    // Controla este caminho condicional: if (dtMs > 500) {
    if (dtMs > 500) {
        // Atribui o valor calculado a partir desta expressão: s = { ...reiniciarCiclo(s), filtroImagem: null, filtroMundo: null,
        s = { ...reiniciarCiclo(s), filtroImagem: null, filtroMundo: null,
            // Continua a instrução iniciada nas linhas anteriores: preparacao: {}, posicaoCandidata: null, posicaoDesdeMs: null };
            preparacao: {}, posicaoCandidata: null, posicaoDesdeMs: null };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Atribui o valor calculado a partir desta expressão: s.ultimoQuadroRecebidoMs = agoraMs;
    s.ultimoQuadroRecebidoMs = agoraMs;
    // Declara ou atualiza os dados usados por este trecho: const pontosBrutos = quadro.points || quadro.landmarks || [];
    const pontosBrutos = quadro.points || quadro.landmarks || [];
    // Declara ou atualiza os dados usados por este trecho: const bloqueado = s.fasePreparacao !== 'enquadramento' && s.estadoMovimento !== ESTADOS.AGUARDANDO;
    const bloqueado = s.fasePreparacao !== 'enquadramento' && s.estadoMovimento !== ESTADOS.AGUARDANDO;
    // Declara ou atualiza os dados usados por este trecho: const numero = escolherArticulacao(pontosBrutos, configuracao, s.numeroArticulacaoAtiva, bloqueado);
    const numero = escolherArticulacao(pontosBrutos, configuracao, s.numeroArticulacaoAtiva, bloqueado);
    // Controla este caminho condicional: if (s.numeroArticulacaoAtiva && numero !== s.numeroArticulacaoAtiva) s = { ...reiniciarCiclo(s), filtroIm
    if (s.numeroArticulacaoAtiva && numero !== s.numeroArticulacaoAtiva) s = { ...reiniciarCiclo(s), filtroImagem: null, filtroMundo: null, modoAngulo: null };
    // Atribui o valor calculado a partir desta expressão: s.numeroArticulacaoAtiva = numero;
    s.numeroArticulacaoAtiva = numero;
    // Declara ou atualiza os dados usados por este trecho: const config = configurarAtiva(configuracao, numero);
    const config = configurarAtiva(configuracao, numero);
    // Declara ou atualiza os dados usados por este trecho: const indices = [config.pontoA, config.pontoB, config.pontoC];
    const indices = [config.pontoA, config.pontoB, config.pontoC];
    // Declara ou atualiza os dados usados por este trecho: const outro = obterPontosAngulo(numero % 2 ? numero + 1 : numero - 1);
    const outro = obterPontosAngulo(numero % 2 ? numero + 1 : numero - 1);
    // Declara ou atualiza os dados usados por este trecho: const indicesOutro = [outro.pontoA, outro.pontoB, outro.pontoC];
    const indicesOutro = [outro.pontoA, outro.pontoB, outro.pontoC];
    // Declara ou atualiza os dados usados por este trecho: const bilateral = config.lado === 'bilateral';
    const bilateral = config.lado === 'bilateral';
    // Declara ou atualiza os dados usados por este trecho: const visivel = pontosVisiveis(pontosBrutos, ...indices, config.visibilidadeMinima)
    const visivel = pontosVisiveis(pontosBrutos, ...indices, config.visibilidadeMinima)
        // Continua a instrução iniciada nas linhas anteriores: && (!bilateral || pontosVisiveis(pontosBrutos, ...indicesOutro, config.visibilidadeMinima));
        && (!bilateral || pontosVisiveis(pontosBrutos, ...indicesOutro, config.visibilidadeMinima));
    // Declara ou atualiza os dados usados por este trecho: const worldValido = pontosMundoValidos(quadro.worldLandmarks, bilateral ? [...indices, ...indicesOutro] :
    const worldValido = pontosMundoValidos(quadro.worldLandmarks, bilateral ? [...indices, ...indicesOutro] : indices, config.visibilidadeMinima);
    // Declara ou atualiza os dados usados por este trecho: const modo = s.modoAngulo ?? (config.modoAngulo === '2d' ? '2d' : worldValido ? '3d' : config.modoAngulo
    const modo = s.modoAngulo ?? (config.modoAngulo === '2d' ? '2d' : worldValido ? '3d' : config.modoAngulo === '3d' ? '3d' : '2d');
    // Declara ou atualiza os dados usados por este trecho: const imagem = filtrarLandmarks(pontosBrutos, s.filtroImagem, agoraMs, { limite: config.visibilidadeMinim
    const imagem = filtrarLandmarks(pontosBrutos, s.filtroImagem, agoraMs, { limite: config.visibilidadeMinima });
    // Declara ou atualiza os dados usados por este trecho: const mundo = filtrarLandmarks(quadro.worldLandmarks, s.filtroMundo, agoraMs, { limite: config.visibilida
    const mundo = filtrarLandmarks(quadro.worldLandmarks, s.filtroMundo, agoraMs, { limite: config.visibilidadeMinima });
    // Atribui o valor calculado a partir desta expressão: s.filtroImagem = imagem.estado;
    s.filtroImagem = imagem.estado;
    // Atribui o valor calculado a partir desta expressão: s.filtroMundo = mundo.estado;
    s.filtroMundo = mundo.estado;
    // Atribui o valor calculado a partir desta expressão: s.landmarksSuavizados = imagem.pontos;
    s.landmarksSuavizados = imagem.pontos;
    // Atribui o valor calculado a partir desta expressão: s = { ...s, ...acompanharPosicao(s, pontosBrutos, agoraMs) };
    s = { ...s, ...acompanharPosicao(s, pontosBrutos, agoraMs) };
    // Atribui o valor calculado a partir desta expressão: s.preparacao = avaliarEnquadramento(pontosBrutos, config, quadro, s.preparacao, agoraMs);
    s.preparacao = avaliarEnquadramento(pontosBrutos, config, quadro, s.preparacao, agoraMs);
    // Controla este caminho condicional: if (s.fasePreparacao === 'enquadramento' && config.posicaoEsperada !== POSICOES.AUTO
    if (s.fasePreparacao === 'enquadramento' && config.posicaoEsperada !== POSICOES.AUTO
        // Continua a instrução iniciada nas linhas anteriores: && s.posicaoDetectada && s.posicaoDetectada !== config.posicaoEsperada) {
        && s.posicaoDetectada && s.posicaoDetectada !== config.posicaoEsperada) {
        // Atribui o valor calculado a partir desta expressão: s.preparacao = { ...s.preparacao, pronto: false, progresso: 0, desdeMs: null,
        s.preparacao = { ...s.preparacao, pronto: false, progresso: 0, desdeMs: null,
            // Continua a instrução iniciada nas linhas anteriores: mensagem: 'Assuma a posição corporal prescrita antes de ajustar o movimento.' };
            mensagem: 'Assuma a posição corporal prescrita antes de ajustar o movimento.' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const confianca = visivel ? Math.min(...indices.map(i => confiancaPonto(pontosBrutos[i]))) : 0;
    const confianca = visivel ? Math.min(...indices.map(i => confiancaPonto(pontosBrutos[i]))) : 0;
    // Atribui o valor calculado a partir desta expressão: s.diagnostico = { ...s.diagnostico, confianca, modoAngulo: modo,
    s.diagnostico = { ...s.diagnostico, confianca, modoAngulo: modo,
        // Continua a instrução iniciada nas linhas anteriores: lado: numero % 2 ? 'esquerdo' : 'direito', fps: quadro.fps ?? (dtMs ? 1000 / dtMs : 0),
        lado: numero % 2 ? 'esquerdo' : 'direito', fps: quadro.fps ?? (dtMs ? 1000 / dtMs : 0),
        // Continua a instrução iniciada nas linhas anteriores: inferenciaMs: quadro.inferenceMs ?? null, luminosidade: quadro.brightness ?? null,
        inferenciaMs: quadro.inferenceMs ?? null, luminosidade: quadro.brightness ?? null,
        // Continua a instrução iniciada nas linhas anteriores: confiancaArticulacoes: Object.fromEntries(indices.map(i => [i, confiancaPonto(pontosBrutos[i])])),
        confiancaArticulacoes: Object.fromEntries(indices.map(i => [i, confiancaPonto(pontosBrutos[i])])),
        // Continua a instrução iniciada nas linhas anteriores: fase: s.fasePreparacao === 'execucao' ? s.estadoMovimento : s.fasePreparacao };
        fase: s.fasePreparacao === 'execucao' ? s.estadoMovimento : s.fasePreparacao };
    // Controla este caminho condicional: if (!visivel || (modo === '3d' && !worldValido)) {
    if (!visivel || (modo === '3d' && !worldValido)) {
        // Controla este caminho condicional: if (s.ultimoQuadroValidoMs != null && agoraMs - s.ultimoQuadroValidoMs >= 1000) s = reiniciarCiclo(s);
        if (s.ultimoQuadroValidoMs != null && agoraMs - s.ultimoQuadroValidoMs >= 1000) s = reiniciarCiclo(s);
        // Atribui o valor calculado a partir desta expressão: s = { ...s, ...marcosVazios, anguloAtual: null, confianca: 0, classificacao: null,
        s = { ...s, ...marcosVazios, anguloAtual: null, confianca: 0, classificacao: null,
            // Continua a instrução iniciada nas linhas anteriores: classificacaoEma: null, ultimaClassificacaoMs: null };
            classificacaoEma: null, ultimaClassificacaoMs: null };
        // Atribui o valor calculado a partir desta expressão: s.mensagemStatus = !visivel ? pontosBrutos.length ? 'Articulação fora da câmera' : 'Pessoa não detec
        s.mensagemStatus = !visivel ? pontosBrutos.length ? 'Articulação fora da câmera' : 'Pessoa não detectada' : 'Aguarde a articulação ficar visível em 3D.';
        // Atribui o valor calculado a partir desta expressão: s.tipoMensagem = 'aviso';
        s.tipoMensagem = 'aviso';
        // Devolve o resultado desta função: return s;
        return s;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const escalaX = quadro.imageWidth && quadro.imageHeight ? quadro.imageWidth / quadro.imageHeight : 1;
    const escalaX = quadro.imageWidth && quadro.imageHeight ? quadro.imageWidth / quadro.imageHeight : 1;
    // Declara ou atualiza os dados usados por este trecho: const opcoes = modo === '3d' ? { tresD: true } : { escalaX };
    const opcoes = modo === '3d' ? { tresD: true } : { escalaX };
    // Declara ou atualiza os dados usados por este trecho: const anguloBruto = calcularAngulo(modo === '3d' ? quadro.worldLandmarks : pontosBrutos, ...indices, opco
    const anguloBruto = calcularAngulo(modo === '3d' ? quadro.worldLandmarks : pontosBrutos, ...indices, opcoes);
    // Declara ou atualiza os dados usados por este trecho: const angulo = calcularAngulo(modo === '3d' ? mundo.pontos : imagem.pontos, ...indices, opcoes);
    const angulo = calcularAngulo(modo === '3d' ? mundo.pontos : imagem.pontos, ...indices, opcoes);
    // Controla este caminho condicional: if (!Number.isFinite(angulo) || !Number.isFinite(anguloBruto)) {
    if (!Number.isFinite(angulo) || !Number.isFinite(anguloBruto)) {
        // Devolve o resultado desta função: return { ...s, ...marcosVazios, anguloAtual: null, mensagemStatus: 'Mude o enquadramento: articulação sob
        return { ...s, ...marcosVazios, anguloAtual: null, mensagemStatus: 'Mude o enquadramento: articulação sobreposta na imagem.', tipoMensagem: 'aviso' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (s.fasePreparacao !== 'enquadramento') s.modoAngulo = modo;
    if (s.fasePreparacao !== 'enquadramento') s.modoAngulo = modo;
    // Atribui o valor calculado a partir desta expressão: s.anguloAtual = angulo;
    s.anguloAtual = angulo;
    // Atribui o valor calculado a partir desta expressão: s.anguloBruto = anguloBruto;
    s.anguloBruto = anguloBruto;
    // Atribui o valor calculado a partir desta expressão: s.confianca = confianca;
    s.confianca = confianca;
    // Atribui o valor calculado a partir desta expressão: s.ultimoQuadroValidoMs = agoraMs;
    s.ultimoQuadroValidoMs = agoraMs;
    // Atribui o valor calculado a partir desta expressão: s.diagnostico = { ...s.diagnostico, anguloBruto, anguloSuavizado: angulo, modoAngulo: modo };
    s.diagnostico = { ...s.diagnostico, anguloBruto, anguloSuavizado: angulo, modoAngulo: modo };
    // Atribui o valor calculado a partir desta expressão: s = { ...s, ...inferirClasse(s, quadro, config, agoraMs) };
    s = { ...s, ...inferirClasse(s, quadro, config, agoraMs) };
    // Controla este caminho condicional: if (s.fasePreparacao === 'enquadramento') {
    if (s.fasePreparacao === 'enquadramento') {
        // Devolve o resultado desta função: return { ...s, mensagemStatus: s.preparacao.mensagem, tipoMensagem: s.preparacao.pronto ? 'normal' : 'avi
        return { ...s, mensagemStatus: s.preparacao.mensagem, tipoMensagem: s.preparacao.pronto ? 'normal' : 'aviso' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const anguloOutro = bilateral ? calcularAngulo(modo === '3d' ? mundo.pontos : imagem.pontos, ...indicesOu
    const anguloOutro = bilateral ? calcularAngulo(modo === '3d' ? mundo.pontos : imagem.pontos, ...indicesOutro, opcoes) : angulo;
    // Declara ou atualiza os dados usados por este trecho: const posInicial = Math.abs(angulo - config.anguloInicial) <= config.tolerancia
    const posInicial = Math.abs(angulo - config.anguloInicial) <= config.tolerancia
        // Continua a instrução iniciada nas linhas anteriores: && Math.abs(anguloOutro - config.anguloInicial) <= config.tolerancia;
        && Math.abs(anguloOutro - config.anguloInicial) <= config.tolerancia;
    // Declara ou atualiza os dados usados por este trecho: const posFinal = Math.abs(angulo - config.anguloFinal) <= config.tolerancia
    const posFinal = Math.abs(angulo - config.anguloFinal) <= config.tolerancia
        // Continua a instrução iniciada nas linhas anteriores: && Math.abs(anguloOutro - config.anguloFinal) <= config.tolerancia;
        && Math.abs(anguloOutro - config.anguloFinal) <= config.tolerancia;
    // Controla este caminho condicional: if (s.estadoMovimento !== ESTADOS.AGUARDANDO) {
    if (s.estadoMovimento !== ESTADOS.AGUARDANDO) {
        // Declara ou atualiza os dados usados por este trecho: const postura = avaliarCompensacoes(imagem.pontos, s.referenciaCompensacoes, config);
        const postura = avaliarCompensacoes(imagem.pontos, s.referenciaCompensacoes, config);
        // Controla este caminho condicional: if (postura.motivo) {
        if (postura.motivo) {
            // Controla este caminho condicional: if (s.posturaCandidata !== postura.motivo) s.posturaDesdeMs = agoraMs;
            if (s.posturaCandidata !== postura.motivo) s.posturaDesdeMs = agoraMs;
            // Atribui o valor calculado a partir desta expressão: s.posturaCandidata = postura.motivo;
            s.posturaCandidata = postura.motivo;
            // Controla este caminho condicional: if (agoraMs - s.posturaDesdeMs >= config.compensacaoMs) {
            if (agoraMs - s.posturaDesdeMs >= config.compensacaoMs) {
                // Atribui o valor calculado a partir desta expressão: s.motivoPosturaIncorreta = postura.motivo;
                s.motivoPosturaIncorreta = postura.motivo;
                // Atribui o valor calculado a partir desta expressão: s.mensagemStatus = postura.motivo;
                s.mensagemStatus = postura.motivo;
                // Atribui o valor calculado a partir desta expressão: s.tipoMensagem = 'aviso';
                s.tipoMensagem = 'aviso';
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } else { s.posturaDesdeMs = null; s.posturaCandidata = null; }
        } else { s.posturaDesdeMs = null; s.posturaCandidata = null; }
        // Controla este caminho condicional: if (s.inicioRepeticaoMs != null) {
        if (s.inicioRepeticaoMs != null) {
            // Declara ou atualiza os dados usados por este trecho: const m = s.medicao || {};
            const m = s.medicao || {};
            // Atribui o valor calculado a partir desta expressão: s.medicao = { ...m, minimo: Math.min(m.minimo ?? config.anguloInicial, angulo),
            s.medicao = { ...m, minimo: Math.min(m.minimo ?? config.anguloInicial, angulo),
                // Continua a instrução iniciada nas linhas anteriores: maximo: Math.max(m.maximo ?? config.anguloInicial, angulo),
                maximo: Math.max(m.maximo ?? config.anguloInicial, angulo),
                // Continua a instrução iniciada nas linhas anteriores: amostras: (m.amostras || 0) + 1, confiancaTotal: (m.confiancaTotal || 0) + confianca,
                amostras: (m.amostras || 0) + 1, confiancaTotal: (m.confiancaTotal || 0) + confianca,
                // Continua a instrução iniciada nas linhas anteriores: observadoMs: (m.observadoMs || 0) + Math.min(dtMs, 200),
                observadoMs: (m.observadoMs || 0) + Math.min(dtMs, 200),
                // Continua a instrução iniciada nas linhas anteriores: posturaObservadaMs: (m.posturaObservadaMs || 0) + (postura.avaliada ? Math.min(dtMs, 200) : 0),
                posturaObservadaMs: (m.posturaObservadaMs || 0) + (postura.avaliada ? Math.min(dtMs, 200) : 0),
                // Continua a instrução iniciada nas linhas anteriores: jitterTotal: (m.jitterTotal || 0) + Math.abs(anguloBruto - angulo),
                jitterTotal: (m.jitterTotal || 0) + Math.abs(anguloBruto - angulo),
                // Continua a instrução iniciada nas linhas anteriores: posturaAvaliada: m.posturaAvaliada || postura.avaliada,
                posturaAvaliada: m.posturaAvaliada || postura.avaliada,
                // Continua a instrução iniciada nas linhas anteriores: posturaIncorretaMs: (m.posturaIncorretaMs || 0) + (postura.motivo ? Math.min(dtMs, 200) : 0) };
                posturaIncorretaMs: (m.posturaIncorretaMs || 0) + (postura.motivo ? Math.min(dtMs, 200) : 0) };
            // Atribui o valor calculado a partir desta expressão: s.tempoRepeticao = calcularTempoRepeticao(s.inicioRepeticaoMs, agoraMs);
            s.tempoRepeticao = calcularTempoRepeticao(s.inicioRepeticaoMs, agoraMs);
            // Controla este caminho condicional: if (config.tempoMaximo != null && s.tempoRepeticao > config.tempoMaximo)
            if (config.tempoMaximo != null && s.tempoRepeticao > config.tempoMaximo)
                // Devolve o resultado desta função: return rejeitar(s, config, agoraMs, 'Movimento muito lento.', 'Movimento muito lento. Recomece na posição
                return rejeitar(s, config, agoraMs, 'Movimento muito lento.', 'Movimento muito lento. Recomece na posição inicial.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (s.estadoMovimento === ESTADOS.INICIO) {
    if (s.estadoMovimento === ESTADOS.INICIO) {
        // Declara ou atualiza os dados usados por este trecho: const deslocamento = Math.abs(angulo - config.anguloInicial);
        const deslocamento = Math.abs(angulo - config.anguloInicial);
        // Controla este caminho condicional: if (!posInicial && s.inicioRepeticaoMs == null) {
        if (!posInicial && s.inicioRepeticaoMs == null) {
            // Atribui o valor calculado a partir desta expressão: s.motivoErro = null;
            s.motivoErro = null;
            // Atribui o valor calculado a partir desta expressão: s.inicioRepeticaoMs = agoraMs;
            s.inicioRepeticaoMs = agoraMs;
            // Atribui o valor calculado a partir desta expressão: s.medicao = { minimo: Math.min(angulo, config.anguloInicial), maximo: Math.max(angulo, config.angulo
            s.medicao = { minimo: Math.min(angulo, config.anguloInicial), maximo: Math.max(angulo, config.anguloInicial) };
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (deslocamento > config.tolerancia + 5) {
        if (deslocamento > config.tolerancia + 5) {
            // Atribui o valor calculado a partir desta expressão: s.foraDesdeMs ??= agoraMs;
            s.foraDesdeMs ??= agoraMs;
            // Controla este caminho condicional: if (agoraMs - s.foraDesdeMs >= 150) s.saiuDaPosicaoInicial = true;
            if (agoraMs - s.foraDesdeMs >= 150) s.saiuDaPosicaoInicial = true;
        // Continua a instrução iniciada nas linhas anteriores: } else s.foraDesdeMs = null;
        } else s.foraDesdeMs = null;
        // Controla este caminho condicional: if (s.saiuDaPosicaoInicial && posInicial) {
        if (s.saiuDaPosicaoInicial && posInicial) {
            // Atribui o valor calculado a partir desta expressão: s.retornoDesdeMs ??= agoraMs;
            s.retornoDesdeMs ??= agoraMs;
            // Controla este caminho condicional: if (agoraMs - s.retornoDesdeMs >= config.confirmacaoMs)
            if (agoraMs - s.retornoDesdeMs >= config.confirmacaoMs)
                // Devolve o resultado desta função: return rejeitar(s, config, agoraMs, 'Movimento incompleto: alcance a posição final antes de voltar.');
                return rejeitar(s, config, agoraMs, 'Movimento incompleto: alcance a posição final antes de voltar.');
        // Continua a instrução iniciada nas linhas anteriores: } else s.retornoDesdeMs = null;
        } else s.retornoDesdeMs = null;
        // Declara ou atualiza os dados usados por este trecho: const sentido = Math.sign(config.anguloFinal - config.anguloInicial);
        const sentido = Math.sign(config.anguloFinal - config.anguloInicial);
        // Declara ou atualiza os dados usados por este trecho: const oposto = sentido * (angulo - config.anguloInicial) < -(config.tolerancia + 15);
        const oposto = sentido * (angulo - config.anguloInicial) < -(config.tolerancia + 15);
        // Controla este caminho condicional: if (oposto) {
        if (oposto) {
            // Atribui o valor calculado a partir desta expressão: s.opostoDesdeMs ??= agoraMs;
            s.opostoDesdeMs ??= agoraMs;
            // Controla este caminho condicional: if (agoraMs - s.opostoDesdeMs >= config.confirmacaoMs)
            if (agoraMs - s.opostoDesdeMs >= config.confirmacaoMs)
                // Devolve o resultado desta função: return rejeitar(s, config, agoraMs, 'Movimento no sentido oposto. Recomece na posição inicial.');
                return rejeitar(s, config, agoraMs, 'Movimento no sentido oposto. Recomece na posição inicial.');
        // Continua a instrução iniciada nas linhas anteriores: } else s.opostoDesdeMs = null;
        } else s.opostoDesdeMs = null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const noAlvo = s.estadoMovimento === ESTADOS.INICIO ? posFinal : posInicial;
    const noAlvo = s.estadoMovimento === ESTADOS.INICIO ? posFinal : posInicial;
    // Controla este caminho condicional: if (!noAlvo) {
    if (!noAlvo) {
        // Atribui o valor calculado a partir desta expressão: s.alvoDesdeMs = null;
        s.alvoDesdeMs = null;
        // Controla este caminho condicional: if (!s.motivoPosturaIncorreta) {
        if (!s.motivoPosturaIncorreta) {
            // Atribui o valor calculado a partir desta expressão: s.mensagemStatus = s.motivoErro && s.inicioRepeticaoMs == null ? s.motivoErro
            s.mensagemStatus = s.motivoErro && s.inicioRepeticaoMs == null ? s.motivoErro
                // Continua a instrução iniciada nas linhas anteriores: : s.estadoMovimento === ESTADOS.AGUARDANDO ? 'Assuma a posição inicial.'
                : s.estadoMovimento === ESTADOS.AGUARDANDO ? 'Assuma a posição inicial.'
                // Continua a instrução iniciada nas linhas anteriores: : s.estadoMovimento === ESTADOS.INICIO ? `Continue até o alvo de ${Math.round(config.anguloFinal)}°.` : 'Contr
                : s.estadoMovimento === ESTADOS.INICIO ? `Continue até o alvo de ${Math.round(config.anguloFinal)}°.` : 'Controle a volta à posição inicial.';
            // Atribui o valor calculado a partir desta expressão: s.tipoMensagem = 'normal';
            s.tipoMensagem = 'normal';
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Devolve o resultado desta função: return s;
        return s;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Atribui o valor calculado a partir desta expressão: s.alvoDesdeMs ??= agoraMs;
    s.alvoDesdeMs ??= agoraMs;
    // Declara ou atualiza os dados usados por este trecho: const permanencia = agoraMs - s.alvoDesdeMs;
    const permanencia = agoraMs - s.alvoDesdeMs;
    // Declara ou atualiza os dados usados por este trecho: const espera = s.estadoMovimento === ESTADOS.INICIO ? Math.max(config.confirmacaoMs, config.permanenciaMs
    const espera = s.estadoMovimento === ESTADOS.INICIO ? Math.max(config.confirmacaoMs, config.permanenciaMs) : config.confirmacaoMs;
    // Controla este caminho condicional: if (permanencia < espera) {
    if (permanencia < espera) {
        // Controla este caminho condicional: if (s.estadoMovimento === ESTADOS.INICIO && !s.motivoPosturaIncorreta) s.mensagemStatus = `Mantenha a pos
        if (s.estadoMovimento === ESTADOS.INICIO && !s.motivoPosturaIncorreta) s.mensagemStatus = `Mantenha a posição por ${(Math.max(0, espera - permanencia) / 1000).toFixed(1)} s.`;
        // Devolve o resultado desta função: return s;
        return s;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Atribui o valor calculado a partir desta expressão: s.alvoDesdeMs = null;
    s.alvoDesdeMs = null;
    // Controla este caminho condicional: if (s.estadoMovimento === ESTADOS.AGUARDANDO) {
    if (s.estadoMovimento === ESTADOS.AGUARDANDO) {
        // Devolve o resultado desta função: return { ...s, estadoMovimento: ESTADOS.INICIO, referenciaCompensacoes: referencia(imagem.pontos, config,
        return { ...s, estadoMovimento: ESTADOS.INICIO, referenciaCompensacoes: referencia(imagem.pontos, config, s),
            // Continua a instrução iniciada nas linhas anteriores: mensagemStatus: s.motivoErro || 'Posição inicial confirmada. Inicie o movimento.',
            mensagemStatus: s.motivoErro || 'Posição inicial confirmada. Inicie o movimento.',
            // Continua a instrução iniciada nas linhas anteriores: tipoMensagem: s.motivoErro ? 'aviso' : 'normal' };
            tipoMensagem: s.motivoErro ? 'aviso' : 'normal' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (s.estadoMovimento === ESTADOS.INICIO) {
    if (s.estadoMovimento === ESTADOS.INICIO) {
        // Atribui o valor calculado a partir desta expressão: s.medicao = { ...s.medicao, finalMs: agoraMs, permanenciaFinalMs: permanencia };
        s.medicao = { ...s.medicao, finalMs: agoraMs, permanenciaFinalMs: permanencia };
        // Devolve o resultado desta função: return { ...s, estadoMovimento: ESTADOS.FINAL,
        return { ...s, estadoMovimento: ESTADOS.FINAL,
            // Continua a instrução iniciada nas linhas anteriores: mensagemStatus: s.motivoPosturaIncorreta || 'Posição final confirmada. Volte ao início.' };
            mensagemStatus: s.motivoPosturaIncorreta || 'Posição final confirmada. Volte ao início.' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const tempo = calcularTempoRepeticao(s.inicioRepeticaoMs, agoraMs);
    const tempo = calcularTempoRepeticao(s.inicioRepeticaoMs, agoraMs);
    // Declara ou atualiza os dados usados por este trecho: const validacao = validarTempoRepeticao(tempo, config.tempoMinimo, config.tempoMaximo);
    const validacao = validarTempoRepeticao(tempo, config.tempoMinimo, config.tempoMaximo);
    // Controla este caminho condicional: if (!validacao.valido) return rejeitar(s, config, agoraMs,
    if (!validacao.valido) return rejeitar(s, config, agoraMs,
        // Atribui o valor calculado a partir desta expressão: validacao.motivo === 'MUITO_RAPIDO' ? 'Movimento muito rápido.' : 'Movimento muito lento.',
        validacao.motivo === 'MUITO_RAPIDO' ? 'Movimento muito rápido.' : 'Movimento muito lento.',
        // Atribui o valor calculado a partir desta expressão: validacao.motivo === 'MUITO_RAPIDO' ? 'Movimento muito rápido. Tente novamente.' : 'Movimento muito
        validacao.motivo === 'MUITO_RAPIDO' ? 'Movimento muito rápido. Tente novamente.' : 'Movimento muito lento. Tente novamente.');
    // Declara ou atualiza os dados usados por este trecho: const amplitude = (s.medicao?.maximo ?? 0) - (s.medicao?.minimo ?? 0);
    const amplitude = (s.medicao?.maximo ?? 0) - (s.medicao?.minimo ?? 0);
    // Controla este caminho condicional: if (amplitude < config.amplitudeMinima) return rejeitar(s, config, agoraMs, 'Amplitude abaixo do mínimo c
    if (amplitude < config.amplitudeMinima) return rejeitar(s, config, agoraMs, 'Amplitude abaixo do mínimo configurado.');
    // Declara ou atualiza os dados usados por este trecho: const velocidade = tempo ? amplitude * 2 / tempo : 0;
    const velocidade = tempo ? amplitude * 2 / tempo : 0;
    // Controla este caminho condicional: if (config.velocidadeMaxima != null && velocidade > config.velocidadeMaxima) return rejeitar(s, config, a
    if (config.velocidadeMaxima != null && velocidade > config.velocidadeMaxima) return rejeitar(s, config, agoraMs, 'Controle a velocidade do movimento.');
    // Controla este caminho condicional: if (config.velocidadeMinima != null && velocidade < config.velocidadeMinima) return rejeitar(s, config, a
    if (config.velocidadeMinima != null && velocidade < config.velocidadeMinima) return rejeitar(s, config, agoraMs, 'Movimento abaixo da velocidade orientada.');
    // Controla este caminho condicional: if (s.motivoPosturaIncorreta) return rejeitar(s, config, agoraMs, s.motivoPosturaIncorreta, `${s.motivoPo
    if (s.motivoPosturaIncorreta) return rejeitar(s, config, agoraMs, s.motivoPosturaIncorreta, `${s.motivoPosturaIncorreta} Repita o movimento.`);
    // Controla este caminho condicional: if (config.lado === 'bilateral') {
    if (config.lado === 'bilateral') {
        // Declara ou atualiza os dados usados por este trecho: const oposto = numero % 2 ? numero + 1 : numero - 1;
        const oposto = numero % 2 ? numero + 1 : numero - 1;
        // Declara ou atualiza os dados usados por este trecho: const p = obterPontosAngulo(oposto);
        const p = obterPontosAngulo(oposto);
        // Controla este caminho condicional: if (!pontosVisiveis(pontosBrutos, p.pontoA, p.pontoB, p.pontoC, config.visibilidadeMinima))
        if (!pontosVisiveis(pontosBrutos, p.pontoA, p.pontoB, p.pontoC, config.visibilidadeMinima))
            // Devolve o resultado desta função: return { ...reiniciarCiclo(s), mensagemStatus: 'Mostre os dois lados para avaliar o movimento bilateral.'
            return { ...reiniciarCiclo(s), mensagemStatus: 'Mostre os dois lados para avaliar o movimento bilateral.', tipoMensagem: 'aviso' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const detalhes = registrarDetalhe(s, config, agoraMs, true, null);
    const detalhes = registrarDetalhe(s, config, agoraMs, true, null);
    // Atribui o valor calculado a partir desta expressão: s = registrarRepeticaoValida({ ...s, estadoMovimento: ESTADOS.INICIO }, config.repeticoesPorSerie, c
    s = registrarRepeticaoValida({ ...s, estadoMovimento: ESTADOS.INICIO }, config.repeticoesPorSerie, config.totalSeries);
    // Devolve o resultado desta função: return { ...s, ...marcosVazios, ...detalhes, medicao: null, inicioRepeticaoMs: null,
    return { ...s, ...marcosVazios, ...detalhes, medicao: null, inicioRepeticaoMs: null,
        // Continua a instrução iniciada nas linhas anteriores: tempoRepeticao: tempo, repeticaoContada: true, saiuDaPosicaoInicial: false,
        tempoRepeticao: tempo, repeticaoContada: true, saiuDaPosicaoInicial: false,
        // Continua a instrução iniciada nas linhas anteriores: motivoPosturaIncorreta: null, tipoMensagem: 'normal',
        motivoPosturaIncorreta: null, tipoMensagem: 'normal',
        // Continua a instrução iniciada nas linhas anteriores: referenciaCompensacoes: s.exercicioConcluido ? null : referencia(imagem.pontos, config, s),
        referenciaCompensacoes: s.exercicioConcluido ? null : referencia(imagem.pontos, config, s),
        // Continua a instrução iniciada nas linhas anteriores: mensagemStatus: s.exercicioConcluido ? 'Exercício concluído!' : s.serieConcluida
        mensagemStatus: s.exercicioConcluido ? 'Exercício concluído!' : s.serieConcluida
            // Continua a instrução iniciada nas linhas anteriores: ? `Série ${estadoAtual.serieAtual} concluída!` : `Repetição ${s.repeticoesRealizadas} concluída!` };
            ? `Série ${estadoAtual.serieAtual} concluída!` : `Repetição ${s.repeticoesRealizadas} concluída!` };
// Fecha a estrutura aberta nas linhas anteriores.
}
