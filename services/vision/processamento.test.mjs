import assert from 'node:assert/strict';
import test from 'node:test';
import { prepararConfiguracao } from './configuracao.js';
import { criarSessaoExercicio, processarQuadro } from './processamento.js';
import { ESTADOS } from './repeticoes.js';

const EXERCICIO = {
    nome: 'Flexão do cotovelo direito',
    numero_articulacao: 14,
    angulo_inicial: 160,
    angulo_final: 60,
    tolerancia: 20,
    series: 1,
    repeticoes: 2,
    tempo_minimo: 0.4,
    tempo_maximo: 10,
};

function poseComAngulo(angulo, config) {
    const pontos = Array.from(
        { length: 33 },
        () => ({ x: 0.5, y: 0.5, visibility: 1 }),
    );
    const radianos = angulo * Math.PI / 180;
    pontos[config.pontoA] = { x: 0.8, y: 0.5, visibility: 1 };
    pontos[config.pontoC] = {
        x: 0.5 + 0.3 * Math.cos(radianos),
        y: 0.5 + 0.3 * Math.sin(radianos),
        visibility: 1,
    };
    return pontos;
}

test('conta somente ciclos completos e avança as séries', () => {
    const config = prepararConfiguracao({ ...EXERCICIO, series: 2 });
    const inicial = poseComAngulo(160, config);
    const final = poseComAngulo(60, config);
    let sessao = criarSessaoExercicio();
    let instante = 1000;
    let eventos = 0;

    function quadros(pose, quantidade) {
        for (let indice = 0; indice < quantidade; indice += 1) {
            sessao = processarQuadro(sessao, pose, config, instante);
            if (sessao.repeticaoContada) eventos += 1;
            instante += 100;
        }
    }

    for (let serie = 0; serie < 2; serie += 1) {
        quadros(inicial, 8);
        for (let repeticao = 0; repeticao < 2; repeticao += 1) {
            quadros(final, 10);
            quadros(inicial, 10);
        }
    }

    assert.equal(sessao.estadoMovimento, ESTADOS.CONCLUIDO);
    assert.equal(sessao.exercicioConcluido, true);
    assert.equal(eventos, 4);
});

test('não conta quando a articulação sai da câmera', () => {
    const config = prepararConfiguracao(EXERCICIO);
    const pose = poseComAngulo(160, config);
    pose[config.pontoC].x = 1.1;
    const sessao = processarQuadro(criarSessaoExercicio(), pose, config, 1000);

    assert.equal(sessao.anguloAtual, null);
    assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.mensagemStatus, 'Articulação fora da câmera');
});

test('marca tentativa rápida demais como incorreta', () => {
    const config = prepararConfiguracao({ ...EXERCICIO, tempo_minimo: 1 });
    const inicial = poseComAngulo(160, config);
    const final = poseComAngulo(60, config);
    let sessao = criarSessaoExercicio();
    let instante = 1000;
    let tentativasIncorretas = 0;

    for (const pose of [
        ...Array(8).fill(inicial),
        ...Array(10).fill(final),
        ...Array(10).fill(inicial),
    ]) {
        sessao = processarQuadro(sessao, pose, config, instante);
        if (sessao.tentativaIncorreta) tentativasIncorretas += 1;
        instante += 20;
    }

    assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(tentativasIncorretas, 1);
    assert.match(sessao.mensagemStatus, /rápido/);
});

test('aceita os campos de ângulo do plano e nome da articulação', () => {
    const config = prepararConfiguracao({
        nome: 'Joelho',
        articulacao: 'Joelho direito',
        angulo_maximo: 160,
        angulo_minimo: 80,
        tolerancia: 15,
        series: 3,
        repeticoes: 10,
    });

    assert.equal(config.numeroArticulacao, 26);
    assert.equal(config.anguloInicial, 160);
    assert.equal(config.anguloFinal, 80);
});

test('rejeita faixas de movimento sobrepostas', () => {
    assert.throws(
        () => prepararConfiguracao({ ...EXERCICIO, angulo_final: 140 }),
        /próximos demais/,
    );
});
