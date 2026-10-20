import { pontosVisiveis } from './angulos.js';

const ARTICULACOES_COTOVELO = {
    13: { ombro: 11, quadril: 23, ombroOposto: 12 },
    14: { ombro: 12, quadril: 24, ombroOposto: 11 },
};

function distancia(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}

export function criarReferenciaPostura(landmarks, numeroArticulacao, posicaoCorporal = null) {
    const pontos = ARTICULACOES_COTOVELO[numeroArticulacao];
    if (!pontos || !pontosVisiveis(landmarks, pontos.ombro, pontos.quadril, pontos.ombroOposto)) {
        return null;
    }

    const ombro = landmarks[pontos.ombro];
    const quadril = landmarks[pontos.quadril];
    const ombroOposto = landmarks[pontos.ombroOposto];
    const tamanhoTronco = distancia(ombro, quadril);
    if (tamanhoTronco < 0.08) return null;

    const eixoTroncoX = (ombro.x - quadril.x) / tamanhoTronco;
    const eixoTroncoY = (ombro.y - quadril.y) / tamanhoTronco;

    return {
        numeroArticulacao,
        eixoTroncoX,
        eixoTroncoY,
        alturaOmbro: (ombro.y - ombroOposto.y) / tamanhoTronco,
        avaliarElevacaoOmbro: posicaoCorporal !== 'deitado'
            && Math.abs(eixoTroncoY) > Math.abs(eixoTroncoX) * 1.2,
    };
}

export function avaliarPostura(landmarks, referencia) {
    if (!referencia) return null;
    const pontos = ARTICULACOES_COTOVELO[referencia.numeroArticulacao];
    if (!pontosVisiveis(landmarks, pontos.ombro, pontos.quadril, pontos.ombroOposto)) return null;

    const ombro = landmarks[pontos.ombro];
    const quadril = landmarks[pontos.quadril];
    const tamanhoTronco = distancia(ombro, quadril);
    if (tamanhoTronco < 0.08) return null;

    const desvioTronco = Math.hypot(
        (ombro.x - quadril.x) / tamanhoTronco - referencia.eixoTroncoX,
        (ombro.y - quadril.y) / tamanhoTronco - referencia.eixoTroncoY,
    );
    if (desvioTronco > 0.35) {
        return 'Mantenha o tronco estável e mova apenas o braço.';
    }

    const alturaOmbro = (ombro.y - landmarks[pontos.ombroOposto].y) / tamanhoTronco;
    if (referencia.avaliarElevacaoOmbro && referencia.alturaOmbro - alturaOmbro > 0.25) {
        return 'Evite levantar o ombro durante o movimento.';
    }

    return null;
}
