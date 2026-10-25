// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import { calcularAngulo } from './angulos.js';
import { calcularAngulo } from './angulos.js';
// Importa os módulos ou valores indicados: import { prepararConfiguracao } from './configuracao.js';
import { prepararConfiguracao } from './configuracao.js';
// Importa os módulos ou valores indicados: import { avaliarEnquadramento } from './enquadramento.js';
import { avaliarEnquadramento } from './enquadramento.js';
// Importa os módulos ou valores indicados: import { criarSessaoExercicio, iniciarExecucao, processarQuadro } from './processamento.js';
import { criarSessaoExercicio, iniciarExecucao, processarQuadro } from './processamento.js';
// Importa os módulos ou valores indicados: import { filtrarLandmarks, escolherArticulacao } from './rastreamento.js';
import { filtrarLandmarks, escolherArticulacao } from './rastreamento.js';
// Importa os módulos ou valores indicados: import { resetarMovimento } from './repeticoes.js';
import { resetarMovimento } from './repeticoes.js';
// Importa os módulos ou valores indicados: import { detalharRepeticao, resumirQualidade } from './qualidade.js';
import { detalharRepeticao, resumirQualidade } from './qualidade.js';

// Declara ou atualiza os dados usados por este trecho: const EX = { id_exercicio: 7, nome: 'Teste sintético de cotovelo', numero_articulacao: 14,
const EX = { id_exercicio: 7, nome: 'Teste sintético de cotovelo', numero_articulacao: 14,
    // Continua a instrução iniciada nas linhas anteriores: angulo_inicial: 160, angulo_final: 60, tolerancia: 10, series: 1, repeticoes: 1, compensacoes: [] };
    angulo_inicial: 160, angulo_final: 60, tolerancia: 10, series: 1, repeticoes: 1, compensacoes: [] };
// Declara ou atualiza os dados usados por este trecho: const cfg = extra => prepararConfiguracao({ ...EX, ...extra });
const cfg = extra => prepararConfiguracao({ ...EX, ...extra });

// Regressão: o catálogo serve de padrão, mas a prescrição do paciente deve
// controlar os alvos usados durante a execução com a câmera.
// Continua a instrução iniciada nas linhas anteriores: test('limites individuais substituem o catálogo no movimento decrescente', () => {
test('limites individuais substituem o catálogo no movimento decrescente', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = cfg({ angulo_minimo: 70, angulo_maximo: 140 });
    const config = cfg({ angulo_minimo: 70, angulo_maximo: 140 });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloInicial, 140);
    assert.equal(config.anguloInicial, 140);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloFinal, 70);
    assert.equal(config.anguloFinal, 70);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('limites individuais preservam o sentido crescente do exercício', () => {
test('limites individuais preservam o sentido crescente do exercício', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = cfg({ angulo_inicial: 40, angulo_final: 160, angulo_minimo: 60, angulo_maximo: 140 });
    const config = cfg({ angulo_inicial: 40, angulo_final: 160, angulo_minimo: 60, angulo_maximo: 140 });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloInicial, 60);
    assert.equal(config.anguloInicial, 60);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloFinal, 140);
    assert.equal(config.anguloFinal, 140);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('catálogo continua valendo quando não há limites pessoais', () => {
test('catálogo continua valendo quando não há limites pessoais', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = cfg({ angulo_minimo: null, angulo_maximo: null });
    const config = cfg({ angulo_minimo: null, angulo_maximo: null });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloInicial, 160);
    assert.equal(config.anguloInicial, 160);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloFinal, 60);
    assert.equal(config.anguloFinal, 60);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('limites pessoais incompletos ou invertidos são recusados', () => {
test('limites pessoais incompletos ou invertidos são recusados', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => cfg({ angulo_minimo: 50 }), /dois limites/);
    assert.throws(() => cfg({ angulo_minimo: 50 }), /dois limites/);
    // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => cfg({ angulo_minimo: 140, angulo_maximo: 60 }), /mínimo/);
    assert.throws(() => cfg({ angulo_minimo: 140, angulo_maximo: 60 }), /mínimo/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('limite zero é válido e ângulo maior que 180 é recusado', () => {
test('limite zero é válido e ângulo maior que 180 é recusado', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(cfg({ angulo_minimo: 0, angulo_maximo: 140 }).anguloFinal, 0);
    assert.equal(cfg({ angulo_minimo: 0, angulo_maximo: 140 }).anguloFinal, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => cfg({ angulo_minimo: 0, angulo_maximo: 181 }), /180/);
    assert.throws(() => cfg({ angulo_minimo: 0, angulo_maximo: 181 }), /180/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Define uma função para agrupar este comportamento: function pose(angulo, visibilidade = 1) {
function pose(angulo, visibilidade = 1) {
    // Declara ou atualiza os dados usados por este trecho: const p = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 1, presence: 1 }));
    const p = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 1, presence: 1 }));
    // Atribui o valor calculado a partir desta expressão: p[11] = { ...p[11], x: 0.3, y: 0.3 };
    p[11] = { ...p[11], x: 0.3, y: 0.3 };
    // Atribui o valor calculado a partir desta expressão: p[12] = { ...p[12], x: 0.65, y: 0.3 };
    p[12] = { ...p[12], x: 0.65, y: 0.3 };
    // Atribui o valor calculado a partir desta expressão: p[23] = { ...p[23], x: 0.3, y: 0.65 };
    p[23] = { ...p[23], x: 0.3, y: 0.65 };
    // Atribui o valor calculado a partir desta expressão: p[24] = { ...p[24], x: 0.65, y: 0.65 };
    p[24] = { ...p[24], x: 0.65, y: 0.65 };
    // Atribui o valor calculado a partir desta expressão: p[14] = { ...p[14], x: 0.65, y: 0.5 };
    p[14] = { ...p[14], x: 0.65, y: 0.5 };
    // Atribui o valor calculado a partir desta expressão: p[16] = { ...p[16], x: 0.65 + 0.18 * Math.sin(angulo * Math.PI / 180),
    p[16] = { ...p[16], x: 0.65 + 0.18 * Math.sin(angulo * Math.PI / 180),
        // Continua a instrução iniciada nas linhas anteriores: y: 0.5 - 0.18 * Math.cos(angulo * Math.PI / 180), visibility: visibilidade };
        y: 0.5 - 0.18 * Math.cos(angulo * Math.PI / 180), visibility: visibilidade };
    // Devolve o resultado desta função: return p;
    return p;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Continua a instrução iniciada nas linhas anteriores: test('ângulo 3D usa metros e independe do ângulo projetado na imagem; segmento zero é inválido', () => {
test('ângulo 3D usa metros e independe do ângulo projetado na imagem; segmento zero é inválido', () => {
    // Declara ou atualiza os dados usados por este trecho: const mundo = pose(120);
    const mundo = pose(120);
    // Atribui o valor calculado a partir desta expressão: mundo[12] = { x: 1, y: 0, z: 0, visibility: 1 };
    mundo[12] = { x: 1, y: 0, z: 0, visibility: 1 };
    // Atribui o valor calculado a partir desta expressão: mundo[14] = { x: 0, y: 0, z: 0, visibility: 1 };
    mundo[14] = { x: 0, y: 0, z: 0, visibility: 1 };
    // Atribui o valor calculado a partir desta expressão: mundo[16] = { x: 0.5, y: 0, z: Math.sqrt(3) / 2, visibility: 1 };
    mundo[16] = { x: 0.5, y: 0, z: Math.sqrt(3) / 2, visibility: 1 };
    // Declara ou atualiza os dados usados por este trecho: const s = processarQuadro(criarSessaoExercicio(), { points: pose(120), worldLandmarks: mundo }, cfg(), 10
    const s = processarQuadro(criarSessaoExercicio(), { points: pose(120), worldLandmarks: mundo }, cfg(), 1000);
    // Continua a instrução iniciada nas linhas anteriores: assert.ok(Math.abs(s.anguloAtual - 60) < 1e-8);
    assert.ok(Math.abs(s.anguloAtual - 60) < 1e-8);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.diagnostico.modoAngulo, '3d');
    assert.equal(s.diagnostico.modoAngulo, '3d');
    // Continua a instrução iniciada nas linhas anteriores: assert.ok(Number.isNaN(calcularAngulo([{ x: 0, y: 0 }], 0, 0, 0)));
    assert.ok(Number.isNaN(calcularAngulo([{ x: 0, y: 0 }], 0, 0, 0)));
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('2D corrige proporção da imagem e nunca trata z normalizado como metros', () => {
test('2D corrige proporção da imagem e nunca trata z normalizado como metros', () => {
    // Declara ou atualiza os dados usados por este trecho: const p = [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }];
    const p = [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }];
    // Continua a instrução iniciada nas linhas anteriores: assert.ok(calcularAngulo(p, 0, 1, 2, { escalaX: 2 }) > calcularAngulo(p, 0, 1, 2));
    assert.ok(calcularAngulo(p, 0, 1, 2, { escalaX: 2 }) > calcularAngulo(p, 0, 1, 2));
    // Declara ou atualiza os dados usados por este trecho: const s = processarQuadro(criarSessaoExercicio(), { points: pose(120) }, cfg(), 1000);
    const s = processarQuadro(criarSessaoExercicio(), { points: pose(120) }, cfg(), 1000);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.diagnostico.modoAngulo, '2d');
    assert.equal(s.diagnostico.modoAngulo, '2d');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('confirmação é por 200 ms, ignora timestamps duplicados e fora de ordem', () => {
test('confirmação é por 200 ms, ignora timestamps duplicados e fora de ordem', () => {
    // Declara ou atualiza os dados usados por este trecho: let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, pose(160), cfg(), 1199);
    s = processarQuadro(s, pose(160), cfg(), 1199);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.estadoMovimento, 'AGUARDANDO');
    assert.equal(s.estadoMovimento, 'AGUARDANDO');
    // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, pose(160), cfg(), 1200);
    s = processarQuadro(s, pose(160), cfg(), 1200);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.estadoMovimento, 'INICIO');
    assert.equal(s.estadoMovimento, 'INICIO');
    // Declara ou atualiza os dados usados por este trecho: const antes = s.ultimoQuadroRecebidoMs;
    const antes = s.ultimoQuadroRecebidoMs;
    // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, pose(60), cfg(), 1100);
    s = processarQuadro(s, pose(60), cfg(), 1100);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.ultimoQuadroRecebidoMs, antes);
    assert.equal(s.ultimoQuadroRecebidoMs, antes);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticaoContada, false);
    assert.equal(s.repeticaoContada, false);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('mesmo movimento conta uma vez a 10, 20 e 30 FPS', () => {
test('mesmo movimento conta uma vez a 10, 20 e 30 FPS', () => {
    // Repete este bloco conforme a condição indicada: for (const fps of [10, 20, 30]) {
    for (const fps of [10, 20, 30]) {
        // Declara ou atualiza os dados usados por este trecho: let s = criarSessaoExercicio(), eventos = 0;
        let s = criarSessaoExercicio(), eventos = 0;
        // Repete este bloco conforme a condição indicada: for (let t = 0; t < 4500; t += 1000 / fps) {
        for (let t = 0; t < 4500; t += 1000 / fps) {
            // Declara ou atualiza os dados usados por este trecho: const a = t < 600 ? 160 : t < 1800 ? 160 - 100 * (t - 600) / 1200
            const a = t < 600 ? 160 : t < 1800 ? 160 - 100 * (t - 600) / 1200
                // Continua a instrução iniciada nas linhas anteriores: : t < 2400 ? 60 : t < 3600 ? 60 + 100 * (t - 2400) / 1200 : 160;
                : t < 2400 ? 60 : t < 3600 ? 60 + 100 * (t - 2400) / 1200 : 160;
            // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, pose(a), cfg(), Math.round(1000 + t));
            s = processarQuadro(s, pose(a), cfg(), Math.round(1000 + t));
            // Controla este caminho condicional: if (s.repeticaoContada) eventos++;
            if (s.repeticaoContada) eventos++;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(eventos, 1, `fps=${fps}`);
        assert.equal(eventos, 1, `fps=${fps}`);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesIncorretasTotal, 0);
        assert.equal(s.repeticoesIncorretasTotal, 0);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesDetalhadas.length, 1);
        assert.equal(s.repeticoesDetalhadas.length, 1);
        // Continua a instrução iniciada nas linhas anteriores: assert.ok(s.qualidadeUltima.nota >= 0 && s.qualidadeUltima.nota <= 100);
        assert.ok(s.qualidadeUltima.nota >= 0 && s.qualidadeUltima.nota <= 100);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('intervalos de câmera não confirmam um alvo nem concluem repetição', () => {
test('intervalos de câmera não confirmam um alvo nem concluem repetição', () => {
    // Declara ou atualiza os dados usados por este trecho: let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, pose(160), cfg(), 5000);
    s = processarQuadro(s, pose(160), cfg(), 5000);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.estadoMovimento, 'AGUARDANDO');
    assert.equal(s.estadoMovimento, 'AGUARDANDO');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesCorretasTotal, 0);
    assert.equal(s.repeticoesCorretasTotal, 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('pontos de baixa confiança podem ser desenhados brevemente mas não validam movimento', () => {
test('pontos de baixa confiança podem ser desenhados brevemente mas não validam movimento', () => {
    // Declara ou atualiza os dados usados por este trecho: const a = filtrarLandmarks(pose(160), null, 1000);
    const a = filtrarLandmarks(pose(160), null, 1000);
    // Declara ou atualiza os dados usados por este trecho: const b = filtrarLandmarks(pose(60, 0.1), a.estado, 1050);
    const b = filtrarLandmarks(pose(60, 0.1), a.estado, 1050);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(b.pontos[16].predito, true);
    assert.equal(b.pontos[16].predito, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(b.pontos[16].visibility, 0);
    assert.equal(b.pontos[16].visibility, 0);
    // Declara ou atualiza os dados usados por este trecho: let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    let s = processarQuadro(criarSessaoExercicio(), pose(160), cfg(), 1000);
    // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, pose(60, 0.1), cfg(), 1100);
    s = processarQuadro(s, pose(60, 0.1), cfg(), 1100);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.anguloAtual, null);
    assert.equal(s.anguloAtual, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesIncorretasTotal, 0);
    assert.equal(s.repeticoesIncorretasTotal, 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('o modo 3D fica fixo durante a execução, sem contar usando fallback 2D', () => {
test('o modo 3D fica fixo durante a execução, sem contar usando fallback 2D', () => {
    // Declara ou atualiza os dados usados por este trecho: const p = pose(160);
    const p = pose(160);
    // Declara ou atualiza os dados usados por este trecho: let s = processarQuadro(criarSessaoExercicio(), { points: p, worldLandmarks: p }, cfg(), 1000);
    let s = processarQuadro(criarSessaoExercicio(), { points: p, worldLandmarks: p }, cfg(), 1000);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.modoAngulo, '3d');
    assert.equal(s.modoAngulo, '3d');
    // Atribui o valor calculado a partir desta expressão: s = processarQuadro(s, { points: p }, cfg(), 1100);
    s = processarQuadro(s, { points: p }, cfg(), 1100);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.anguloAtual, null);
    assert.equal(s.anguloAtual, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.modoAngulo, '3d');
    assert.equal(s.modoAngulo, '3d');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('lado prescrito não troca por confiança e modo automático fica bloqueado durante a repetição', () => {
test('lado prescrito não troca por confiança e modo automático fica bloqueado durante a repetição', () => {
    // Declara ou atualiza os dados usados por este trecho: const p = pose(160, 0.1);
    const p = pose(160, 0.1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(escolherArticulacao(p, cfg()), 14);
    assert.equal(escolherArticulacao(p, cfg()), 14);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' })), 13);
    assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' })), 13);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' }), 14, true), 14);
    assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' }), 14, true), 14);
    // Atribui o valor calculado a partir desta expressão: p[16].visibility = 1;
    p[16].visibility = 1;
    // Atribui o valor calculado a partir desta expressão: p[16].x = 1.2;
    p[16].x = 1.2;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' })), 13);
    assert.equal(escolherArticulacao(p, cfg({ lado: 'auto' })), 13);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('bilateral exige os dois lados visíveis, sem aprovar só um braço', () => {
test('bilateral exige os dois lados visíveis, sem aprovar só um braço', () => {
    // Declara ou atualiza os dados usados por este trecho: const p = pose(160);
    const p = pose(160);
    // Atribui o valor calculado a partir desta expressão: p[15].visibility = 0.1;
    p[15].visibility = 0.1;
    // Declara ou atualiza os dados usados por este trecho: const s = processarQuadro(criarSessaoExercicio(), p, cfg({ lado: 'bilateral' }), 1000);
    const s = processarQuadro(criarSessaoExercicio(), p, cfg({ lado: 'bilateral' }), 1000);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.anguloAtual, null);
    assert.equal(s.anguloAtual, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesCorretasTotal, 0);
    assert.equal(s.repeticoesCorretasTotal, 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('preparação exige um segundo estável e usa luminosidade medida', () => {
test('preparação exige um segundo estável e usa luminosidade medida', () => {
    // Declara ou atualiza os dados usados por este trecho: let e = {};
    let e = {};
    // Repete este bloco conforme a condição indicada: for (let t = 0; t <= 1000; t += 100) e = avaliarEnquadramento(pose(160), cfg(), { brightness: 0.5 },
    for (let t = 0; t <= 1000; t += 100) e = avaliarEnquadramento(pose(160), cfg(), { brightness: 0.5 }, e, t);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(e.pronto, true);
    assert.equal(e.pronto, true);
    // Atribui o valor calculado a partir desta expressão: e = avaliarEnquadramento(pose(160), cfg(), { brightness: 0.05 }, e, 1100);
    e = avaliarEnquadramento(pose(160), cfg(), { brightness: 0.05 }, e, 1100);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(e.pronto, false);
    assert.equal(e.pronto, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.match(e.mensagem, /iluminação/);
    assert.match(e.mensagem, /iluminação/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('preparação usa os alvos prescritos sem adaptar amplitude', () => {
test('preparação usa os alvos prescritos sem adaptar amplitude', () => {
    // Declara ou atualiza os dados usados por este trecho: const c = cfg();
    const c = cfg();
    // Declara ou atualiza os dados usados por este trecho: const original = structuredClone(c);
    const original = structuredClone(c);
    // Declara ou atualiza os dados usados por este trecho: let s = criarSessaoExercicio({ preparar: true });
    let s = criarSessaoExercicio({ preparar: true });
    // Repete este bloco conforme a condição indicada: for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(100), c, t);
    for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(100), c, t);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.preparacao.pronto, true);
    assert.equal(s.preparacao.pronto, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(Object.hasOwn(s, 'calibracao'), false);
    assert.equal(Object.hasOwn(s, 'calibracao'), false);
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(c, original);
    assert.deepEqual(c, original);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('nenhuma repetição é contada no enquadramento e começo é direto', () => {
test('nenhuma repetição é contada no enquadramento e começo é direto', () => {
    // Declara ou atualiza os dados usados por este trecho: let s = criarSessaoExercicio({ preparar: true });
    let s = criarSessaoExercicio({ preparar: true });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(iniciarExecucao(s).fasePreparacao, 'enquadramento');
    assert.equal(iniciarExecucao(s).fasePreparacao, 'enquadramento');
    // Repete este bloco conforme a condição indicada: for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(160), cfg(), t);
    for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(160), cfg(), t);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesCorretasTotal, 0);
    assert.equal(s.repeticoesCorretasTotal, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.preparacao.pronto, true);
    assert.equal(s.preparacao.pronto, true);
    // Atribui o valor calculado a partir desta expressão: s = iniciarExecucao(s);
    s = iniciarExecucao(s);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.fasePreparacao, 'execucao');
    assert.equal(s.fasePreparacao, 'execucao');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('pausa apaga permanência e preserva repetições completas', () => {
test('pausa apaga permanência e preserva repetições completas', () => {
    // Declara ou atualiza os dados usados por este trecho: const s = resetarMovimento({ ...criarSessaoExercicio({ preparar: true }),
    const s = resetarMovimento({ ...criarSessaoExercicio({ preparar: true }),
        // Continua a instrução iniciada nas linhas anteriores: repeticoesCorretasTotal: 3, alvoDesdeMs: 1000, medicao: { finalMs: 1100 } });
        repeticoesCorretasTotal: 3, alvoDesdeMs: 1000, medicao: { finalMs: 1100 } });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.alvoDesdeMs, null);
    assert.equal(s.alvoDesdeMs, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.medicao, null);
    assert.equal(s.medicao, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.preparacao.pronto, false);
    assert.equal(s.preparacao.pronto, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.repeticoesCorretasTotal, 3);
    assert.equal(s.repeticoesCorretasTotal, 3);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('amplitude estreita continua usando o alvo prescrito sem etapa de ajuste', () => {
test('amplitude estreita continua usando o alvo prescrito sem etapa de ajuste', () => {
    // Declara ou atualiza os dados usados por este trecho: const c = cfg({ angulo_final: 139 });
    const c = cfg({ angulo_final: 139 });
    // Declara ou atualiza os dados usados por este trecho: let s = criarSessaoExercicio({ preparar: true });
    let s = criarSessaoExercicio({ preparar: true });
    // Repete este bloco conforme a condição indicada: for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(160), c, t);
    for (let t = 1000; t <= 2200; t += 100) s = processarQuadro(s, pose(160), c, t);
    // Atribui o valor calculado a partir desta expressão: s = iniciarExecucao(s);
    s = iniciarExecucao(s);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(s.fasePreparacao, 'execucao');
    assert.equal(s.fasePreparacao, 'execucao');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(c.anguloFinal, 139);
    assert.equal(c.anguloFinal, 139);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(Object.hasOwn(s, 'calibracao'), false);
    assert.equal(Object.hasOwn(s, 'calibracao'), false);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('qualidade não atribui nota a postura sem dados; alerta de fadiga precisa de seis repetições', () => {
test('qualidade não atribui nota a postura sem dados; alerta de fadiga precisa de seis repetições', () => {
    // Declara ou atualiza os dados usados por este trecho: const s = { ...criarSessaoExercicio(), inicioRepeticaoMs: 1000, numeroArticulacaoAtiva: 14,
    const s = { ...criarSessaoExercicio(), inicioRepeticaoMs: 1000, numeroArticulacaoAtiva: 14,
        // Continua a instrução iniciada nas linhas anteriores: medicao: { minimo: 60, maximo: 160, finalMs: 2000, permanenciaFinalMs: 200 } };
        medicao: { minimo: 60, maximo: 160, finalMs: 2000, permanenciaFinalMs: 200 } };
    // Declara ou atualiza os dados usados por este trecho: const d = detalharRepeticao(s, cfg(), 3000, true);
    const d = detalharRepeticao(s, cfg(), 3000, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(d.criterios.postura.pontos, null);
    assert.equal(d.criterios.postura.pontos, null);
    // Declara ou atualiza os dados usados por este trecho: const parcial = detalharRepeticao({ ...s, medicao: { ...s.medicao, posturaAvaliada: true,
    const parcial = detalharRepeticao({ ...s, medicao: { ...s.medicao, posturaAvaliada: true,
        // Continua a instrução iniciada nas linhas anteriores: observadoMs: 1000, posturaObservadaMs: 50, posturaIncorretaMs: 0 } }, cfg(), 3000, true);
        observadoMs: 1000, posturaObservadaMs: 50, posturaIncorretaMs: 0 } }, cfg(), 3000, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(parcial.criterios.postura.pontos, null);
    assert.equal(parcial.criterios.postura.pontos, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(d.tempoIda, 1);
    assert.equal(d.tempoIda, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(d.tempoVolta, 1);
    assert.equal(d.tempoVolta, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumirQualidade(Array(5).fill({ ...d, amplitude: 50 })).fadiga, false);
    assert.equal(resumirQualidade(Array(5).fill({ ...d, amplitude: 50 })).fadiga, false);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resumirQualidade([100, 100, 100, 60, 60, 60].map(amplitude => ({ ...d, amplitude }))).fadiga, tru
    assert.equal(resumirQualidade([100, 100, 100, 60, 60, 60].map(amplitude => ({ ...d, amplitude }))).fadiga, true);
// Fecha a estrutura aberta nas linhas anteriores.
});
