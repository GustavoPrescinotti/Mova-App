import { calcularAngulo, pontosVisiveis, suavizarAngulo } from './angulos.js';
import { avaliarPostura, criarReferenciaPostura } from './postura.js';
import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
import {
    ESTADOS,
    FRAMES_CONFIRMAR_PADRAO,
    atualizarFramesConfirmacao,
    calcularTempoRepeticao,
    criarEstadoExercicio,
    deveIniciarCronometro,
    obterAnguloAlvo,
    registrarRepeticaoValida,
    resetarMovimento,
    tempoMaximoExcedido,
    validarRepeticao,
    validarTempoRepeticao,
} from './repeticoes.js';

const TEMPO_SEM_POSE_MS = 1000;

function rejeitarTentativa(estado, anguloAtual, historicoAngulos, mensagemStatus, motivoErro) {
    return {
        ...resetarMovimento(estado),
        anguloAtual,
        historicoAngulos,
        mensagemStatus,
        tipoMensagem: 'aviso',
        repeticoesIncorretasTotal: estado.repeticoesIncorretasTotal + 1,
        tentativaIncorreta: true,
        motivoErro,
    };
}

export function criarSessaoExercicio() {
    return {
        ...criarEstadoExercicio(),
        anguloAtual: null,
        historicoAngulos: [],
        ultimoQuadroValidoMs: null,
        serieConcluida: false,
        repeticaoContada: false,
        tentativaIncorreta: false,
        motivoErro: null,
    };
}

export function processarQuadro(estadoAtual, landmarks, config, agoraMs = Date.now()) {
    if (estadoAtual.exercicioConcluido) {
        return {
            ...estadoAtual,
            serieConcluida: false,
            repeticaoContada: false,
            tentativaIncorreta: false,
        };
    }

    let proximo = {
        ...estadoAtual,
        serieConcluida: false,
        repeticaoContada: false,
        tentativaIncorreta: false,
        motivoErro: null,
    };

    const posicaoLida = detectarPosicaoCorporal(landmarks);
    if (posicaoLida) {
        proximo.framesPosicao = posicaoLida === proximo.posicaoCandidata
            ? proximo.framesPosicao + 1
            : 1;
        proximo.posicaoCandidata = posicaoLida;
        proximo.ultimaPosicaoValidaMs = agoraMs;
        if (proximo.framesPosicao >= 4) proximo.posicaoDetectada = posicaoLida;
    } else {
        proximo.posicaoCandidata = null;
        proximo.framesPosicao = 0;
        if (proximo.ultimaPosicaoValidaMs !== null
            && agoraMs - proximo.ultimaPosicaoValidaMs >= TEMPO_SEM_POSE_MS) {
            proximo.posicaoDetectada = null;
        }
    }

    if (!pontosVisiveis(landmarks, config.pontoA, config.pontoB, config.pontoC)) {
        const posePerdida = estadoAtual.ultimoQuadroValidoMs !== null
            && agoraMs - estadoAtual.ultimoQuadroValidoMs >= TEMPO_SEM_POSE_MS;
        if (posePerdida) {
            proximo = resetarMovimento(proximo);
            proximo.historicoAngulos = [];
        } else {
            proximo.framesConfirmacao = 0;
        }
        return {
            ...proximo,
            anguloAtual: null,
            mensagemStatus: landmarks?.length
                ? 'Articulação fora da câmera'
                : 'Pessoa não detectada',
            tipoMensagem: 'aviso',
        };
    }

    const anguloBruto = calcularAngulo(landmarks, config.pontoA, config.pontoB, config.pontoC);
    if (!Number.isFinite(anguloBruto)) return proximo;

    const historicoAngulos = [...estadoAtual.historicoAngulos];
    const anguloAtual = suavizarAngulo(anguloBruto, historicoAngulos);
    proximo = {
        ...proximo,
        anguloAtual,
        historicoAngulos,
        ultimoQuadroValidoMs: agoraMs,
    };

    if (proximo.estadoMovimento === ESTADOS.INICIO) {
        const alertaPostura = avaliarPostura(landmarks, proximo.referenciaPostura);
        proximo.framesPosturaIncorreta = alertaPostura
            ? proximo.framesPosturaIncorreta + 1
            : 0;
        if (alertaPostura && proximo.framesPosturaIncorreta >= 3) {
            proximo.motivoPosturaIncorreta = alertaPostura;
            proximo.mensagemStatus = alertaPostura;
            proximo.tipoMensagem = 'aviso';
        }

        const distanciaInicial = Math.abs(anguloAtual - config.anguloInicial);
        if (!proximo.saiuDaPosicaoInicial) {
            proximo.framesForaInicial = distanciaInicial > config.tolerancia + 5
                ? proximo.framesForaInicial + 1
                : 0;
            if (proximo.framesForaInicial >= 3) proximo.saiuDaPosicaoInicial = true;
        } else {
            proximo.framesRetornoIncompleto = distanciaInicial <= config.tolerancia
                ? proximo.framesRetornoIncompleto + 1
                : 0;
            if (proximo.framesRetornoIncompleto >= FRAMES_CONFIRMAR_PADRAO) {
                const motivoErro = 'Movimento incompleto: alcance a posição final antes de voltar.';
                return rejeitarTentativa(proximo, anguloAtual, historicoAngulos, motivoErro, motivoErro);
            }
        }

        const sentido = Math.sign(config.anguloFinal - config.anguloInicial);
        if (sentido * (anguloAtual - config.anguloInicial) < -(config.tolerancia + 15)) {
            const motivoErro = 'Movimento no sentido oposto. Recomece na posição inicial.';
            return rejeitarTentativa(proximo, anguloAtual, historicoAngulos, motivoErro, motivoErro);
        }
    }

    if (
        proximo.mensagemStatus === 'Articulação fora da câmera'
        || proximo.mensagemStatus === 'Pessoa não detectada'
    ) {
        proximo.mensagemStatus = '';
        proximo.tipoMensagem = 'normal';
    }

    if (deveIniciarCronometro(
        proximo.estadoMovimento,
        proximo.inicioRepeticaoMs,
        anguloAtual,
        config.anguloInicial,
        config.tolerancia,
    )) {
        proximo.inicioRepeticaoMs = agoraMs;
    }

    if (proximo.inicioRepeticaoMs !== null) {
        proximo.tempoRepeticao = calcularTempoRepeticao(proximo.inicioRepeticaoMs, agoraMs);
        if (tempoMaximoExcedido(proximo.tempoRepeticao, config.tempoMaximo)) {
            return rejeitarTentativa(
                proximo, anguloAtual, historicoAngulos,
                'Movimento muito lento. Recomece na posição inicial.',
                'Movimento muito lento.',
            );
        }
    }

    const anguloAlvo = obterAnguloAlvo(
        proximo.estadoMovimento,
        config.anguloInicial,
        config.anguloFinal,
    );
    proximo.framesConfirmacao = atualizarFramesConfirmacao(
        proximo.framesConfirmacao,
        anguloAtual,
        anguloAlvo,
        config.tolerancia,
    );
    if (proximo.framesConfirmacao < FRAMES_CONFIRMAR_PADRAO) {
        if (proximo.estadoMovimento === ESTADOS.INICIO
            && proximo.saiuDaPosicaoInicial
            && !proximo.motivoPosturaIncorreta) {
            proximo.mensagemStatus = `Continue até o alvo de ${Math.round(config.anguloFinal)}°.`;
            proximo.tipoMensagem = 'normal';
        }
        return proximo;
    }

    const { estado, repeticaoCompleta } = validarRepeticao(
        anguloAtual,
        config.anguloInicial,
        config.anguloFinal,
        config.tolerancia,
        proximo.estadoMovimento,
    );
    if (estado === proximo.estadoMovimento) return proximo;

    proximo.estadoMovimento = estado;
    proximo.framesConfirmacao = 0;
    proximo.tipoMensagem = 'normal';

    if (!repeticaoCompleta) {
        if (estado === ESTADOS.INICIO) {
            proximo.referenciaPostura = criarReferenciaPostura(
                landmarks,
                config.numeroArticulacao,
                config.posicaoEsperada === POSICOES.AUTO
                    ? proximo.posicaoDetectada
                    : config.posicaoEsperada,
            );
        }
        proximo.mensagemStatus = estado === ESTADOS.INICIO
            ? 'Posição inicial confirmada. Inicie o movimento.'
            : 'Posição final confirmada. Volte ao início.';
        return proximo;
    }

    const tempoRepeticao = calcularTempoRepeticao(proximo.inicioRepeticaoMs, agoraMs);
    const validacao = validarTempoRepeticao(
        tempoRepeticao,
        config.tempoMinimo,
        config.tempoMaximo,
    );
    if (!validacao.valido) {
        return rejeitarTentativa(
            proximo, anguloAtual, historicoAngulos,
            validacao.motivo === 'MUITO_RAPIDO'
                ? 'Movimento muito rápido. Tente novamente.'
                : 'Movimento muito lento. Tente novamente.',
            validacao.motivo === 'MUITO_RAPIDO'
                ? 'Movimento muito rápido.'
                : 'Movimento muito lento.',
        );
    }

    if (proximo.motivoPosturaIncorreta) {
        const motivoErro = proximo.motivoPosturaIncorreta;
        return rejeitarTentativa(
            proximo, anguloAtual, historicoAngulos,
            `${motivoErro} Repita o movimento.`, motivoErro,
        );
    }

    proximo = registrarRepeticaoValida(
        proximo,
        config.repeticoesPorSerie,
        config.totalSeries,
    );

    return {
        ...proximo,
        inicioRepeticaoMs: null,
        tempoRepeticao,
        repeticaoContada: true,
        saiuDaPosicaoInicial: false,
        framesForaInicial: 0,
        framesRetornoIncompleto: 0,
        referenciaPostura: proximo.exercicioConcluido
            ? null
            : criarReferenciaPostura(
                landmarks,
                config.numeroArticulacao,
                config.posicaoEsperada === POSICOES.AUTO
                    ? proximo.posicaoDetectada
                    : config.posicaoEsperada,
            ),
        framesPosturaIncorreta: 0,
        motivoPosturaIncorreta: null,
        mensagemStatus: proximo.exercicioConcluido
            ? 'Exercício concluído!'
            : proximo.serieConcluida
                ? `Série ${estadoAtual.serieAtual} concluída!`
                : `Repetição ${proximo.repeticoesRealizadas} concluída!`,
    };
}
