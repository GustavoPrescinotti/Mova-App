// Exporta a declaração ou valor indicado para uso em outros módulos: export const TAMANHO_HISTORICO_PADRAO = 5;
export const TAMANHO_HISTORICO_PADRAO = 5;
// Exporta a declaração ou valor indicado para uso em outros módulos: export const LIMITE_VISIBILIDADE_PADRAO = 0.6;
export const LIMITE_VISIBILIDADE_PADRAO = 0.6;

// Exporta a declaração ou valor indicado para uso em outros módulos: export function calcularAngulo(landmarks, pontoA, pontoB, pontoC, opcoes = {}) {
export function calcularAngulo(landmarks, pontoA, pontoB, pontoC, opcoes = {}) {
    // Declara ou atualiza os dados usados por este trecho: const [a, b, c] = [landmarks?.[pontoA], landmarks?.[pontoB], landmarks?.[pontoC]];
    const [a, b, c] = [landmarks?.[pontoA], landmarks?.[pontoB], landmarks?.[pontoC]];
    // Controla este caminho condicional: if (![a, b, c].every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) return NaN;
    if (![a, b, c].every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) return NaN;
    // Declara ou atualiza os dados usados por este trecho: const escalaX = opcoes.escalaX || 1;
    const escalaX = opcoes.escalaX || 1;
    // Declara ou atualiza os dados usados por este trecho: const tresD = opcoes.tresD === true;
    const tresD = opcoes.tresD === true;
    // Controla este caminho condicional: if (tresD && ![a, b, c].every(p => Number.isFinite(p.z))) return NaN;
    if (tresD && ![a, b, c].every(p => Number.isFinite(p.z))) return NaN;
    // Declara ou atualiza os dados usados por este trecho: const u = [(a.x - b.x) * escalaX, a.y - b.y, tresD ? a.z - b.z : 0];
    const u = [(a.x - b.x) * escalaX, a.y - b.y, tresD ? a.z - b.z : 0];
    // Declara ou atualiza os dados usados por este trecho: const v = [(c.x - b.x) * escalaX, c.y - b.y, tresD ? c.z - b.z : 0];
    const v = [(c.x - b.x) * escalaX, c.y - b.y, tresD ? c.z - b.z : 0];
    // Declara ou atualiza os dados usados por este trecho: const norma = Math.hypot(...u) * Math.hypot(...v);
    const norma = Math.hypot(...u) * Math.hypot(...v);
    // Controla este caminho condicional: if (norma < 1e-10) return NaN;
    if (norma < 1e-10) return NaN;
    // Devolve o resultado desta função: return Math.acos(Math.max(-1, Math.min(1, u.reduce((s, n, i) => s + n * v[i], 0) / norma))) * 180 / Math.
    return Math.acos(Math.max(-1, Math.min(1, u.reduce((s, n, i) => s + n * v[i], 0) / norma))) * 180 / Math.PI;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function confiancaPonto(ponto) {
export function confiancaPonto(ponto) {
    // Controla este caminho condicional: if (!ponto || ponto.predito) return 0;
    if (!ponto || ponto.predito) return 0;
    // Declara ou atualiza os dados usados por este trecho: const visibility = ponto.visibility ?? ponto.visibilityScore ?? 0;
    const visibility = ponto.visibility ?? ponto.visibilityScore ?? 0;
    // Declara ou atualiza os dados usados por este trecho: const presence = ponto.presence ?? 1;
    const presence = ponto.presence ?? 1;
    // Devolve o resultado desta função: return Number.isFinite(visibility) && Number.isFinite(presence)
    return Number.isFinite(visibility) && Number.isFinite(presence)
        // Continua a instrução iniciada nas linhas anteriores: ? Math.max(0, Math.min(1, visibility, presence)) : 0;
        ? Math.max(0, Math.min(1, visibility, presence)) : 0;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function pontosVisiveis(landmarks, pontoA, pontoB, pontoC, limite = LIMITE_VISIBILIDADE_
export function pontosVisiveis(landmarks, pontoA, pontoB, pontoC, limite = LIMITE_VISIBILIDADE_PADRAO) {
    // Devolve o resultado desta função: return [pontoA, pontoB, pontoC].every(i => {
    return [pontoA, pontoB, pontoC].every(i => {
        // Declara ou atualiza os dados usados por este trecho: const p = landmarks?.[i];
        const p = landmarks?.[i];
        // Devolve o resultado desta função: return p && Number.isFinite(p.x) && Number.isFinite(p.y)
        return p && Number.isFinite(p.x) && Number.isFinite(p.y)
            // Continua a instrução iniciada nas linhas anteriores: && p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1 && confiancaPonto(p) >= limite;
            && p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1 && confiancaPonto(p) >= limite;
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function pontosMundoValidos(pontos, indices, limite = LIMITE_VISIBILIDADE_PADRAO) {
export function pontosMundoValidos(pontos, indices, limite = LIMITE_VISIBILIDADE_PADRAO) {
    // Devolve o resultado desta função: return indices.every(i => {
    return indices.every(i => {
        // Declara ou atualiza os dados usados por este trecho: const p = pontos?.[i];
        const p = pontos?.[i];
        // Devolve o resultado desta função: return p && ['x', 'y', 'z'].every(eixo => Number.isFinite(p[eixo])) && confiancaPonto(p) >= limite;
        return p && ['x', 'y', 'z'].every(eixo => Number.isFinite(p[eixo])) && confiancaPonto(p) >= limite;
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function suavizarAngulo(angulo, historico, tamanhoMaximo = TAMANHO_HISTORICO_PADRAO) {
export function suavizarAngulo(angulo, historico, tamanhoMaximo = TAMANHO_HISTORICO_PADRAO) {
    // Continua a instrução iniciada nas linhas anteriores: historico.push(angulo);
    historico.push(angulo);
    // Repete este bloco conforme a condição indicada: while (historico.length > tamanhoMaximo) historico.shift();
    while (historico.length > tamanhoMaximo) historico.shift();
    // Devolve o resultado desta função: return historico.reduce((s, n) => s + n, 0) / historico.length;
    return historico.reduce((s, n) => s + n, 0) / historico.length;
// Fecha a estrutura aberta nas linhas anteriores.
}
