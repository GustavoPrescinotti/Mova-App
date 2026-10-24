import assert from 'node:assert/strict';
import test from 'node:test';
import { avaliarCompensacoes, criarReferenciaCompensacoes } from './compensacoes.js';

// Fixtures matemáticas sintéticas: verificam regras e máscaras, não eficácia clínica.
function pose() {
    const p = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 1, presence: 1 }));
    for (const [indice, x, y] of [[11, 0.35, 0.25], [12, 0.65, 0.25], [13, 0.3, 0.45],
        [14, 0.7, 0.45], [23, 0.4, 0.6], [24, 0.6, 0.6], [25, 0.4, 0.75],
        [26, 0.6, 0.75], [27, 0.4, 0.9], [28, 0.6, 0.9], [29, 0.4, 0.9],
        [30, 0.6, 0.9], [31, 0.4, 0.94], [32, 0.6, 0.94]]) {
        p[indice] = { ...p[indice], x, y };
    }
    return p;
}

const config = (compensacoes, extra = {}) => ({ numeroArticulacao: 14,
    compensacoes, plano: 'frontal', visibilidadeMinima: 0.6, ...extra });

test('regra de tronco explícita funciona também em joelho e ombro', () => {
    for (const numeroArticulacao of [11, 25]) {
        const cfg = config(['tronco'], { numeroArticulacao });
        const base = pose();
        const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
        const inclinada = structuredClone(base);
        inclinada[11].x = 0.68;
        const resultado = avaliarCompensacoes(inclinada, ref, cfg);
        assert.equal(resultado.avaliada, true);
        assert.match(resultado.motivo, /tronco estável/);
    }
});

test('só declara postura avaliada quando todas as regras têm evidência', () => {
    const cfg = config(['tronco', 'ombro_elevado', 'cotovelo_afastado']);
    const base = pose();
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const completa = avaliarCompensacoes(base, ref, cfg);
    assert.equal(completa.avaliada, true);
    assert.equal(completa.cobertura, 1);
    const parcial = structuredClone(base);
    parcial[11] = null;
    const resultado = avaliarCompensacoes(parcial, ref, cfg);
    assert.equal(resultado.avaliada, false);
    assert.equal(resultado.motivo, null);
    assert.equal(resultado.cobertura, 2 / 3);
    assert.deepEqual(resultado.regrasPendentes, ['ombro_elevado']);
    parcial[12].x = 0.9;
    assert.match(avaliarCompensacoes(parcial, ref, cfg).motivo, /tronco estável/);
});

test('confiança configurada vale na referência e em cada regra atual', () => {
    const cfg = config(['tronco'], { visibilidadeMinima: 0.9 });
    const base = pose();
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    base[12].visibility = 0.8;
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
    const referenciaFraca = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    assert.equal(referenciaFraca.eixoTronco, undefined);
    base[12].visibility = 1;
    assert.equal(avaliarCompensacoes(base, referenciaFraca, cfg).avaliada, false);
});

test('elevação do ombro só é avaliada em uma orientação viável', () => {
    const cfg = config(['ombro_elevado']);
    const base = pose();
    const emPe = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const deitado = criarReferenciaCompensacoes(base, cfg, 'deitado');
    base[12].y = 0.1;
    assert.match(avaliarCompensacoes(base, emPe, cfg).motivo, /levantar o ombro/);
    assert.equal(avaliarCompensacoes(base, deitado, cfg).avaliada, false);
    assert.equal(avaliarCompensacoes(base, deitado, cfg).motivo, null);
});

test('regras do joelho não dependem de calcanhares, mas exigem vista frontal', () => {
    const cfg = config(['joelho_medial', 'simetria'], { numeroArticulacao: 25 });
    const base = pose();
    base[29] = null;
    base[30] = null;
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, true);
    const joelhosFechados = structuredClone(base);
    joelhosFechados[25].x = 0.49;
    joelhosFechados[26].x = 0.51;
    assert.match(avaliarCompensacoes(joelhosFechados, ref, cfg).motivo, /joelhos alinhados/);
    assert.equal(avaliarCompensacoes(base, ref, { ...cfg, plano: 'lateral' }).avaliada, false);
    base[12].x = base[11].x + 0.01;
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
});

test('segmentos degenerados e pontos ausentes não validam simetria ou calcanhar', () => {
    const cfg = config(['simetria', 'calcanhar'], { numeroArticulacao: 25 });
    const base = pose();
    const ref = criarReferenciaCompensacoes(base, cfg, 'em_pe');
    const semSegmento = structuredClone(base);
    semSegmento[25] = { ...semSegmento[23] };
    const resultado = avaliarCompensacoes(semSegmento, ref, cfg);
    assert.equal(resultado.avaliada, false);
    assert.deepEqual(resultado.regrasPendentes, ['simetria']);
    base[29].visibility = 0.1;
    assert.equal(avaliarCompensacoes(base, ref, cfg).avaliada, false);
});

test('regras vazias não viram postura perfeita e regras desconhecidas ficam pendentes', () => {
    assert.equal(avaliarCompensacoes(pose(), {}, config([])).avaliada, false);
    const cfg = config(['regra_nao_suportada']);
    const resultado = avaliarCompensacoes(pose(), {}, cfg);
    assert.equal(resultado.avaliada, false);
    assert.equal(resultado.cobertura, 0);
    assert.deepEqual(resultado.regrasPendentes, cfg.compensacoes);
});
