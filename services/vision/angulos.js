export const TAMANHO_HISTORICO_PADRAO = 5;
export const LIMITE_VISIBILIDADE_PADRAO = 0.6;

export function calcularAngulo(landmarks, pontoA, pontoB, pontoC) {
    const a = landmarks[pontoA];
    const b = landmarks[pontoB];
    const c = landmarks[pontoC];

    let angulo = Math.atan2(c.y - b.y, c.x - b.x)
        - Math.atan2(a.y - b.y, a.x - b.x);
    angulo = Math.abs(angulo * (180 / Math.PI));

    return angulo > 180 ? 360 - angulo : angulo;
}

export function pontosVisiveis(
    landmarks,
    pontoA,
    pontoB,
    pontoC,
    limite = LIMITE_VISIBILIDADE_PADRAO,
) {
    if (!landmarks || landmarks.length <= Math.max(pontoA, pontoB, pontoC)) return false;

    return [landmarks[pontoA], landmarks[pontoB], landmarks[pontoC]].every((ponto) => {
        if (
            !ponto
            || !Number.isFinite(ponto.x)
            || !Number.isFinite(ponto.y)
            || ponto.x < 0
            || ponto.x > 1
            || ponto.y < 0
            || ponto.y > 1
        ) {
            return false;
        }

        const visibilidade = ponto.visibility ?? ponto.visibilityScore ?? 1;
        return Number.isFinite(visibilidade) && visibilidade >= limite;
    });
}

export function suavizarAngulo(angulo, historico, tamanhoMaximo = TAMANHO_HISTORICO_PADRAO) {
    historico.push(angulo);
    while (historico.length > tamanhoMaximo) historico.shift();
    return historico.reduce((total, valor) => total + valor, 0) / historico.length;
}
