export const TAMANHO_HISTORICO_PADRAO = 5;
export const LIMITE_VISIBILIDADE_PADRAO = 0.6;

export function calcularAngulo(landmarks, pontoA, pontoB, pontoC, opcoes = {}) {
    const [a, b, c] = [landmarks?.[pontoA], landmarks?.[pontoB], landmarks?.[pontoC]];
    if (![a, b, c].every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) return NaN;
    const escalaX = opcoes.escalaX || 1;
    const tresD = opcoes.tresD === true;
    if (tresD && ![a, b, c].every(p => Number.isFinite(p.z))) return NaN;
    const u = [(a.x - b.x) * escalaX, a.y - b.y, tresD ? a.z - b.z : 0];
    const v = [(c.x - b.x) * escalaX, c.y - b.y, tresD ? c.z - b.z : 0];
    const norma = Math.hypot(...u) * Math.hypot(...v);
    if (norma < 1e-10) return NaN;
    return Math.acos(Math.max(-1, Math.min(1, u.reduce((s, n, i) => s + n * v[i], 0) / norma))) * 180 / Math.PI;
}

export function confiancaPonto(ponto) {
    if (!ponto || ponto.predito) return 0;
    const visibility = ponto.visibility ?? ponto.visibilityScore ?? 0;
    const presence = ponto.presence ?? 1;
    return Number.isFinite(visibility) && Number.isFinite(presence)
        ? Math.max(0, Math.min(1, visibility, presence)) : 0;
}

export function pontosVisiveis(landmarks, pontoA, pontoB, pontoC, limite = LIMITE_VISIBILIDADE_PADRAO) {
    return [pontoA, pontoB, pontoC].every(i => {
        const p = landmarks?.[i];
        return p && Number.isFinite(p.x) && Number.isFinite(p.y)
            && p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1 && confiancaPonto(p) >= limite;
    });
}

export function pontosMundoValidos(pontos, indices, limite = LIMITE_VISIBILIDADE_PADRAO) {
    return indices.every(i => {
        const p = pontos?.[i];
        return p && ['x', 'y', 'z'].every(eixo => Number.isFinite(p[eixo])) && confiancaPonto(p) >= limite;
    });
}

export function suavizarAngulo(angulo, historico, tamanhoMaximo = TAMANHO_HISTORICO_PADRAO) {
    historico.push(angulo);
    while (historico.length > tamanhoMaximo) historico.shift();
    return historico.reduce((s, n) => s + n, 0) / historico.length;
}
