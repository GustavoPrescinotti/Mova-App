export const ESTADOS = {
    AGUARDANDO: 'AGUARDANDO',
    INICIO: 'INICIO',
    FINAL: 'FINAL',
    CONCLUIDO: 'CONCLUIDO',
};

export const FRAMES_CONFIRMAR_PADRAO = 6;

export function validarRepeticao(anguloAtual, anguloInicial, anguloFinal, tolerancia, estado) {
    if (anguloAtual === null || anguloAtual === undefined) {
        return { estado, repeticaoCompleta: false };
    }

    const dentroDaFaixa = (angulo, alvo) => (
        angulo >= alvo - tolerancia && angulo <= alvo + tolerancia
    );

    if (estado === ESTADOS.AGUARDANDO && dentroDaFaixa(anguloAtual, anguloInicial)) {
        return { estado: ESTADOS.INICIO, repeticaoCompleta: false };
    }
    if (estado === ESTADOS.INICIO && dentroDaFaixa(anguloAtual, anguloFinal)) {
        return { estado: ESTADOS.FINAL, repeticaoCompleta: false };
    }
    if (estado === ESTADOS.FINAL && dentroDaFaixa(anguloAtual, anguloInicial)) {
        return { estado: ESTADOS.INICIO, repeticaoCompleta: true };
    }

    return { estado, repeticaoCompleta: false };
}

export function criarEstadoExercicio() {
    return {
        estadoMovimento: ESTADOS.AGUARDANDO,
        serieAtual: 1,
        repeticoesRealizadas: 0,
        repeticoesCorretasTotal: 0,
        repeticoesIncorretasTotal: 0,
        exercicioConcluido: false,
        framesConfirmacao: 0,
        inicioRepeticaoMs: null,
        tempoRepeticao: 0,
        mensagemStatus: '',
        tipoMensagem: 'normal',
        saiuDaPosicaoInicial: false,
        framesForaInicial: 0,
        framesRetornoIncompleto: 0,
        referenciaPostura: null,
        framesPosturaIncorreta: 0,
        motivoPosturaIncorreta: null,
        motivoErro: null,
        posicaoDetectada: null,
        posicaoCandidata: null,
        framesPosicao: 0,
        ultimaPosicaoValidaMs: null,
    };
}

export function obterAnguloAlvo(estadoMovimento, anguloInicial, anguloFinal) {
    return estadoMovimento === ESTADOS.INICIO ? anguloFinal : anguloInicial;
}

export function atualizarFramesConfirmacao(framesAtuais, anguloAtual, anguloAlvo, tolerancia) {
    const estaNoAlvo = anguloAtual >= anguloAlvo - tolerancia
        && anguloAtual <= anguloAlvo + tolerancia;
    return estaNoAlvo ? framesAtuais + 1 : 0;
}

export function deveIniciarCronometro(
    estadoMovimento,
    inicioRepeticaoMs,
    anguloAtual,
    anguloInicial,
    tolerancia,
) {
    if (estadoMovimento !== ESTADOS.INICIO || inicioRepeticaoMs !== null) return false;
    return anguloAtual < anguloInicial - tolerancia || anguloAtual > anguloInicial + tolerancia;
}

export function calcularTempoRepeticao(inicioRepeticaoMs, agoraMs = Date.now()) {
    return inicioRepeticaoMs === null ? 0 : (agoraMs - inicioRepeticaoMs) / 1000;
}

export function validarTempoRepeticao(tempoRepeticao, tempoMinimo, tempoMaximo) {
    if (tempoMinimo != null && tempoRepeticao < tempoMinimo) {
        return { valido: false, motivo: 'MUITO_RAPIDO' };
    }
    if (tempoMaximo != null && tempoRepeticao > tempoMaximo) {
        return { valido: false, motivo: 'MUITO_LENTO' };
    }
    return { valido: true, motivo: 'VALIDO' };
}

export function tempoMaximoExcedido(tempoRepeticao, tempoMaximo) {
    return tempoMaximo != null && tempoRepeticao > tempoMaximo;
}

export function registrarRepeticaoValida(estadoAtual, repeticoesPorSerie, totalSeries) {
    const novoEstado = {
        ...estadoAtual,
        repeticoesRealizadas: estadoAtual.repeticoesRealizadas + 1,
        repeticoesCorretasTotal: estadoAtual.repeticoesCorretasTotal + 1,
    };

    if (novoEstado.repeticoesRealizadas < repeticoesPorSerie) {
        return { ...novoEstado, serieConcluida: false };
    }
    if (novoEstado.serieAtual < totalSeries) {
        return {
            ...novoEstado,
            serieAtual: novoEstado.serieAtual + 1,
            repeticoesRealizadas: 0,
            estadoMovimento: ESTADOS.AGUARDANDO,
            framesConfirmacao: 0,
            serieConcluida: true,
            exercicioConcluido: false,
        };
    }

    return {
        ...novoEstado,
        estadoMovimento: ESTADOS.CONCLUIDO,
        serieConcluida: true,
        exercicioConcluido: true,
    };
}

export function resetarMovimento(estadoAtual) {
    return {
        ...estadoAtual,
        estadoMovimento: ESTADOS.AGUARDANDO,
        framesConfirmacao: 0,
        inicioRepeticaoMs: null,
        tempoRepeticao: 0,
        saiuDaPosicaoInicial: false,
        framesForaInicial: 0,
        framesRetornoIncompleto: 0,
        referenciaPostura: null,
        framesPosturaIncorreta: 0,
        motivoPosturaIncorreta: null,
    };
}
