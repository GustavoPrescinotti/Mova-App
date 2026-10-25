import assert from 'node:assert/strict';
import test from 'node:test';
import { calcularAngulo } from './angulos.js';
import { prepararConfiguracao } from './configuracao.js';
import { avaliarEnquadramento } from './enquadramento.js';
import { criarSessaoExercicio, iniciarExecucao, processarQuadro } from './processamento.js';
import { filtrarLandmarks, escolherArticulacao } from './rastreamento.js';
import { resetarMovimento } from './repeticoes.js';
import { detalharRepeticao, resumirQualidade } from './qualidade.js';

const EX = { id_exercicio: 7, nome: 'Teste sintético de cotovelo', numero_articulacao: 14,
    angulo_inicial: 160, angulo_final: 60, tolerancia: 10, series: 1, repeticoes: 1, compensacoes: [] };
const cfg = extra => prepararConfiguracao({ ...EX, ...extra });

// Regressão: o catálogo serve de padrão, mas a prescrição do paciente deve
// controlar os alvos usados durante a execução com a câmera.
test('limites individuais substituem o catálogo no movimento decrescente', () => {
    const config = cfg({ angulo_minimo: 70, angulo_maximo: 140 });
    assert.equal(config.anguloInicial, 140);
    assert.equal(config.anguloFinal, 70);
});

test('limites individuais preservam o sentido crescente do exercício', () => {
    const config = cfg({ angulo_inicial: 40, angulo_final: 160, angulo_minimo: 60, angulo_maximo: 140 });
    assert.equal(config.anguloInicial, 60);
    assert.equal(config.anguloFinal, 140);
});

test('catálogo continua valendo quando não há limites pessoais', () => {
    const config = cfg({ angulo_minimo: null, angulo_maximo: null });
    assert.equal(config.anguloInicial, 160);
    assert.equal(config.anguloFinal, 60);
});

test('limites pessoais incompletos ou invertidos são recusados', () => {
    assert.throws(() => cfg({ angulo_minimo: 50 }), /dois limites/);
    assert.throws(() => cfg({ angulo_minimo: 140, angulo_maximo: 60 }), /mínimo/);
});

test('limite zero é válido e ângulo maior que 180 é recusado', () => {
    assert.equal(cfg({ angulo_minimo: 0, angulo_maximo: 140 }).anguloFinal, 0);
    assert.throws(() => cfg({ angulo_minimo: 0, angulo_maximo: 181 }), /180/);
});

function pose(angulo, visibilidade = 1) {
    const p = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 1, presence: 1 }));
    p[11] = { ...p[11], x: 0.3, y: 0.3 };
    p[12] = { ...p[12], x: 0.65, y: 0.3 };
    p[23] = { ...p[23], x: 0.3, y: 0.65 };
    p[24] = { ...p[24], x: 0.65, y: 0.65 };
    p[14] = { ...p[14], x: 0.65, y: 0.5 };
    p[16] = { ...p[16], x: 0.65 + 0.18 * Math.sin(angulo * Math.PI / 180),
        y: 0.5 - 0.18 * Math.cos(angulo * Math.PI / 180), visibility: visibilidade };
    return p;
}

test('ângulo 3D usa metros e independe do ângulo projetado na imagem; segmento zero é inválido', () => {
    const mundo = pose(120);
    mundo[12] = { x: 1, y: 0, z: 0, visibility: 1 };
    mundo[14] = { x: 0, y: 0, z: 0, visibility: 1 };
    mundo[16] = { x: 0.5, y: 0, z: Math.sqrt(3) / 2, visibility: 1 };
    const s = processarQuadro(criarSessaoExercicio(), { points: pose(120), worldLandmarks: mundo }, cfg(), 1000);
    assert.ok(Math.abs(s.anguloAtual - 60) < 1e-8);
    assert.equal(s.diagnostico.modoAngulo, '3d');
    assert.ok(Number.isNaN(calcularAngulo([{ x: 0, y: 0 }], 0, 0, 0)));
});

test('2D corrige proporção da imagem e nunca trata z normalizado como metros', () => {
    const p = [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }];
    assert.ok(calcularAngulo(p, 0, 1, 2, { escalaX: 2 }) > calcularAngulo(p, 0, 1, 2));
    const s = processarQuadro(criarSessaoExercicio(), { points: pose(120) }, cfg(), 1000);
    assert.equal(s.diagnostico.modoAngulo, '2d');
});

test('confirmação é por 200 ms, ignora timestamps duplicados e fora de ordem', () => {
    let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    s = processarQuadro(s, pose(160), cfg(), 1199);
    assert.equal(s.estadoMovimento, 'AGUARDANDO');
    s = processarQuadro(s, pose(160), cfg(), 1200);
    assert.equal(s.estadoMovimento, 'INICIO');
    const antes = s.ultimoQuadroRecebidoMs;
    s = processarQuadro(s, pose(60), cfg(), 1100);
    assert.equal(s.ultimoQuadroRecebidoMs, antes);
    assert.equal(s.repeticaoContada, false);
});

test('mesmo movimento conta uma vez a 10, 20 e 30 FPS', () => {
    for (const fps of [10, 20, 30]) {
        let s = criarSessaoExercicio(), eventos = 0;
        for (let t = 0; t < 4500; t += 1000 / fps) {
            const a = t < 600 ? 160 : t < 1800 ? 160 - 100 * (t - 600) / 1200
                : t < 2400 ? 60 : t < 3600 ? 60 + 100 * (t - 2400) / 1200 : 160;
            s = processarQuadro(s, pose(a), cfg(), Math.round(1000 + t));
            if (s.repeticaoContada) eventos++;
        }
        assert.equal(eventos, 1, `fps=${fps}`);
        assert.equal(s.repeticoesIncorretasTotal, 0);
        assert.equal(s.repeticoesDetalhadas.length, 1);
        assert.ok(s.qualidadeUltima.nota >= 0 && s.qualidadeUltima.nota <= 100);
    }
});

test('intervalos de câmera não confirmam um alvo nem concluem repetição', () => {
    let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    s = processarQuadro(s, pose(160), cfg(), 5000);
    assert.equal(s.estadoMovimento, 'AGUARDANDO');
    assert.equal(s.repeticoesCorretasTotal, 0);
});

test('pontos de baixa confiança podem ser desenhados brevemente mas não validam movimento', () => {
    const a = filtrarLandmarks(pose(160), null, 1000);
    const b = filtrarLandmarks(pose(60, 0.1), a.estado, 1050);
    assert.equal(b.pontos[16].predito, true);
    assert.equal(b.pontos[16].visibility, 0);
    let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    s = processarQuadro(s, pose(60, 0.1), cfg(), 1100);
    assert.equal(s.anguloAtual, null);
    assert.equal(s.repeticoesIncorretasTotal, 0);
});

test('o modo 3D fica fixo durante a execução, sem contar usando fallback 2D', () => {
    const p = pose(160);
    let s = processarQuadro(criarSessaoExercicio(), { points: p, worldLandmarks: p }, cfg(), 1000);
    assert.equal(s.modoAngulo, '3d');
    s = processarQuadro(s, { points: p }, cfg(), 1100);
    assert.equal(s.anguloAtual, null);
    assert.equal(s.modoAngulo, '3d');
});

test('lado prescrito não troca por confiança e modo automático fica bloqueado durante a repetição', () => {
    const p = pose(160, 0.1);
    assert.equal(escolherArticulacao(p, cfg()), 14);
    assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' })), 13);
    assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' }), 14, true), 14);
    p[16].visibility = 1;
    p[16].x = 1.2;
    assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' })), 13);
});

test('bilateral exige os dois lados visíveis, sem aprovar só um braço', () => {
    const p = pose(160);
    p[15].visibility = 0.1;
    const s = processarQuadro(criarSessaoExercicio(), p, cfg({ lado: 'bilateral' }), 1000);
    assert.equal(s.anguloAtual, null);
    assert.equal(s.repeticoesCorretasTotal, 0);
});

test('preparação exige um segundo estável e usa luminosidade medida', () => {
    let e = {};
    for (let t = 0; t <= 1000; t += 100) e = avaliarEnquadramento(pose(160), cfg(), { brightness: 0.5 }, e, t);
    assert.equal(e.pronto, true);
    e = avaliarEnquadramento(pose(160), cfg(), { brightness: 0.05 }, e, 1100);
    assert.equal(e.pronto, false);
    assert.match(e.mensagem, /iluminação/);
});

test('preparação usa os alvos prescritos sem adaptar amplitude', () => {
    const c = cfg();
    const original = structuredClone(c);
    let s = criarSessaoExercicio({ preparar: true });
    for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(100), c, t);
    assert.equal(s.preparacao.pronto, true);
    assert.equal(Object.hasOwn(s, 'calibracao'), false);
    assert.deepEqual(c, original);
});

test('nenhuma repetição é contada no enquadramento e começo é direto', () => {
    let s = criarSessaoExercicio({ preparar: true });
    assert.equal(iniciarExecucao(s).fasePreparacao, 'enquadramento');
    for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(160), cfg(), t);
    assert.equal(s.repeticoesCorretasTotal, 0);
    assert.equal(s.preparacao.pronto, true);
    s = iniciarExecucao(s);
    assert.equal(s.fasePreparacao, 'execucao');
});

test('pausa apaga permanência e preserva repetições completas', () => {
    const s = resetarMovimento({ ...criarSessaoExercicio({ preparar: true }),
        repeticoesCorretasTotal: 3, alvoDesdeMs: 1000, medicao: { finalMs: 1100 } });
    assert.equal(s.alvoDesdeMs, null);
    assert.equal(s.medicao, null);
    assert.equal(s.preparacao.pronto, false);
    assert.equal(s.repeticoesCorretasTotal, 3);
});

test('amplitude estreita continua usando o alvo prescrito sem etapa de ajuste', () => {
    const c = cfg({ angulo_final: 139 });
    let s = criarSessaoExercicio({ preparar: true });
    for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(160), c, t);
    s = iniciarExecucao(s);
    assert.equal(s.fasePreparacao, 'execucao');
    assert.equal(c.anguloFinal, 139);
    assert.equal(Object.hasOwn(s, 'calibracao'), false);
});

test('qualidade não atribui nota a postura sem dados; alerta de fadiga precisa de seis repetições', () => {
    const s = { ...criarSessaoExercicio(), inicioRepeticaoMs: 1000, numeroArticulacaoAtiva: 14,
        medicao: { minimo: 60, maximo: 160, finalMs: 2000, permanenciaFinalMs: 200 } };
    const d = detalharRepeticao(s, cfg(), 3000, true);
    assert.equal(d.criterios.postura.pontos, null);
    const parcial = detalharRepeticao({ ...s, medicao: { ...s.medicao, posturaAvaliada: true,
        observadoMs: 1000, posturaObservadaMs: 50, posturaIncorretaMs: 0 } }, cfg(), 3000, true);
    assert.equal(parcial.criterios.postura.pontos, null);
    assert.equal(d.tempoIda, 1);
    assert.equal(d.tempoVolta, 1);
    assert.equal(resumirQualidade(Array(5).fill({ ...d, amplitude: 50 })).fadiga, false);
    assert.equal(resumirQualidade([100, 100, 100, 60, 60, 60].map(amplitude => ({ ...d, amplitude }))).fadiga, true);
});
