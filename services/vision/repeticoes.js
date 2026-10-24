export const ESTADOS = { AGUARDANDO: 'AGUARDANDO', INICIO: 'INICIO', FINAL: 'FINAL', CONCLUIDO: 'CONCLUIDO' };
// Legacy exports retained for older consumers; the live engine uses timestamps.
export const FRAMES_CONFIRMAR_PADRAO = 6;

export function validarRepeticao(angulo, inicial, final, tolerancia, estado) {
    if (!Number.isFinite(angulo)) return { estado, repeticaoCompleta: false };
    if (estado === ESTADOS.AGUARDANDO && Math.abs(angulo - inicial) <= tolerancia) return { estado: ESTADOS.INICIO, repeticaoCompleta: false };
    if (estado === ESTADOS.INICIO && Math.abs(angulo - final) <= tolerancia) return { estado: ESTADOS.FINAL, repeticaoCompleta: false };
    if (estado === ESTADOS.FINAL && Math.abs(angulo - inicial) <= tolerancia) return { estado: ESTADOS.INICIO, repeticaoCompleta: true };
    return { estado, repeticaoCompleta: false };
}

export function criarEstadoExercicio() {
    return { estadoMovimento: ESTADOS.AGUARDANDO, serieAtual: 1, repeticoesRealizadas: 0,
        repeticoesCorretasTotal: 0, repeticoesIncorretasTotal: 0, exercicioConcluido: false,
        framesConfirmacao: 0, inicioRepeticaoMs: null, tempoRepeticao: 0, mensagemStatus: '', tipoMensagem: 'normal',
        saiuDaPosicaoInicial: false, framesForaInicial: 0, framesRetornoIncompleto: 0,
        referenciaPostura: null, framesPosturaIncorreta: 0, motivoPosturaIncorreta: null,
        motivoErro: null, posicaoDetectada: null, posicaoCandidata: null, framesPosicao: 0,
        ultimaPosicaoValidaMs: null };
}

export function obterAnguloAlvo(estado, inicial, final) { return estado === ESTADOS.INICIO ? final : inicial; }
export function atualizarFramesConfirmacao(frames, angulo, alvo, tolerancia) { return Math.abs(angulo - alvo) <= tolerancia ? frames + 1 : 0; }
export function deveIniciarCronometro(estado, inicio, angulo, inicial, tolerancia) { return estado === ESTADOS.INICIO && inicio === null && Math.abs(angulo - inicial) > tolerancia; }
export function calcularTempoRepeticao(inicio, agoraMs = Date.now()) { return inicio === null ? 0 : Math.max(0, (agoraMs - inicio) / 1000); }
export function validarTempoRepeticao(tempo, minimo, maximo) {
    if (minimo != null && tempo < minimo) return { valido: false, motivo: 'MUITO_RAPIDO' };
    if (maximo != null && tempo > maximo) return { valido: false, motivo: 'MUITO_LENTO' };
    return { valido: true, motivo: 'VALIDO' };
}
export function tempoMaximoExcedido(tempo, maximo) { return maximo != null && tempo > maximo; }

export function registrarRepeticaoValida(estado, repeticoesPorSerie, totalSeries) {
    const proximo = { ...estado, repeticoesRealizadas: estado.repeticoesRealizadas + 1,
        repeticoesCorretasTotal: estado.repeticoesCorretasTotal + 1 };
    if (proximo.repeticoesRealizadas < repeticoesPorSerie) return { ...proximo, serieConcluida: false };
    if (proximo.serieAtual < totalSeries) return { ...proximo, serieAtual: proximo.serieAtual + 1,
        repeticoesRealizadas: 0, estadoMovimento: ESTADOS.AGUARDANDO, framesConfirmacao: 0,
        serieConcluida: true, exercicioConcluido: false };
    return { ...proximo, estadoMovimento: ESTADOS.CONCLUIDO, serieConcluida: true, exercicioConcluido: true };
}

export function resetarMovimento(estado) {
    return { ...estado, estadoMovimento: ESTADOS.AGUARDANDO, framesConfirmacao: 0,
        inicioRepeticaoMs: null, tempoRepeticao: 0, saiuDaPosicaoInicial: false,
        framesForaInicial: 0, framesRetornoIncompleto: 0, referenciaPostura: null,
        framesPosturaIncorreta: 0, motivoPosturaIncorreta: null, medicao: null,
        alvoDesdeMs: null, foraDesdeMs: null, retornoDesdeMs: null, posturaDesdeMs: null,
        posturaCandidata: null, opostoDesdeMs: null, referenciaCompensacoes: null,
        classificacao: null, classificacaoEma: null, ultimaClassificacaoMs: null,
        preparacao: { ...estado.preparacao, pronto: false, desdeMs: null, progresso: 0 } };
}
