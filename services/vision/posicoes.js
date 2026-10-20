import { pontosVisiveis } from './angulos.js';

export const POSICOES = {
    AUTO: 'auto',
    EM_PE: 'em_pe',
    SENTADO: 'sentado',
    DEITADO: 'deitado',
};

export const NOMES_POSICOES = {
    [POSICOES.AUTO]: 'Automático',
    [POSICOES.EM_PE]: 'Em pé',
    [POSICOES.SENTADO]: 'Sentado',
    [POSICOES.DEITADO]: 'Deitado',
};

export function normalizarPosicao(valor) {
    const texto = String(valor ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, '_');

    if (['em_pe', 'pe', 'standing'].includes(texto)) return POSICOES.EM_PE;
    if (['sentado', 'sentada', 'sitting'].includes(texto)) return POSICOES.SENTADO;
    if (['deitado', 'deitada', 'lying'].includes(texto) || texto.startsWith('decubito')) {
        return POSICOES.DEITADO;
    }
    return POSICOES.AUTO;
}

function pontoMedio(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function detectarPosicaoCorporal(landmarks) {
    if (!pontosVisiveis(landmarks, 11, 12, 23)
        || !pontosVisiveis(landmarks, 24, 25, 26)) return null;

    const ombros = pontoMedio(landmarks[11], landmarks[12]);
    const quadris = pontoMedio(landmarks[23], landmarks[24]);
    const joelhos = pontoMedio(landmarks[25], landmarks[26]);
    const troncoX = Math.abs(ombros.x - quadris.x);
    const troncoY = Math.abs(ombros.y - quadris.y);
    const coxaX = Math.abs(quadris.x - joelhos.x);
    const coxaY = Math.abs(quadris.y - joelhos.y);

    if (Math.hypot(troncoX, troncoY) < 0.08
        || Math.hypot(coxaX, coxaY) < 0.06) return null;

    if (troncoX > troncoY * 1.35) return POSICOES.DEITADO;
    if (troncoY <= troncoX * 1.2) return null;

    if (coxaX > coxaY * 1.3) return POSICOES.SENTADO;
    if (coxaY > coxaX * 1.3) return POSICOES.EM_PE;
    return null;
}
