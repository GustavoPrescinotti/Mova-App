// Declara ou atualiza os dados usados por este trecho: const limitar = n => Math.max(0, Math.min(100, n));
const limitar = n => Math.max(0, Math.min(100, n));
// Declara ou atualiza os dados usados por este trecho: const media = valores => valores.length ? valores.reduce((s, n) => s + n, 0) / valores.length : 0;
const media = valores => valores.length ? valores.reduce((s, n) => s + n, 0) / valores.length : 0;

// Exporta a declaração ou valor indicado para uso em outros módulos: export function detalharRepeticao(estado, config, agoraMs, valido, motivo = null) {
export function detalharRepeticao(estado, config, agoraMs, valido, motivo = null) {
    // Declara ou atualiza os dados usados por este trecho: const m = estado.medicao || {};
    const m = estado.medicao || {};
    // Declara ou atualiza os dados usados por este trecho: const amplitude = Math.max(0, (m.maximo ?? 0) - (m.minimo ?? 0));
    const amplitude = Math.max(0, (m.maximo ?? 0) - (m.minimo ?? 0));
    // Declara ou atualiza os dados usados por este trecho: const alvo = Math.abs(config.anguloFinal - config.anguloInicial);
    const alvo = Math.abs(config.anguloFinal - config.anguloInicial);
    // Declara ou atualiza os dados usados por este trecho: const duracao = estado.inicioRepeticaoMs == null ? 0 : (agoraMs - estado.inicioRepeticaoMs) / 1000;
    const duracao = estado.inicioRepeticaoMs == null ? 0 : (agoraMs - estado.inicioRepeticaoMs) / 1000;
    // Declara ou atualiza os dados usados por este trecho: const ida = m.finalMs != null && estado.inicioRepeticaoMs != null ? Math.max(0, (m.finalMs - estado.inici
    const ida = m.finalMs != null && estado.inicioRepeticaoMs != null ? Math.max(0, (m.finalMs - estado.inicioRepeticaoMs) / 1000) : null;
    // Declara ou atualiza os dados usados por este trecho: const volta = m.finalMs == null ? null : Math.max(0, (agoraMs - m.finalMs) / 1000);
    const volta = m.finalMs == null ? null : Math.max(0, (agoraMs - m.finalMs) / 1000);
    // Declara ou atualiza os dados usados por este trecho: const temTempo = config.tempoMinimo != null || config.tempoMaximo != null;
    const temTempo = config.tempoMinimo != null || config.tempoMaximo != null;
    // Declara ou atualiza os dados usados por este trecho: const coberturaPostura = m.observadoMs ? (m.posturaObservadaMs || 0) / m.observadoMs : 0;
    const coberturaPostura = m.observadoMs ? (m.posturaObservadaMs || 0) / m.observadoMs : 0;
    // Declara ou atualiza os dados usados por este trecho: const tempoValido = (config.tempoMinimo == null || duracao >= config.tempoMinimo) && (config.tempoMaximo
    const tempoValido = (config.tempoMinimo == null || duracao >= config.tempoMinimo) && (config.tempoMaximo == null || duracao <= config.tempoMaximo);
    // Declara ou atualiza os dados usados por este trecho: const criterios = {
    const criterios = {
        // Continua a instrução iniciada nas linhas anteriores: amplitude: { pontos: limitar(alvo ? amplitude / alvo * 100 : 0), peso: 40 },
        amplitude: { pontos: limitar(alvo ? amplitude / alvo * 100 : 0), peso: 40 },
        // Continua a instrução iniciada nas linhas anteriores: postura: { pontos: coberturaPostura >= 0.7 ? limitar(100 * (1 - (m.posturaIncorretaMs || 0) / Math.max(1, m.po
        postura: { pontos: coberturaPostura >= 0.7 ? limitar(100 * (1 - (m.posturaIncorretaMs || 0) / Math.max(1, m.posturaObservadaMs))) : null,
            // Continua a instrução iniciada nas linhas anteriores: peso: 25, cobertura: coberturaPostura },
            peso: 25, cobertura: coberturaPostura },
        // Continua a instrução iniciada nas linhas anteriores: ritmo: { pontos: temTempo ? (tempoValido ? 100 : 0) : null, peso: 15 },
        ritmo: { pontos: temTempo ? (tempoValido ? 100 : 0) : null, peso: 15 },
        // Continua a instrução iniciada nas linhas anteriores: estabilidade: { pontos: m.observadoMs ? limitar(100 * (1 - (m.jitterTotal || 0) / Math.max(1, m.amostras || 1)
        estabilidade: { pontos: m.observadoMs ? limitar(100 * (1 - (m.jitterTotal || 0) / Math.max(1, m.amostras || 1) / 15)) : null, peso: 10 },
        // Continua a instrução iniciada nas linhas anteriores: permanencia: { pontos: m.finalMs != null ? limitar((m.permanenciaFinalMs || 0) / Math.max(1, config.permanenci
        permanencia: { pontos: m.finalMs != null ? limitar((m.permanenciaFinalMs || 0) / Math.max(1, config.permanenciaMs) * 100) : 0, peso: 10 },
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Declara ou atualiza os dados usados por este trecho: const avaliados = Object.values(criterios).filter(c => c.pontos !== null);
    const avaliados = Object.values(criterios).filter(c => c.pontos !== null);
    // Declara ou atualiza os dados usados por este trecho: const peso = avaliados.reduce((s, c) => s + c.peso, 0);
    const peso = avaliados.reduce((s, c) => s + c.peso, 0);
    // Declara ou atualiza os dados usados por este trecho: const nota = peso ? Math.round(avaliados.reduce((s, c) => s + c.pontos * c.peso, 0) / peso) : null;
    const nota = peso ? Math.round(avaliados.reduce((s, c) => s + c.pontos * c.peso, 0) / peso) : null;
    // Devolve o resultado desta função: return { indice: (estado.repeticoesDetalhadas?.length || 0) + 1, serie: estado.serieAtual,
    return { indice: (estado.repeticoesDetalhadas?.length || 0) + 1, serie: estado.serieAtual,
        // Continua a instrução iniciada nas linhas anteriores: valida: valido, motivo, nota, amplitude: Math.round(amplitude * 10) / 10,
        valida: valido, motivo, nota, amplitude: Math.round(amplitude * 10) / 10,
        // Continua a instrução iniciada nas linhas anteriores: tempoIda: ida, tempoVolta: volta, duracao, permanencia: (m.permanenciaFinalMs || 0) / 1000,
        tempoIda: ida, tempoVolta: volta, duracao, permanencia: (m.permanenciaFinalMs || 0) / 1000,
        // Continua a instrução iniciada nas linhas anteriores: velocidadeMedia: duracao ? amplitude * 2 / duracao : 0,
        velocidadeMedia: duracao ? amplitude * 2 / duracao : 0,
        // Continua a instrução iniciada nas linhas anteriores: confianca: m.amostras ? (m.confiancaTotal || 0) / m.amostras : 0,
        confianca: m.amostras ? (m.confiancaTotal || 0) / m.amostras : 0,
        // Continua a instrução iniciada nas linhas anteriores: modoAngulo: estado.modoAngulo, lado: estado.numeroArticulacaoAtiva % 2 ? 'esquerdo' : 'direito',
        modoAngulo: estado.modoAngulo, lado: estado.numeroArticulacaoAtiva % 2 ? 'esquerdo' : 'direito',
        // Continua a instrução iniciada nas linhas anteriores: criterios,
        criterios,
        // Continua a instrução iniciada nas linhas anteriores: observacao: 'Indicador de movimento por câmera; critérios sem dados não são pontuados.' };
        observacao: 'Indicador de movimento por câmera; critérios sem dados não são pontuados.' };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function resumirQualidade(repeticoes) {
export function resumirQualidade(repeticoes) {
    // Declara ou atualiza os dados usados por este trecho: const completas = repeticoes.filter(r => r.valida);
    const completas = repeticoes.filter(r => r.valida);
    // Declara ou atualiza os dados usados por este trecho: const notas = repeticoes.filter(r => Number.isFinite(r.nota));
    const notas = repeticoes.filter(r => Number.isFinite(r.nota));
    // Declara ou atualiza os dados usados por este trecho: const primeiras = completas.slice(0, 3);
    const primeiras = completas.slice(0, 3);
    // Declara ou atualiza os dados usados por este trecho: const ultimas = completas.slice(-3);
    const ultimas = completas.slice(-3);
    // Declara ou atualiza os dados usados por este trecho: const base = media(primeiras.map(r => r.amplitude));
    const base = media(primeiras.map(r => r.amplitude));
    // Declara ou atualiza os dados usados por este trecho: const fadiga = completas.length >= 6 && base > 0 && media(ultimas.map(r => r.amplitude)) < base * 0.85;
    const fadiga = completas.length >= 6 && base > 0 && media(ultimas.map(r => r.amplitude)) < base * 0.85;
    // Declara ou atualiza os dados usados por este trecho: const duracoes = completas.map(r => r.duracao);
    const duracoes = completas.map(r => r.duracao);
    // Declara ou atualiza os dados usados por este trecho: const duracaoMedia = media(duracoes);
    const duracaoMedia = media(duracoes);
    // Devolve o resultado desta função: return { notaMedia: notas.length ? Math.round(media(notas.map(r => r.nota))) : null,
    return { notaMedia: notas.length ? Math.round(media(notas.map(r => r.nota))) : null,
        // Continua a instrução iniciada nas linhas anteriores: amplitudeMedia: completas.length ? media(completas.map(r => r.amplitude)) : null,
        amplitudeMedia: completas.length ? media(completas.map(r => r.amplitude)) : null,
        // Continua a instrução iniciada nas linhas anteriores: ritmoVariacao: duracaoMedia ? Math.sqrt(media(duracoes.map(d => (d - duracaoMedia) ** 2))) / duracaoMedia : nu
        ritmoVariacao: duracaoMedia ? Math.sqrt(media(duracoes.map(d => (d - duracaoMedia) ** 2))) / duracaoMedia : null,
        // Continua a instrução iniciada nas linhas anteriores: fadiga, mensagem: fadiga ? 'A amplitude diminuiu nas últimas repetições. Considere uma pausa conforme sua orie
        fadiga, mensagem: fadiga ? 'A amplitude diminuiu nas últimas repetições. Considere uma pausa conforme sua orientação.' : '' };
// Fecha a estrutura aberta nas linhas anteriores.
}
