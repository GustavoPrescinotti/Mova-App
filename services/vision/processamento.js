import { calcularAngulo, confiancaPonto, pontosMundoValidos, pontosVisiveis } from './angulos.js';
import { criarClassificador } from './classificador.js';
import { avaliarCompensacoes, criarReferenciaCompensacoes } from './compensacoes.js';
import { avaliarEnquadramento } from './enquadramento.js';
import { obterPontosAngulo } from './pose.js';
import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
import { detalharRepeticao, resumirQualidade } from './qualidade.js';
import { escolherArticulacao, filtrarLandmarks } from './rastreamento.js';
import {
    ESTADOS, calcularTempoRepeticao, criarEstadoExercicio,
    registrarRepeticaoValida, resetarMovimento, validarTempoRepeticao,
} from './repeticoes.js';

const semEventos = { serieConcluida: false, repeticaoContada: false, tentativaIncorreta: false };
const classificadores = new WeakMap();
const marcosVazios = { alvoDesdeMs: null, foraDesdeMs: null, retornoDesdeMs: null,
    posturaDesdeMs: null, posturaCandidata: null, opostoDesdeMs: null };

export function criarSessaoExercicio({ preparar = false } = {}) {
    return { ...criarEstadoExercicio(), ...semEventos, ...marcosVazios,
        anguloAtual: null, anguloBruto: null, historicoAngulos: [], ultimoQuadroValidoMs: null,
        ultimoQuadroRecebidoMs: null, filtroImagem: null, filtroMundo: null, modoAngulo: null,
        numeroArticulacaoAtiva: null, landmarksSuavizados: [], preparacao: {},
        fasePreparacao: preparar ? 'enquadramento' : 'execucao',
        repeticoesDetalhadas: [], qualidadeUltima: null, resumoQualidade: resumirQualidade([]),
        medicao: null, diagnostico: {}, classificacao: null, ultimaClassificacaoMs: null,
        posicaoDesdeMs: null, confianca: 0 };
}

function reiniciarCiclo(estado) {
    return { ...resetarMovimento(estado), ...marcosVazios, medicao: null,
        referenciaCompensacoes: null, modoMovimento: null, classificacao: null,
        classificacaoEma: null, ultimaClassificacaoMs: null };
}

export function iniciarExecucao(estado) {
    if (!estado.preparacao?.pronto) return estado;
    return { ...reiniciarCiclo(estado), fasePreparacao: 'execucao', mensagemStatus: 'Assuma a posição inicial prescrita.' };
}

function registrarDetalhe(estado, config, agoraMs, valido, motivo) {
    const detalhe = detalharRepeticao(estado, config, agoraMs, valido, motivo);
    const repeticoesDetalhadas = [...estado.repeticoesDetalhadas, detalhe].slice(-1000);
    return { qualidadeUltima: detalhe, repeticoesDetalhadas, resumoQualidade: resumirQualidade(repeticoesDetalhadas) };
}

function rejeitar(estado, config, agoraMs, motivo, mensagem = motivo) {
    const detalhes = registrarDetalhe(estado, config, agoraMs, false, motivo);
    return { ...reiniciarCiclo(estado), ...detalhes, tentativaIncorreta: true,
        repeticoesIncorretasTotal: estado.repeticoesIncorretasTotal + 1,
        mensagemStatus: mensagem, tipoMensagem: 'aviso', motivoErro: motivo };
}

function configurarAtiva(config, numero) {
    return { ...config, numeroArticulacao: numero, ...obterPontosAngulo(numero) };
}

function referencia(pontos, config, estado) {
    return criarReferenciaCompensacoes(pontos, config,
        config.posicaoEsperada === POSICOES.AUTO ? estado.posicaoDetectada : config.posicaoEsperada);
}

function acompanharPosicao(estado, pontos, agoraMs) {
    const posicao = detectarPosicaoCorporal(pontos);
    if (!posicao) return { posicaoCandidata: null, posicaoDesdeMs: null,
        posicaoDetectada: estado.ultimaPosicaoValidaMs != null && agoraMs - estado.ultimaPosicaoValidaMs >= 1000 ? null : estado.posicaoDetectada };
    const desde = posicao === estado.posicaoCandidata ? (estado.posicaoDesdeMs ?? agoraMs) : agoraMs;
    return { posicaoCandidata: posicao, posicaoDesdeMs: desde, ultimaPosicaoValidaMs: agoraMs,
        posicaoDetectada: agoraMs - desde >= 300 ? posicao : estado.posicaoDetectada };
}

function inferirClasse(estado, quadro, config, agoraMs) {
    const modelo = config.modeloClassificador;
    if (!modelo || String(modelo.exercicioId) !== String(config.exercicioId)) return { classificacao: null };
    if (estado.ultimaClassificacaoMs != null && agoraMs - estado.ultimaClassificacaoMs < 200) return {};
    try {
        const lado = config.numeroArticulacao % 2 ? 'esquerdo' : 'direito';
        let classificador = classificadores.get(modelo);
        if (!classificador) {
            classificador = criarClassificador(modelo);
            classificadores.set(modelo, classificador);
        }
        const resultado = classificador.classificar(modelo.espaco === 'world' ? quadro.worldLandmarks : (quadro.points || quadro.landmarks), {
            lado: config.lado === 'bilateral' ? 'bilateral' : lado, exercicioId: config.exercicioId,
        });
        if (!resultado.valido) return { classificacao: resultado, classificacaoEma: null, ultimaClassificacaoMs: agoraMs };
        const anterior = estado.classificacaoEma;
        const dt = anterior ? Math.min(1000, agoraMs - anterior.ms) : 1000;
        const peso = anterior ? 1 - Math.exp(-dt / 250) : 1;
        const probabilidades = Object.fromEntries(Object.entries(resultado.probabilidades).map(([classe, valor]) => [
            classe, peso * valor + (1 - peso) * (anterior?.valores?.[classe] || 0),
        ]));
        const ranking = Object.entries(probabilidades).sort((a, b) => b[1] - a[1]);
        let classe = ranking[0]?.[0] ?? null;
        const previa = estado.classificacao?.classe;
        if (previa && (probabilidades[previa] || 0) > 0.55
            && (probabilidades[classe] || 0) - probabilidades[previa] < 0.15) classe = previa;
        const confianca = probabilidades[classe] || 0;
        const margem = ranking.length > 1 ? ranking[0][1] - ranking[1][1] : 0;
        if (confianca < (modelo.parametros?.confiancaMinima ?? 0.6)
            || margem < (modelo.parametros?.margemMinima ?? 0.15)) classe = null;
        return { classificacao: { ...resultado, classe, valido: classe !== null, confianca, margem, probabilidades,
            motivo: classe ? null : 'aguardando_estabilidade' },
        classificacaoEma: { ms: agoraMs, valores: probabilidades }, ultimaClassificacaoMs: agoraMs };
    } catch (erro) {
        return { classificacao: { valido: false, classe: null, motivo: erro.message }, ultimaClassificacaoMs: agoraMs };
    }
}

export function processarQuadro(estadoAtual, entrada, configuracao, agoraArgumento) {
    const quadro = Array.isArray(entrada) ? { points: entrada } : (entrada || {});
    const agoraMs = agoraArgumento ?? quadro.timestampMs ?? Date.now();
    let s = { ...estadoAtual, ...semEventos };
    if (!Number.isFinite(agoraMs) || s.exercicioConcluido) return s;
    if (s.ultimoQuadroRecebidoMs != null && agoraMs <= s.ultimoQuadroRecebidoMs) return s;
    const dtMs = s.ultimoQuadroRecebidoMs == null ? 0 : agoraMs - s.ultimoQuadroRecebidoMs;
    if (dtMs > 500) {
        s = { ...reiniciarCiclo(s), filtroImagem: null, filtroMundo: null,
            preparacao: {}, posicaoCandidata: null, posicaoDesdeMs: null };
    }
    s.ultimoQuadroRecebidoMs = agoraMs;
    const pontosBrutos = quadro.points || quadro.landmarks || [];
    const bloqueado = s.fasePreparacao !== 'enquadramento' && s.estadoMovimento !== ESTADOS.AGUARDANDO;
    const numero = escolherArticulacao(pontosBrutos, configuracao, s.numeroArticulacaoAtiva, bloqueado);
    if (s.numeroArticulacaoAtiva && numero !== s.numeroArticulacaoAtiva) s = { ...reiniciarCiclo(s), filtroImagem: null, filtroMundo: null, modoAngulo: null };
    s.numeroArticulacaoAtiva = numero;
    const config = configurarAtiva(configuracao, numero);
    const indices = [config.pontoA, config.pontoB, config.pontoC];
    const outro = obterPontosAngulo(numero % 2 ? numero + 1 : numero - 1);
    const indicesOutro = [outro.pontoA, outro.pontoB, outro.pontoC];
    const bilateral = config.lado === 'bilateral';
    const visivel = pontosVisiveis(pontosBrutos, ...indices, config.visibilidadeMinima)
        && (!bilateral || pontosVisiveis(pontosBrutos, ...indicesOutro, config.visibilidadeMinima));
    const worldValido = pontosMundoValidos(quadro.worldLandmarks, bilateral ? [...indices, ...indicesOutro] : indices, config.visibilidadeMinima);
    const modo = s.modoAngulo ?? (config.modoAngulo === '2d' ? '2d' : worldValido ? '3d' : config.modoAngulo === '3d' ? '3d' : '2d');
    const imagem = filtrarLandmarks(pontosBrutos, s.filtroImagem, agoraMs, { limite: config.visibilidadeMinima });
    const mundo = filtrarLandmarks(quadro.worldLandmarks, s.filtroMundo, agoraMs, { limite: config.visibilidadeMinima });
    s.filtroImagem = imagem.estado;
    s.filtroMundo = mundo.estado;
    s.landmarksSuavizados = imagem.pontos;
    s = { ...s, ...acompanharPosicao(s, pontosBrutos, agoraMs) };
    s.preparacao = avaliarEnquadramento(pontosBrutos, config, quadro, s.preparacao, agoraMs);
    if (s.fasePreparacao === 'enquadramento' && config.posicaoEsperada !== POSICOES.AUTO
        && s.posicaoDetectada && s.posicaoDetectada !== config.posicaoEsperada) {
        s.preparacao = { ...s.preparacao, pronto: false, progresso: 0, desdeMs: null,
            mensagem: 'Assuma a posição corporal prescrita antes de ajustar o movimento.' };
    }
    const confianca = visivel ? Math.min(...indices.map(i => confiancaPonto(pontosBrutos[i]))) : 0;
    s.diagnostico = { ...s.diagnostico, confianca, modoAngulo: modo,
        lado: numero % 2 ? 'esquerdo' : 'direito', fps: quadro.fps ?? (dtMs ? 1000 / dtMs : 0),
        inferenciaMs: quadro.inferenceMs ?? null, luminosidade: quadro.brightness ?? null,
        confiancaArticulacoes: Object.fromEntries(indices.map(i => [i, confiancaPonto(pontosBrutos[i])])),
        fase: s.fasePreparacao === 'execucao' ? s.estadoMovimento : s.fasePreparacao };
    if (!visivel || (modo === '3d' && !worldValido)) {
        if (s.ultimoQuadroValidoMs != null && agoraMs - s.ultimoQuadroValidoMs >= 1000) s = reiniciarCiclo(s);
        s = { ...s, ...marcosVazios, anguloAtual: null, confianca: 0, classificacao: null,
            classificacaoEma: null, ultimaClassificacaoMs: null };
        s.mensagemStatus = !visivel ? pontosBrutos.length ? 'Articulação fora da câmera' : 'Pessoa não detectada' : 'Aguarde a articulação ficar visível em 3D.';
        s.tipoMensagem = 'aviso';
        return s;
    }
    const escalaX = quadro.imageWidth && quadro.imageHeight ? quadro.imageWidth / quadro.imageHeight : 1;
    const opcoes = modo === '3d' ? { tresD: true } : { escalaX };
    const anguloBruto = calcularAngulo(modo === '3d' ? quadro.worldLandmarks : pontosBrutos, ...indices, opcoes);
    const angulo = calcularAngulo(modo === '3d' ? mundo.pontos : imagem.pontos, ...indices, opcoes);
    if (!Number.isFinite(angulo) || !Number.isFinite(anguloBruto)) {
        return { ...s, ...marcosVazios, anguloAtual: null, mensagemStatus: 'Mude o enquadramento: articulação sobreposta na imagem.', tipoMensagem: 'aviso' };
    }
    if (s.fasePreparacao !== 'enquadramento') s.modoAngulo = modo;
    s.anguloAtual = angulo;
    s.anguloBruto = anguloBruto;
    s.confianca = confianca;
    s.ultimoQuadroValidoMs = agoraMs;
    s.diagnostico = { ...s.diagnostico, anguloBruto, anguloSuavizado: angulo, modoAngulo: modo };
    s = { ...s, ...inferirClasse(s, quadro, config, agoraMs) };
    if (s.fasePreparacao === 'enquadramento') {
        return { ...s, mensagemStatus: s.preparacao.mensagem, tipoMensagem: s.preparacao.pronto ? 'normal' : 'aviso' };
    }

    const anguloOutro = bilateral ? calcularAngulo(modo === '3d' ? mundo.pontos : imagem.pontos, ...indicesOutro, opcoes) : angulo;
    const posInicial = Math.abs(angulo - config.anguloInicial) <= config.tolerancia
        && Math.abs(anguloOutro - config.anguloInicial) <= config.tolerancia;
    const posFinal = Math.abs(angulo - config.anguloFinal) <= config.tolerancia
        && Math.abs(anguloOutro - config.anguloFinal) <= config.tolerancia;
    if (s.estadoMovimento !== ESTADOS.AGUARDANDO) {
        const postura = avaliarCompensacoes(imagem.pontos, s.referenciaCompensacoes, config);
        if (postura.motivo) {
            if (s.posturaCandidata !== postura.motivo) s.posturaDesdeMs = agoraMs;
            s.posturaCandidata = postura.motivo;
            if (agoraMs - s.posturaDesdeMs >= config.compensacaoMs) {
                s.motivoPosturaIncorreta = postura.motivo;
                s.mensagemStatus = postura.motivo;
                s.tipoMensagem = 'aviso';
            }
        } else { s.posturaDesdeMs = null; s.posturaCandidata = null; }
        if (s.inicioRepeticaoMs != null) {
            const m = s.medicao || {};
            s.medicao = { ...m, minimo: Math.min(m.minimo ?? config.anguloInicial, angulo),
                maximo: Math.max(m.maximo ?? config.anguloInicial, angulo),
                amostras: (m.amostras || 0) + 1, confiancaTotal: (m.confiancaTotal || 0) + confianca,
                observadoMs: (m.observadoMs || 0) + Math.min(dtMs, 200),
                posturaObservadaMs: (m.posturaObservadaMs || 0) + (postura.avaliada ? Math.min(dtMs, 200) : 0),
                jitterTotal: (m.jitterTotal || 0) + Math.abs(anguloBruto - angulo),
                posturaAvaliada: m.posturaAvaliada || postura.avaliada,
                posturaIncorretaMs: (m.posturaIncorretaMs || 0) + (postura.motivo ? Math.min(dtMs, 200) : 0) };
            s.tempoRepeticao = calcularTempoRepeticao(s.inicioRepeticaoMs, agoraMs);
            if (config.tempoMaximo != null && s.tempoRepeticao > config.tempoMaximo)
                return rejeitar(s, config, agoraMs, 'Movimento muito lento.', 'Movimento muito lento. Recomece na posição inicial.');
        }
    }

    if (s.estadoMovimento === ESTADOS.INICIO) {
        const deslocamento = Math.abs(angulo - config.anguloInicial);
        if (!posInicial && s.inicioRepeticaoMs == null) {
            s.motivoErro = null;
            s.inicioRepeticaoMs = agoraMs;
            s.medicao = { minimo: Math.min(angulo, config.anguloInicial), maximo: Math.max(angulo, config.anguloInicial) };
        }
        if (deslocamento > config.tolerancia + 5) {
            s.foraDesdeMs ??= agoraMs;
            if (agoraMs - s.foraDesdeMs >= 150) s.saiuDaPosicaoInicial = true;
        } else s.foraDesdeMs = null;
        if (s.saiuDaPosicaoInicial && posInicial) {
            s.retornoDesdeMs ??= agoraMs;
            if (agoraMs - s.retornoDesdeMs >= config.confirmacaoMs)
                return rejeitar(s, config, agoraMs, 'Movimento incompleto: alcance a posição final antes de voltar.');
        } else s.retornoDesdeMs = null;
        const sentido = Math.sign(config.anguloFinal - config.anguloInicial);
        const oposto = sentido * (angulo - config.anguloInicial) < -(config.tolerancia + 15);
        if (oposto) {
            s.opostoDesdeMs ??= agoraMs;
            if (agoraMs - s.opostoDesdeMs >= config.confirmacaoMs)
                return rejeitar(s, config, agoraMs, 'Movimento no sentido oposto. Recomece na posição inicial.');
        } else s.opostoDesdeMs = null;
    }

    const noAlvo = s.estadoMovimento === ESTADOS.INICIO ? posFinal : posInicial;
    if (!noAlvo) {
        s.alvoDesdeMs = null;
        if (!s.motivoPosturaIncorreta) {
            s.mensagemStatus = s.motivoErro && s.inicioRepeticaoMs == null ? s.motivoErro
                : s.estadoMovimento === ESTADOS.AGUARDANDO ? 'Assuma a posição inicial.'
                : s.estadoMovimento === ESTADOS.INICIO ? `Continue até o alvo de ${Math.round(config.anguloFinal)}°.` : 'Controle a volta à posição inicial.';
            s.tipoMensagem = 'normal';
        }
        return s;
    }
    s.alvoDesdeMs ??= agoraMs;
    const permanencia = agoraMs - s.alvoDesdeMs;
    const espera = s.estadoMovimento === ESTADOS.INICIO ? Math.max(config.confirmacaoMs, config.permanenciaMs) : config.confirmacaoMs;
    if (permanencia < espera) {
        if (s.estadoMovimento === ESTADOS.INICIO && !s.motivoPosturaIncorreta) s.mensagemStatus = `Mantenha a posição por ${(Math.max(0, espera - permanencia) / 1000).toFixed(1)} s.`;
        return s;
    }
    s.alvoDesdeMs = null;
    if (s.estadoMovimento === ESTADOS.AGUARDANDO) {
        return { ...s, estadoMovimento: ESTADOS.INICIO, referenciaCompensacoes: referencia(imagem.pontos, config, s),
            mensagemStatus: s.motivoErro || 'Posição inicial confirmada. Inicie o movimento.',
            tipoMensagem: s.motivoErro ? 'aviso' : 'normal' };
    }
    if (s.estadoMovimento === ESTADOS.INICIO) {
        s.medicao = { ...s.medicao, finalMs: agoraMs, permanenciaFinalMs: permanencia };
        return { ...s, estadoMovimento: ESTADOS.FINAL,
            mensagemStatus: s.motivoPosturaIncorreta || 'Posição final confirmada. Volte ao início.' };
    }
    const tempo = calcularTempoRepeticao(s.inicioRepeticaoMs, agoraMs);
    const validacao = validarTempoRepeticao(tempo, config.tempoMinimo, config.tempoMaximo);
    if (!validacao.valido) return rejeitar(s, config, agoraMs,
        validacao.motivo === 'MUITO_RAPIDO' ? 'Movimento muito rápido.' : 'Movimento muito lento.',
        validacao.motivo === 'MUITO_RAPIDO' ? 'Movimento muito rápido. Tente novamente.' : 'Movimento muito lento. Tente novamente.');
    const amplitude = (s.medicao?.maximo ?? 0) - (s.medicao?.minimo ?? 0);
    if (amplitude < config.amplitudeMinima) return rejeitar(s, config, agoraMs, 'Amplitude abaixo do mínimo configurado.');
    const velocidade = tempo ? amplitude * 2 / tempo : 0;
    if (config.velocidadeMaxima != null && velocidade > config.velocidadeMaxima) return rejeitar(s, config, agoraMs, 'Controle a velocidade do movimento.');
    if (config.velocidadeMinima != null && velocidade < config.velocidadeMinima) return rejeitar(s, config, agoraMs, 'Movimento abaixo da velocidade orientada.');
    if (s.motivoPosturaIncorreta) return rejeitar(s, config, agoraMs, s.motivoPosturaIncorreta, `${s.motivoPosturaIncorreta} Repita o movimento.`);
    if (config.lado === 'bilateral') {
        const oposto = numero % 2 ? numero + 1 : numero - 1;
        const p = obterPontosAngulo(oposto);
        if (!pontosVisiveis(pontosBrutos, p.pontoA, p.pontoB, p.pontoC, config.visibilidadeMinima))
            return { ...reiniciarCiclo(s), mensagemStatus: 'Mostre os dois lados para avaliar o movimento bilateral.', tipoMensagem: 'aviso' };
    }
    const detalhes = registrarDetalhe(s, config, agoraMs, true, null);
    s = registrarRepeticaoValida({ ...s, estadoMovimento: ESTADOS.INICIO }, config.repeticoesPorSerie, config.totalSeries);
    return { ...s, ...marcosVazios, ...detalhes, medicao: null, inicioRepeticaoMs: null,
        tempoRepeticao: tempo, repeticaoContada: true, saiuDaPosicaoInicial: false,
        motivoPosturaIncorreta: null, tipoMensagem: 'normal',
        referenciaCompensacoes: s.exercicioConcluido ? null : referencia(imagem.pontos, config, s),
        mensagemStatus: s.exercicioConcluido ? 'Exercício concluído!' : s.serieConcluida
            ? `Série ${estadoAtual.serieAtual} concluída!` : `Repetição ${s.repeticoesRealizadas} concluída!` };
}
