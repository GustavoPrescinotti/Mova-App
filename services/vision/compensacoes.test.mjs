// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import { avaliarCompensacoes, criarReferenciaCompensacoes } from './compensacoes.js';
import { avaliarCompensacoes, criarReferenciaCompensacoes } from './compensacoes.js';

// Fixtures matemáticas sintéticas: verificam regras e máscaras, não eficácia clínica.
// Define uma função para agrupar este comportamento: function pose() {
function pose() {
    // Declara ou atualiza os dados usados por este trecho: const p = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 1, presence: 1 }));
    const p = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 1, presence: 1 }));
    // Repete este bloco conforme a condição indicada: for (const [indice, x, y] of [[11, 0.35, 0.25], [12, 0.65, 0.25], [13, 0.3, 0.45],
    for (const [indice, x, y] of [[11, 0.35, 0.25], [12, 0.65, 0.25], [13, 0.3, 0.45],
        // Abre ou continua uma estrutura de dados ou chamada: [14, 0.7, 0.45], [23, 0.4, 0.6], [24, 0.6, 0.6], [25, 0.4, 0.75],
        [14, 0.7, 0.45], [23, 0.4, 0.6], [24, 0.6, 0.6], [25, 0.4, 0.75],
        // Abre ou continua uma estrutura de dados ou chamada: [26, 0.6, 0.75], [27, 0.4, 0.9], [28, 0.6, 0.9], [29, 0.4, 0.9],
        [26, 0.6, 0.75], [27, 0.4, 0.9], [28, 0.6, 0.9], [29, 0.4, 0.9],
        // Abre ou continua uma estrutura de dados ou chamada: [30, 0.6, 0.9], [31, 0.4, 0.94], [32, 0.6, 0.94]]) {
        [30, 0.6, 0.9], [31, 0.4, 0.94], [32, 0.6, 0.94]]) {
        // Atribui o valor calculado a partir desta expressão: p[indice] = { ...p[indice], x, y };
        p[indice] = { ...p[indice], x, y };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return p;
    return p;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const config = (compensacoes, extra = {}) => ({ numeroArticulacao: 14,
const config = (compensacoes, extra = {}) => ({ numeroArticulacao: 14,
    // Continua a instrução iniciada nas linhas anteriores: compensacoes, plano: 'frontal', visibilidadeMinima: 0.6, ...extra });
    compensacoes, plano: 'frontal', visibilidadeMinima: 0.6, ...extra });

// Continua a instrução iniciada nas linhas anteriores: test('regra de tronco explícita funciona também em joelho e ombro', () => {
test('regra de tronco explícita funciona também em joelho e ombro', () => {
    // Repete este bloco conforme a condição indicada: for (const numeroArticulacao of [11, 25]) {
    for (const numeroArticulacao of [11, 25]) {
        // Declara ou atualiza os dados usados por este trecho: const cfg = config(['tronco'], { numeroArticulacao });
        const cfg = config(['tronco'], { numeroArticulacao });
        // Declara ou atualiza os dados usados por este trecho: const base = pose();
        const base = pose();
        // Declara ou atualiza os dados usados por este trecho: const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
        const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
        // Declara ou atualiza os dados usados por este trecho: const inclinada = structuredClone(base);
        const inclinada = structuredClone(base);
        // Atribui o valor calculado a partir desta expressão: inclinada[11].x = 0.68;
        inclinada[11].x = 0.68;
        // Declara ou atualiza os dados usados por este trecho: const resultado = avaliarCompensacoes(inclinada, ref, cfg);
        const resultado = avaliarCompensacoes(inclinada, ref, cfg);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.avaliada, true);
        assert.equal(resultado.avaliada, true);
        // Continua a instrução iniciada nas linhas anteriores: assert.match(resultado.motivo, /tronco estável/);
        assert.match(resultado.motivo, /tronco estável/);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('só declara postura avaliada quando todas as regras têm evidência', () => {
test('só declara postura avaliada quando todas as regras têm evidência', () => {
    // Declara ou atualiza os dados usados por este trecho: const cfg = config(['tronco', 'ombro_elevado', 'cotovelo_afastado']);
    const cfg = config(['tronco', 'ombro_elevado', 'cotovelo_afastado']);
    // Declara ou atualiza os dados usados por este trecho: const base = pose();
    const base = pose();
    // Declara ou atualiza os dados usados por este trecho: const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    // Declara ou atualiza os dados usados por este trecho: const completa = avaliarCompensacoes(base, ref, cfg);
    const completa = avaliarCompensacoes(base, ref, cfg);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(completa.avaliada, true);
    assert.equal(completa.avaliada, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(completa.cobertura, 1);
    assert.equal(completa.cobertura, 1);
    // Declara ou atualiza os dados usados por este trecho: const parcial = structuredClone(base);
    const parcial = structuredClone(base);
    // Atribui o valor calculado a partir desta expressão: parcial[11] = null;
    parcial[11] = null;
    // Declara ou atualiza os dados usados por este trecho: const resultado = avaliarCompensacoes(parcial, ref, cfg);
    const resultado = avaliarCompensacoes(parcial, ref, cfg);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.avaliada, false);
    assert.equal(resultado.avaliada, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.motivo, null);
    assert.equal(resultado.motivo, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.cobertura, 2 / 3);
    assert.equal(resultado.cobertura, 2 / 3);
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(resultado.regrasPendentes, ['ombro_elevado']);
    assert.deepEqual(resultado.regrasPendentes, ['ombro_elevado']);
    // Atribui o valor calculado a partir desta expressão: parcial[12].x = 0.9;
    parcial[12].x = 0.9;
    // Continua a instrução iniciada nas linhas anteriores: assert.match(avaliarCompensacoes(parcial, ref, cfg).motivo, /tronco estável/);
    assert.match(avaliarCompensacoes(parcial, ref, cfg).motivo, /tronco estável/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('confiança configurada vale na referência e em cada regra atual', () => {
test('confiança configurada vale na referência e em cada regra atual', () => {
    // Declara ou atualiza os dados usados por este trecho: const cfg = config(['tronco'], { visibilidadeMinima: 0.9 });
    const cfg = config(['tronco'], { visibilidadeMinima: 0.9 });
    // Declara ou atualiza os dados usados por este trecho: const base = pose();
    const base = pose();
    // Declara ou atualiza os dados usados por este trecho: const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    // Atribui o valor calculado a partir desta expressão: base[12].visibility = 0.8;
    base[12].visibility = 0.8;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
    // Declara ou atualiza os dados usados por este trecho: const referenciaFraca = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const referenciaFraca = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(referenciaFraca.eixoTronco, undefined);
    assert.equal(referenciaFraca.eixoTronco, undefined);
    // Atribui o valor calculado a partir desta expressão: base[12].visibility = 1;
    base[12].visibility = 1;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, referenciaFraca, cfg).avaliada, false);
    assert.equal(avaliarCompensacoes(base, referenciaFraca, cfg).avaliada, false);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('elevação do ombro só é avaliada em uma orientação viável', () => {
test('elevação do ombro só é avaliada em uma orientação viável', () => {
    // Declara ou atualiza os dados usados por este trecho: const cfg = config(['ombro_elevado']);
    const cfg = config(['ombro_elevado']);
    // Declara ou atualiza os dados usados por este trecho: const base = pose();
    const base = pose();
    // Declara ou atualiza os dados usados por este trecho: const emPe = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const emPe = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    // Declara ou atualiza os dados usados por este trecho: const deitado = criarReferenciaCompensacoes(base, cfg, 'deitado');
    const deitado = criarReferenciaCompensacoes(base, cfg, 'deitado');
    // Atribui o valor calculado a partir desta expressão: base[12].y = 0.1;
    base[12].y = 0.1;
    // Continua a instrução iniciada nas linhas anteriores: assert.match(avaliarCompensacoes(base, emPe, cfg).motivo, /levantar o ombro/);
    assert.match(avaliarCompensacoes(base, emPe, cfg).motivo, /levantar o ombro/);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, deitado, cfg).avaliada, false);
    assert.equal(avaliarCompensacoes(base, deitado, cfg).avaliada, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, deitado, cfg).motivo, null);
    assert.equal(avaliarCompensacoes(base, deitado, cfg).motivo, null);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('regras do joelho não dependem de calcanhares, mas exigem vista frontal', () => {
test('regras do joelho não dependem de calcanhares, mas exigem vista frontal', () => {
    // Declara ou atualiza os dados usados por este trecho: const cfg = config(['joelho_medial', 'simetria'], { numeroArticulacao: 25 });
    const cfg = config(['joelho_medial', 'simetria'], { numeroArticulacao: 25 });
    // Declara ou atualiza os dados usados por este trecho: const base = pose();
    const base = pose();
    // Atribui o valor calculado a partir desta expressão: base[29] = null;
    base[29] = null;
    // Atribui o valor calculado a partir desta expressão: base[30] = null;
    base[30] = null;
    // Declara ou atualiza os dados usados por este trecho: const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, true);
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, true);
    // Declara ou atualiza os dados usados por este trecho: const joelhosFechados = structuredClone(base);
    const joelhosFechados = structuredClone(base);
    // Atribui o valor calculado a partir desta expressão: joelhosFechados[25].x = 0.49;
    joelhosFechados[25].x = 0.49;
    // Atribui o valor calculado a partir desta expressão: joelhosFechados[26].x = 0.51;
    joelhosFechados[26].x = 0.51;
    // Continua a instrução iniciada nas linhas anteriores: assert.match(avaliarCompensacoes(joelhosFechados, ref, cfg).motivo, /joelhos alinhados/);
    assert.match(avaliarCompensacoes(joelhosFechados, ref, cfg).motivo, /joelhos alinhados/);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, ref, { ...cfg, plano: 'lateral' }).avaliada, false);
    assert.equal(avaliarCompensacoes(base, ref, { ...cfg, plano: 'lateral' }).avaliada, false);
    // Atribui o valor calculado a partir desta expressão: base[12].x = base[11].x + 0.01;
    base[12].x = base[11].x + 0.01;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('segmentos degenerados e pontos ausentes não validam simetria ou calcanhar', () => {
test('segmentos degenerados e pontos ausentes não validam simetria ou calcanhar', () => {
    // Declara ou atualiza os dados usados por este trecho: const cfg = config(['simetria', 'calcanhar'], { numeroArticulacao: 25 });
    const cfg = config(['simetria', 'calcanhar'], { numeroArticulacao: 25 });
    // Declara ou atualiza os dados usados por este trecho: const base = pose();
    const base = pose();
    // Declara ou atualiza os dados usados por este trecho: const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    // Declara ou atualiza os dados usados por este trecho: const semSegmento = structuredClone(base);
    const semSegmento = structuredClone(base);
    // Atribui o valor calculado a partir desta expressão: semSegmento[25] = { ...semSegmento[23] };
    semSegmento[25] = { ...semSegmento[23] };
    // Declara ou atualiza os dados usados por este trecho: const resultado = avaliarCompensacoes(semSegmento, ref, cfg);
    const resultado = avaliarCompensacoes(semSegmento, ref, cfg);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.avaliada, false);
    assert.equal(resultado.avaliada, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(resultado.regrasPendentes, ['simetria']);
    assert.deepEqual(resultado.regrasPendentes, ['simetria']);
    // Atribui o valor calculado a partir desta expressão: base[29].visibility = 0.1;
    base[29].visibility = 0.1;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('regras vazias não viram postura perfeita e regras desconhecidas ficam pendentes', () => {
test('regras vazias não viram postura perfeita e regras desconhecidas ficam pendentes', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarCompensacoes(pose(), {}, config([])).avaliada, false);
    assert.equal(avaliarCompensacoes(pose(), {}, config([])).avaliada, false);
    // Declara ou atualiza os dados usados por este trecho: const cfg = config(['regra_nao_suportada']);
    const cfg = config(['regra_nao_suportada']);
    // Declara ou atualiza os dados usados por este trecho: const resultado = avaliarCompensacoes(pose(), {}, cfg);
    const resultado = avaliarCompensacoes(pose(), {}, cfg);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.avaliada, false);
    assert.equal(resultado.avaliada, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.cobertura, 0);
    assert.equal(resultado.cobertura, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(resultado.regrasPendentes, cfg.compensacoes);
    assert.deepEqual(resultado.regrasPendentes, cfg.compensacoes);
// Fecha a estrutura aberta nas linhas anteriores.
});
