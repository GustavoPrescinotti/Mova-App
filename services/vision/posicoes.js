// Importa os módulos ou valores indicados: import { pontosVisiveis } from './angulos.js';
import { pontosVisiveis } from './angulos.js';

// Exporta a declaração ou valor indicado para uso em outros módulos: export const POSICOES = {
export const POSICOES = {
    // Continua a instrução iniciada nas linhas anteriores: AUTO: 'auto',
    AUTO: 'auto',
    // Continua a instrução iniciada nas linhas anteriores: EM_PE: 'em_pe',
    EM_PE: 'em_pe',
    // Continua a instrução iniciada nas linhas anteriores: SENTADO: 'sentado',
    SENTADO: 'sentado',
    // Continua a instrução iniciada nas linhas anteriores: DEITADO: 'deitado',
    DEITADO: 'deitado',
// Fecha a estrutura aberta nas linhas anteriores.
};

// Exporta a declaração ou valor indicado para uso em outros módulos: export const NOMES_POSICOES = {
export const NOMES_POSICOES = {
    // Abre ou continua uma estrutura de dados ou chamada: [POSICOES.AUTO]: 'Automático',
    [POSICOES.AUTO]: 'Automático',
    // Abre ou continua uma estrutura de dados ou chamada: [POSICOES.EM_PE]: 'Em pé',
    [POSICOES.EM_PE]: 'Em pé',
    // Abre ou continua uma estrutura de dados ou chamada: [POSICOES.SENTADO]: 'Sentado',
    [POSICOES.SENTADO]: 'Sentado',
    // Abre ou continua uma estrutura de dados ou chamada: [POSICOES.DEITADO]: 'Deitado',
    [POSICOES.DEITADO]: 'Deitado',
// Fecha a estrutura aberta nas linhas anteriores.
};

// Exporta a declaração ou valor indicado para uso em outros módulos: export function normalizarPosicao(valor) {
export function normalizarPosicao(valor) {
    // Declara ou atualiza os dados usados por este trecho: const texto = String(valor ?? '')
    const texto = String(valor ?? '')
        // Continua a instrução iniciada nas linhas anteriores: .normalize('NFD')
        .normalize('NFD')
        // Continua a instrução iniciada nas linhas anteriores: .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\u0300-\u036f]/g, '')
        // Continua a instrução iniciada nas linhas anteriores: .trim()
        .trim()
        // Continua a instrução iniciada nas linhas anteriores: .toLowerCase()
        .toLowerCase()
        // Continua a instrução iniciada nas linhas anteriores: .replace(/[\s-]+/g, '_');
        .replace(/[\s-]+/g, '_');

    // Controla este caminho condicional: if (['em_pe', 'pe', 'standing'].includes(texto)) return POSICOES.EM_PE;
    if (['em_pe', 'pe', 'standing'].includes(texto)) return POSICOES.EM_PE;
    // Controla este caminho condicional: if (['sentado', 'sentada', 'sitting'].includes(texto)) return POSICOES.SENTADO;
    if (['sentado', 'sentada', 'sitting'].includes(texto)) return POSICOES.SENTADO;
    // Controla este caminho condicional: if (['deitado', 'deitada', 'lying'].includes(texto) || texto.startsWith('decubito')) {
    if (['deitado', 'deitada', 'lying'].includes(texto) || texto.startsWith('decubito')) {
        // Devolve o resultado desta função: return POSICOES.DEITADO;
        return POSICOES.DEITADO;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return POSICOES.AUTO;
    return POSICOES.AUTO;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function pontoMedio(a, b) {
function pontoMedio(a, b) {
    // Devolve o resultado desta função: return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function detectarPosicaoCorporal(landmarks) {
export function detectarPosicaoCorporal(landmarks) {
    // Controla este caminho condicional: if (!pontosVisiveis(landmarks, 11, 12, 23)
    if (!pontosVisiveis(landmarks, 11, 12, 23)
        // Continua a instrução iniciada nas linhas anteriores: || !pontosVisiveis(landmarks, 24, 25, 26)) return null;
        || !pontosVisiveis(landmarks, 24, 25, 26)) return null;

    // Declara ou atualiza os dados usados por este trecho: const ombros = pontoMedio(landmarks[11], landmarks[12]);
    const ombros = pontoMedio(landmarks[11], landmarks[12]);
    // Declara ou atualiza os dados usados por este trecho: const quadris = pontoMedio(landmarks[23], landmarks[24]);
    const quadris = pontoMedio(landmarks[23], landmarks[24]);
    // Declara ou atualiza os dados usados por este trecho: const joelhos = pontoMedio(landmarks[25], landmarks[26]);
    const joelhos = pontoMedio(landmarks[25], landmarks[26]);
    // Declara ou atualiza os dados usados por este trecho: const troncoX = Math.abs(ombros.x - quadris.x);
    const troncoX = Math.abs(ombros.x - quadris.x);
    // Declara ou atualiza os dados usados por este trecho: const troncoY = Math.abs(ombros.y - quadris.y);
    const troncoY = Math.abs(ombros.y - quadris.y);
    // Declara ou atualiza os dados usados por este trecho: const coxaX = Math.abs(quadris.x - joelhos.x);
    const coxaX = Math.abs(quadris.x - joelhos.x);
    // Declara ou atualiza os dados usados por este trecho: const coxaY = Math.abs(quadris.y - joelhos.y);
    const coxaY = Math.abs(quadris.y - joelhos.y);

    // Controla este caminho condicional: if (Math.hypot(troncoX, troncoY) < 0.08
    if (Math.hypot(troncoX, troncoY) < 0.08
        // Continua a instrução iniciada nas linhas anteriores: || Math.hypot(coxaX, coxaY) < 0.06) return null;
        || Math.hypot(coxaX, coxaY) < 0.06) return null;

    // Controla este caminho condicional: if (troncoX > troncoY * 1.35) return POSICOES.DEITADO;
    if (troncoX > troncoY * 1.35) return POSICOES.DEITADO;
    // Controla este caminho condicional: if (troncoY <= troncoX * 1.2) return null;
    if (troncoY <= troncoX * 1.2) return null;

    // Controla este caminho condicional: if (coxaX > coxaY * 1.3) return POSICOES.SENTADO;
    if (coxaX > coxaY * 1.3) return POSICOES.SENTADO;
    // Controla este caminho condicional: if (coxaY > coxaX * 1.3) return POSICOES.EM_PE;
    if (coxaY > coxaX * 1.3) return POSICOES.EM_PE;
    // Devolve o resultado desta função: return null;
    return null;
// Fecha a estrutura aberta nas linhas anteriores.
}
