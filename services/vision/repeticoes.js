// Exporta a declaração ou valor indicado para uso em outros módulos: export const ESTADOS = { AGUARDANDO: 'AGUARDANDO', INICIO: 'INICIO', FINAL: 'FINAL', CONCLUIDO:
export const ESTADOS = { AGUARDANDO: 'AGUARDANDO', INICIO: 'INICIO', FINAL: 'FINAL', CONCLUIDO: 'CONCLUIDO' };
// Legacy exports retained for older consumers; the live engine uses timestamps.
// Exporta a declaração ou valor indicado para uso em outros módulos: export const FRAMES_CONFIRMAR_PADRAO = 6;
export const FRAMES_CONFIRMAR_PADRAO = 6;

// Exporta a declaração ou valor indicado para uso em outros módulos: export function validarRepeticao(angulo, inicial, final, tolerancia, estado) {
export function validarRepeticao(angulo, inicial, final, tolerancia, estado) {
    // Controla este caminho condicional: if (!Number.isFinite(angulo)) return { estado, repeticaoCompleta: false };
    if (!Number.isFinite(angulo)) return { estado, repeticaoCompleta: false };
    // Controla este caminho condicional: if (estado === ESTADOS.AGUARDANDO && Math.abs(angulo - inicial) <= tolerancia) return { estado: ESTADOS.I
    if (estado === ESTADOS.AGUARDANDO && Math.abs(angulo - inicial) <= tolerancia) return { estado: ESTADOS.INICIO, repeticaoCompleta: false };
    // Controla este caminho condicional: if (estado === ESTADOS.INICIO && Math.abs(angulo - final) <= tolerancia) return { estado: ESTADOS.FINAL,
    if (estado === ESTADOS.INICIO && Math.abs(angulo - final) <= tolerancia) return { estado: ESTADOS.FINAL, repeticaoCompleta: false };
    // Controla este caminho condicional: if (estado === ESTADOS.FINAL && Math.abs(angulo - inicial) <= tolerancia) return { estado: ESTADOS.INICIO
    if (estado === ESTADOS.FINAL && Math.abs(angulo - inicial) <= tolerancia) return { estado: ESTADOS.INICIO, repeticaoCompleta: true };
    // Devolve o resultado desta função: return { estado, repeticaoCompleta: false };
    return { estado, repeticaoCompleta: false };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarEstadoExercicio() {
export function criarEstadoExercicio() {
    // Devolve o resultado desta função: return { estadoMovimento: ESTADOS.AGUARDANDO, serieAtual: 1, repeticoesRealizadas: 0,
    return { estadoMovimento: ESTADOS.AGUARDANDO, serieAtual: 1, repeticoesRealizadas: 0,
        // Continua a instrução iniciada nas linhas anteriores: repeticoesCorretasTotal: 0, repeticoesIncorretasTotal: 0, exercicioConcluido: false,
        repeticoesCorretasTotal: 0, repeticoesIncorretasTotal: 0, exercicioConcluido: false,
        // Continua a instrução iniciada nas linhas anteriores: framesConfirmacao: 0, inicioRepeticaoMs: null, tempoRepeticao: 0, mensagemStatus: '', tipoMensagem: 'normal',
        framesConfirmacao: 0, inicioRepeticaoMs: null, tempoRepeticao: 0, mensagemStatus: '', tipoMensagem: 'normal',
        // Continua a instrução iniciada nas linhas anteriores: saiuDaPosicaoInicial: false, framesForaInicial: 0, framesRetornoIncompleto: 0,
        saiuDaPosicaoInicial: false, framesForaInicial: 0, framesRetornoIncompleto: 0,
        // Continua a instrução iniciada nas linhas anteriores: referenciaPostura: null, framesPosturaIncorreta: 0, motivoPosturaIncorreta: null,
        referenciaPostura: null, framesPosturaIncorreta: 0, motivoPosturaIncorreta: null,
        // Continua a instrução iniciada nas linhas anteriores: motivoErro: null, posicaoDetectada: null, posicaoCandidata: null, framesPosicao: 0,
        motivoErro: null, posicaoDetectada: null, posicaoCandidata: null, framesPosicao: 0,
        // Continua a instrução iniciada nas linhas anteriores: ultimaPosicaoValidaMs: null };
        ultimaPosicaoValidaMs: null };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function obterAnguloAlvo(estado, inicial, final) { return estado === ESTADOS.INICIO ? fi
export function obterAnguloAlvo(estado, inicial, final) { return estado === ESTADOS.INICIO ? final : inicial; }
// Exporta a declaração ou valor indicado para uso em outros módulos: export function atualizarFramesConfirmacao(frames, angulo, alvo, tolerancia) { return Math.abs(
export function atualizarFramesConfirmacao(frames, angulo, alvo, tolerancia) { return Math.abs(angulo - alvo) <= tolerancia ? frames + 1 : 0; }
// Exporta a declaração ou valor indicado para uso em outros módulos: export function deveIniciarCronometro(estado, inicio, angulo, inicial, tolerancia) { return est
export function deveIniciarCronometro(estado, inicio, angulo, inicial, tolerancia) { return estado === ESTADOS.INICIO && inicio === null && Math.abs(angulo - inicial) > tolerancia; }
// Exporta a declaração ou valor indicado para uso em outros módulos: export function calcularTempoRepeticao(inicio, agoraMs = Date.now()) { return inicio === null ?
export function calcularTempoRepeticao(inicio, agoraMs = Date.now()) { return inicio === null ? 0 : Math.max(0, (agoraMs - inicio) / 1000); }
// Exporta a declaração ou valor indicado para uso em outros módulos: export function validarTempoRepeticao(tempo, minimo, maximo) {
export function validarTempoRepeticao(tempo, minimo, maximo) {
    // Controla este caminho condicional: if (minimo != null && tempo < minimo) return { valido: false, motivo: 'MUITO_RAPIDO' };
    if (minimo != null && tempo < minimo) return { valido: false, motivo: 'MUITO_RAPIDO' };
    // Controla este caminho condicional: if (maximo != null && tempo > maximo) return { valido: false, motivo: 'MUITO_LENTO' };
    if (maximo != null && tempo > maximo) return { valido: false, motivo: 'MUITO_LENTO' };
    // Devolve o resultado desta função: return { valido: true, motivo: 'VALIDO' };
    return { valido: true, motivo: 'VALIDO' };
// Fecha a estrutura aberta nas linhas anteriores.
}
// Exporta a declaração ou valor indicado para uso em outros módulos: export function tempoMaximoExcedido(tempo, maximo) { return maximo != null && tempo > maximo; }
export function tempoMaximoExcedido(tempo, maximo) { return maximo != null && tempo > maximo; }

// Exporta a declaração ou valor indicado para uso em outros módulos: export function registrarRepeticaoValida(estado, repeticoesPorSerie, totalSeries) {
export function registrarRepeticaoValida(estado, repeticoesPorSerie, totalSeries) {
    // Declara ou atualiza os dados usados por este trecho: const proximo = { ...estado, repeticoesRealizadas: estado.repeticoesRealizadas + 1,
    const proximo = { ...estado, repeticoesRealizadas: estado.repeticoesRealizadas + 1,
        // Continua a instrução iniciada nas linhas anteriores: repeticoesCorretasTotal: estado.repeticoesCorretasTotal + 1 };
        repeticoesCorretasTotal: estado.repeticoesCorretasTotal + 1 };
    // Controla este caminho condicional: if (proximo.repeticoesRealizadas < repeticoesPorSerie) return { ...proximo, serieConcluida: false };
    if (proximo.repeticoesRealizadas < repeticoesPorSerie) return { ...proximo, serieConcluida: false };
    // Controla este caminho condicional: if (proximo.serieAtual < totalSeries) return { ...proximo, serieAtual: proximo.serieAtual + 1,
    if (proximo.serieAtual < totalSeries) return { ...proximo, serieAtual: proximo.serieAtual + 1,
        // Continua a instrução iniciada nas linhas anteriores: repeticoesRealizadas: 0, estadoMovimento: ESTADOS.AGUARDANDO, framesConfirmacao: 0,
        repeticoesRealizadas: 0, estadoMovimento: ESTADOS.AGUARDANDO, framesConfirmacao: 0,
        // Continua a instrução iniciada nas linhas anteriores: serieConcluida: true, exercicioConcluido: false };
        serieConcluida: true, exercicioConcluido: false };
    // Devolve o resultado desta função: return { ...proximo, estadoMovimento: ESTADOS.CONCLUIDO, serieConcluida: true, exercicioConcluido: true }
    return { ...proximo, estadoMovimento: ESTADOS.CONCLUIDO, serieConcluida: true, exercicioConcluido: true };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function resetarMovimento(estado) {
export function resetarMovimento(estado) {
    // Devolve o resultado desta função: return { ...estado, estadoMovimento: ESTADOS.AGUARDANDO, framesConfirmacao: 0,
    return { ...estado, estadoMovimento: ESTADOS.AGUARDANDO, framesConfirmacao: 0,
        // Continua a instrução iniciada nas linhas anteriores: inicioRepeticaoMs: null, tempoRepeticao: 0, saiuDaPosicaoInicial: false,
        inicioRepeticaoMs: null, tempoRepeticao: 0, saiuDaPosicaoInicial: false,
        // Continua a instrução iniciada nas linhas anteriores: framesForaInicial: 0, framesRetornoIncompleto: 0, referenciaPostura: null,
        framesForaInicial: 0, framesRetornoIncompleto: 0, referenciaPostura: null,
        // Continua a instrução iniciada nas linhas anteriores: framesPosturaIncorreta: 0, motivoPosturaIncorreta: null, medicao: null,
        framesPosturaIncorreta: 0, motivoPosturaIncorreta: null, medicao: null,
        // Continua a instrução iniciada nas linhas anteriores: alvoDesdeMs: null, foraDesdeMs: null, retornoDesdeMs: null, posturaDesdeMs: null,
        alvoDesdeMs: null, foraDesdeMs: null, retornoDesdeMs: null, posturaDesdeMs: null,
        // Continua a instrução iniciada nas linhas anteriores: posturaCandidata: null, opostoDesdeMs: null, referenciaCompensacoes: null,
        posturaCandidata: null, opostoDesdeMs: null, referenciaCompensacoes: null,
        // Continua a instrução iniciada nas linhas anteriores: classificacao: null, classificacaoEma: null, ultimaClassificacaoMs: null,
        classificacao: null, classificacaoEma: null, ultimaClassificacaoMs: null,
        // Continua a instrução iniciada nas linhas anteriores: preparacao: { ...estado.preparacao, pronto: false, desdeMs: null, progresso: 0 } };
        preparacao: { ...estado.preparacao, pronto: false, desdeMs: null, progresso: 0 } };
// Fecha a estrutura aberta nas linhas anteriores.
}
