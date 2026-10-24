const limitar = n => Math.max(0, Math.min(100, n));
const media = valores => valores.length ? valores.reduce((s, n) => s + n, 0) / valores.length : 0;

export function detalharRepeticao(estado, config, agoraMs, valido, motivo = null) {
    const m = estado.medicao || {};
    const amplitude = Math.max(0, (m.maximo ?? 0) - (m.minimo ?? 0));
    const alvo = Math.abs(config.anguloFinal - config.anguloInicial);
    const duracao = estado.inicioRepeticaoMs == null ? 0 : (agoraMs - estado.inicioRepeticaoMs) / 1000;
    const ida = m.finalMs != null && estado.inicioRepeticaoMs != null ? Math.max(0, (m.finalMs - estado.inicioRepeticaoMs) / 1000) : null;
    const volta = m.finalMs == null ? null : Math.max(0, (agoraMs - m.finalMs) / 1000);
    const temTempo = config.tempoMinimo != null || config.tempoMaximo != null;
    const coberturaPostura = m.observadoMs ? (m.posturaObservadaMs || 0) / m.observadoMs : 0;
    const tempoValido = (config.tempoMinimo == null || duracao >= config.tempoMinimo) && (config.tempoMaximo == null || duracao <= config.tempoMaximo);
    const criterios = {
        amplitude: { pontos: limitar(alvo ? amplitude / alvo * 100 : 0), peso: 40 },
        postura: { pontos: coberturaPostura >= 0.7 ? limitar(100 * (1 - (m.posturaIncorretaMs || 0) / Math.max(1, m.posturaObservadaMs))) : null,
            peso: 25, cobertura: coberturaPostura },
        ritmo: { pontos: temTempo ? (tempoValido ? 100 : 0) : null, peso: 15 },
        estabilidade: { pontos: m.observadoMs ? limitar(100 * (1 - (m.jitterTotal || 0) / Math.max(1, m.amostras || 1) / 15)) : null, peso: 10 },
        permanencia: { pontos: m.finalMs != null ? limitar((m.permanenciaFinalMs || 0) / Math.max(1, config.permanenciaMs) * 100) : 0, peso: 10 },
    };
    const avaliados = Object.values(criterios).filter(c => c.pontos !== null);
    const peso = avaliados.reduce((s, c) => s + c.peso, 0);
    const nota = peso ? Math.round(avaliados.reduce((s, c) => s + c.pontos * c.peso, 0) / peso) : null;
    return { indice: (estado.repeticoesDetalhadas?.length || 0) + 1, serie: estado.serieAtual,
        valida: valido, motivo, nota, amplitude: Math.round(amplitude * 10) / 10,
        tempoIda: ida, tempoVolta: volta, duracao, permanencia: (m.permanenciaFinalMs || 0) / 1000,
        velocidadeMedia: duracao ? amplitude * 2 / duracao : 0,
        confianca: m.amostras ? (m.confiancaTotal || 0) / m.amostras : 0,
        modoAngulo: estado.modoAngulo, lado: estado.numeroArticulacaoAtiva % 2 ? 'esquerdo' : 'direito',
        criterios,
        observacao: 'Indicador de movimento por câmera; critérios sem dados não são pontuados.' };
}

export function resumirQualidade(repeticoes) {
    const completas = repeticoes.filter(r => r.valida);
    const notas = repeticoes.filter(r => Number.isFinite(r.nota));
    const primeiras = completas.slice(0, 3);
    const ultimas = completas.slice(-3);
    const base = media(primeiras.map(r => r.amplitude));
    const fadiga = completas.length >= 6 && base > 0 && media(ultimas.map(r => r.amplitude)) < base * 0.85;
    const duracoes = completas.map(r => r.duracao);
    const duracaoMedia = media(duracoes);
    return { notaMedia: notas.length ? Math.round(media(notas.map(r => r.nota))) : null,
        amplitudeMedia: completas.length ? media(completas.map(r => r.amplitude)) : null,
        ritmoVariacao: duracaoMedia ? Math.sqrt(media(duracoes.map(d => (d - duracaoMedia) ** 2))) / duracaoMedia : null,
        fadiga, mensagem: fadiga ? 'A amplitude diminuiu nas últimas repetições. Considere uma pausa conforme sua orientação.' : '' };
}
