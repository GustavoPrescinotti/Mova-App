import { confiancaPonto, pontosVisiveis } from './angulos.js';

export function avaliarEnquadramento(pontos, config, quadro = {}, anterior = {}, agoraMs = 0) {
    const indices = config.enquadramento === 'corpo_inteiro'
        ? [11, 12, 23, 24, 25, 26, 27, 28, 31, 32]
        : [config.pontoA, config.pontoB, config.pontoC];
    const visiveis = indices.every(i => pontosVisiveis(pontos, i, i, i, config.visibilidadeMinima));
    let mensagem = 'Mantenha a posição para ajustar a câmera.';
    let problema = null;
    const selecionados = indices.map(i => pontos?.[i]).filter(Boolean);
    const margem = selecionados.some(p => p.x < 0.035 || p.x > 0.965 || p.y < 0.035 || p.y > 0.965);
    const escalaX = quadro.imageWidth && quadro.imageHeight ? quadro.imageWidth / quadro.imageHeight : 1;
    const tamanho = selecionados.length ? Math.max(
        (Math.max(...selecionados.map(p => p.x)) - Math.min(...selecionados.map(p => p.x))) * escalaX,
        Math.max(...selecionados.map(p => p.y)) - Math.min(...selecionados.map(p => p.y)),
    ) : 0;
    if (!visiveis) problema = config.enquadramento === 'corpo_inteiro' ? 'Mostre o corpo e os dois pés por inteiro.' : 'Mostre toda a articulação indicada na tela.';
    else if (Number.isFinite(quadro.brightness) && quadro.brightness < 0.12) problema = 'Aumente a iluminação do ambiente.';
    else if (margem) problema = 'Afaste um pouco o celular: há pontos perto da borda.';
    else if (tamanho < 0.12) problema = 'Aproxime o celular para enxergar melhor o movimento.';
    if (!problema && ['frontal', 'lateral'].includes(config.plano)
        && [11, 12, 23, 24].every(i => pontosVisiveis(pontos, i, i, i, config.visibilidadeMinima))) {
        const ombros = Math.hypot((pontos[11].x - pontos[12].x) * escalaX, pontos[11].y - pontos[12].y);
        const tronco = (Math.hypot((pontos[11].x - pontos[23].x) * escalaX, pontos[11].y - pontos[23].y)
            + Math.hypot((pontos[12].x - pontos[24].x) * escalaX, pontos[12].y - pontos[24].y)) / 2;
        if (tronco > 0.08 && config.plano === 'lateral' && ombros / tronco > 0.8)
            problema = 'Fique de lado para a câmera, conforme a orientação do exercício.';
        if (tronco > 0.08 && config.plano === 'frontal' && ombros / tronco < 0.18)
            problema = 'Fique de frente para a câmera e mostre os dois ombros.';
    }
    const centro = selecionados.length ? {
        x: selecionados.reduce((s, p) => s + p.x, 0) / selecionados.length,
        y: selecionados.reduce((s, p) => s + p.y, 0) / selecionados.length,
    } : null;
    const dt = anterior.timestampMs == null ? 0 : agoraMs - anterior.timestampMs;
    if (!problema && anterior.centro && centro && dt > 0 && dt < 400
        && Math.hypot(centro.x - anterior.centro.x, centro.y - anterior.centro.y) > 0.08) {
        problema = 'Apoie o celular e mantenha a posição por um instante.';
    }
    const desdeMs = problema || dt > 500 || dt < 0 ? null : (anterior.desdeMs ?? agoraMs);
    const progresso = desdeMs == null ? 0 : Math.min(1, (agoraMs - desdeMs) / 1000);
    const pronto = !problema && progresso >= 1;
    if (problema) mensagem = problema;
    else if (pronto) mensagem = 'Enquadramento pronto. Vamos ajustar o movimento.';
    return { pronto, mensagem, progresso, desdeMs, centro, timestampMs: agoraMs,
        confianca: visiveis ? Math.min(...indices.map(i => confiancaPonto(pontos[i]))) : 0,
        iluminacaoMedida: Number.isFinite(quadro.brightness) };
}
