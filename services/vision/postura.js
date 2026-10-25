// Importa os módulos ou valores indicados: import { pontosVisiveis } from './angulos.js';
import { pontosVisiveis } from './angulos.js';

// Declara ou atualiza os dados usados por este trecho: const ARTICULACOES_COTOVELO = {
const ARTICULACOES_COTOVELO = {
    // Continua a instrução iniciada nas linhas anteriores: 13: { ombro: 11, quadril: 23, ombroOposto: 12 },
    13: { ombro: 11, quadril: 23, ombroOposto: 12 },
    // Continua a instrução iniciada nas linhas anteriores: 14: { ombro: 12, quadril: 24, ombroOposto: 11 },
    14: { ombro: 12, quadril: 24, ombroOposto: 11 },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Define uma função para agrupar este comportamento: function distancia(a, b) {
function distancia(a, b) {
    // Devolve o resultado desta função: return Math.hypot(a.x - b.x, a.y - b.y);
    return Math.hypot(a.x - b.x, a.y - b.y);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarReferenciaPostura(landmarks, numeroArticulacao, posicaoCorporal = null) {
export function criarReferenciaPostura(landmarks, numeroArticulacao, posicaoCorporal = null) {
    // Declara ou atualiza os dados usados por este trecho: const pontos = ARTICULACOES_COTOVELO[numeroArticulacao];
    const pontos = ARTICULACOES_COTOVELO[numeroArticulacao];
    // Controla este caminho condicional: if (!pontos || !pontosVisiveis(landmarks, pontos.ombro, pontos.quadril, pontos.ombroOposto)) {
    if (!pontos || !pontosVisiveis(landmarks, pontos.ombro, pontos.quadril, pontos.ombroOposto)) {
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const ombro = landmarks[pontos.ombro];
    const ombro = landmarks[pontos.ombro];
    // Declara ou atualiza os dados usados por este trecho: const quadril = landmarks[pontos.quadril];
    const quadril = landmarks[pontos.quadril];
    // Declara ou atualiza os dados usados por este trecho: const ombroOposto = landmarks[pontos.ombroOposto];
    const ombroOposto = landmarks[pontos.ombroOposto];
    // Declara ou atualiza os dados usados por este trecho: const tamanhoTronco = distancia(ombro, quadril);
    const tamanhoTronco = distancia(ombro, quadril);
    // Controla este caminho condicional: if (tamanhoTronco < 0.08) return null;
    if (tamanhoTronco < 0.08) return null;

    // Declara ou atualiza os dados usados por este trecho: const eixoTroncoX = (ombro.x - quadril.x) / tamanhoTronco;
    const eixoTroncoX = (ombro.x - quadril.x) / tamanhoTronco;
    // Declara ou atualiza os dados usados por este trecho: const eixoTroncoY = (ombro.y - quadril.y) / tamanhoTronco;
    const eixoTroncoY = (ombro.y - quadril.y) / tamanhoTronco;

    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: numeroArticulacao,
        numeroArticulacao,
        // Continua a instrução iniciada nas linhas anteriores: eixoTroncoX,
        eixoTroncoX,
        // Continua a instrução iniciada nas linhas anteriores: eixoTroncoY,
        eixoTroncoY,
        // Continua a instrução iniciada nas linhas anteriores: alturaOmbro: (ombro.y - ombroOposto.y) / tamanhoTronco,
        alturaOmbro: (ombro.y - ombroOposto.y) / tamanhoTronco,
        // Continua a instrução iniciada nas linhas anteriores: avaliarElevacaoOmbro: posicaoCorporal !== 'deitado'
        avaliarElevacaoOmbro: posicaoCorporal !== 'deitado'
            // Continua a instrução iniciada nas linhas anteriores: && Math.abs(eixoTroncoY) > Math.abs(eixoTroncoX) * 1.2,
            && Math.abs(eixoTroncoY) > Math.abs(eixoTroncoX) * 1.2,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function avaliarPostura(landmarks, referencia) {
export function avaliarPostura(landmarks, referencia) {
    // Controla este caminho condicional: if (!referencia) return null;
    if (!referencia) return null;
    // Declara ou atualiza os dados usados por este trecho: const pontos = ARTICULACOES_COTOVELO[referencia.numeroArticulacao];
    const pontos = ARTICULACOES_COTOVELO[referencia.numeroArticulacao];
    // Controla este caminho condicional: if (!pontosVisiveis(landmarks, pontos.ombro, pontos.quadril, pontos.ombroOposto)) return null;
    if (!pontosVisiveis(landmarks, pontos.ombro, pontos.quadril, pontos.ombroOposto)) return null;

    // Declara ou atualiza os dados usados por este trecho: const ombro = landmarks[pontos.ombro];
    const ombro = landmarks[pontos.ombro];
    // Declara ou atualiza os dados usados por este trecho: const quadril = landmarks[pontos.quadril];
    const quadril = landmarks[pontos.quadril];
    // Declara ou atualiza os dados usados por este trecho: const tamanhoTronco = distancia(ombro, quadril);
    const tamanhoTronco = distancia(ombro, quadril);
    // Controla este caminho condicional: if (tamanhoTronco < 0.08) return null;
    if (tamanhoTronco < 0.08) return null;

    // Declara ou atualiza os dados usados por este trecho: const desvioTronco = Math.hypot(
    const desvioTronco = Math.hypot(
        // Abre ou continua uma estrutura de dados ou chamada: (ombro.x - quadril.x) / tamanhoTronco - referencia.eixoTroncoX,
        (ombro.x - quadril.x) / tamanhoTronco - referencia.eixoTroncoX,
        // Abre ou continua uma estrutura de dados ou chamada: (ombro.y - quadril.y) / tamanhoTronco - referencia.eixoTroncoY,
        (ombro.y - quadril.y) / tamanhoTronco - referencia.eixoTroncoY,
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Controla este caminho condicional: if (desvioTronco > 0.35) {
    if (desvioTronco > 0.35) {
        // Devolve o resultado desta função: return 'Mantenha o tronco estável e mova apenas o braço.';
        return 'Mantenha o tronco estável e mova apenas o braço.';
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const alturaOmbro = (ombro.y - landmarks[pontos.ombroOposto].y) / tamanhoTronco;
    const alturaOmbro = (ombro.y - landmarks[pontos.ombroOposto].y) / tamanhoTronco;
    // Controla este caminho condicional: if (referencia.avaliarElevacaoOmbro && referencia.alturaOmbro - alturaOmbro > 0.25) {
    if (referencia.avaliarElevacaoOmbro && referencia.alturaOmbro - alturaOmbro > 0.25) {
        // Devolve o resultado desta função: return 'Evite levantar o ombro durante o movimento.';
        return 'Evite levantar o ombro durante o movimento.';
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return null;
    return null;
// Fecha a estrutura aberta nas linhas anteriores.
}
