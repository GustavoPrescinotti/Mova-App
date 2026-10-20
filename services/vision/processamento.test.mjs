import assert from 'node:assert/strict';
import test from 'node:test';
import { prepararConfiguracao } from './configuracao.js';
import { criarSessaoExercicio, processarQuadro } from './processamento.js';
import { avaliarPostura, criarReferenciaPostura } from './postura.js';
import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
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

function poseNaPosicao(angulo, config, posicao) {
    const pontos = poseComAngulo(angulo, config);
    if (posicao === POSICOES.DEITADO) {
        pontos[11] = { x: 0.8, y: 0.6, visibility: 1 };
        pontos[23] = { x: 0.6, y: 0.6, visibility: 1 };
        pontos[24] = { x: 0.6, y: 0.5, visibility: 1 };
        pontos[25] = { x: 0.4, y: 0.6, visibility: 1 };
        pontos[26] = { x: 0.4, y: 0.5, visibility: 1 };
    } else {
        pontos[11] = { x: 0.6, y: 0.5, visibility: 1 };
        pontos[23] = { x: 0.6, y: 0.7, visibility: 1 };
        pontos[24] = { x: 0.8, y: 0.7, visibility: 1 };
        pontos[25] = posicao === POSICOES.SENTADO
            ? { x: 0.3, y: 0.75, visibility: 1 }
            : { x: 0.6, y: 0.9, visibility: 1 };
        pontos[26] = posicao === POSICOES.SENTADO
            ? { x: 0.5, y: 0.75, visibility: 1 }
            : { x: 0.8, y: 0.9, visibility: 1 };
    }
    return pontos;
}

test('reconhece as três posições e conclui o exercício em cada uma', () => {
    for (const posicao of [POSICOES.EM_PE, POSICOES.SENTADO, POSICOES.DEITADO]) {
        const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1, posicao });
        assert.equal(config.posicaoEsperada, posicao);
        const inicial = poseNaPosicao(160, config, posicao);
        const final = poseNaPosicao(60, config, posicao);
        assert.equal(detectarPosicaoCorporal(inicial), posicao);

        let sessao = criarSessaoExercicio();
        let instante = 1000;
        let rejeitadas = 0;
        for (const pontos of [
            ...Array(8).fill(inicial),
            ...Array(10).fill(final),
            ...Array(10).fill(inicial),
        ]) {
            sessao = processarQuadro(sessao, pontos, config, instante);
            if (sessao.tentativaIncorreta) rejeitadas += 1;
            instante += 100;
        }
        assert.equal(sessao.posicaoDetectada, posicao);
        assert.equal(sessao.exercicioConcluido, true);
        assert.equal(rejeitadas, 0);
    }
});

test('posição escolhida permite análise quando as pernas não estão visíveis', () => {
    const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1, posicao_corporal: 'decúbito dorsal' });
    assert.equal(config.posicaoEsperada, POSICOES.DEITADO);
    const inicial = poseNaPosicao(160, config, POSICOES.DEITADO);
    const final = poseNaPosicao(60, config, POSICOES.DEITADO);
    for (const pontos of [inicial, final]) {
        pontos[25].visibility = 0.1;
        pontos[26].visibility = 0.1;
        assert.equal(detectarPosicaoCorporal(pontos), null);
    }

    let sessao = criarSessaoExercicio();
    let instante = 1000;
    for (const pontos of [
        ...Array(8).fill(inicial),
        ...Array(10).fill(final),
        ...Array(10).fill(inicial),
    ]) {
        sessao = processarQuadro(sessao, pontos, config, instante);
        instante += 100;
    }
    assert.equal(sessao.posicaoDetectada, null);
    assert.equal(sessao.exercicioConcluido, true);
});

test('a posição estimada exige quatro quadros e desaparece quando o corpo sai do enquadramento', () => {
    const config = prepararConfiguracao(EXERCICIO);
    const emPe = poseNaPosicao(160, config, POSICOES.EM_PE);
    let sessao = criarSessaoExercicio();
    for (let quadro = 0; quadro < 3; quadro += 1) {
        sessao = processarQuadro(sessao, emPe, config, 1000 + quadro * 100);
    }
    assert.equal(sessao.posicaoDetectada, null);
    sessao = processarQuadro(sessao, emPe, config, 1300);
    assert.equal(sessao.posicaoDetectada, POSICOES.EM_PE);
    sessao = processarQuadro(sessao, [], config, 2400);
    assert.equal(sessao.posicaoDetectada, null);
});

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
    assert.equal(sessao.repeticoesCorretasTotal, 4);
    assert.equal(sessao.repeticoesIncorretasTotal, 0);
});

test('não conta quando a articulação sai da câmera', () => {
    const config = prepararConfiguracao(EXERCICIO);
    const pose = poseComAngulo(160, config);
    pose[config.pontoC].x = 1.1;
    const sessao = processarQuadro(criarSessaoExercicio(), pose, config, 1000);

    assert.equal(sessao.anguloAtual, null);
    assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.repeticoesCorretasTotal, 0);
    assert.equal(sessao.repeticoesIncorretasTotal, 0);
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
    assert.equal(sessao.repeticoesCorretasTotal, 0);
    assert.equal(sessao.repeticoesIncorretasTotal, 1);
    assert.match(sessao.mensagemStatus, /rápido/);
});

test('registra como incorreta a volta antes da posição final', () => {
    const config = prepararConfiguracao(EXERCICIO);
    let sessao = criarSessaoExercicio();
    let instante = 1000;
    let incorretas = 0;
    for (const pose of [
        ...Array(8).fill(poseComAngulo(160, config)),
        ...Array(10).fill(poseComAngulo(105, config)),
        ...Array(12).fill(poseComAngulo(160, config)),
    ]) {
        sessao = processarQuadro(sessao, pose, config, instante);
        if (sessao.tentativaIncorreta) incorretas += 1;
        instante += 100;
    }

    assert.equal(incorretas, 1);
    assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.repeticoesCorretasTotal, 0);
    assert.equal(sessao.repeticoesIncorretasTotal, 1);
    assert.match(sessao.mensagemStatus, /incompleto/);
});

test('acumula corretas e incorretas sem duplicar eventos entre quadros', () => {
    const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1 });
    const inicial = poseComAngulo(160, config);
    const intermediaria = poseComAngulo(105, config);
    const final = poseComAngulo(60, config);
    let sessao = criarSessaoExercicio();
    let instante = 1000;
    let eventosCorretos = 0;
    let eventosIncorretos = 0;

    for (const pose of [
        ...Array(8).fill(inicial),
        ...Array(10).fill(intermediaria),
        ...Array(12).fill(inicial),
        ...Array(8).fill(inicial),
        ...Array(10).fill(final),
        ...Array(10).fill(inicial),
        ...Array(10).fill(inicial),
    ]) {
        sessao = processarQuadro(sessao, pose, config, instante);
        if (sessao.repeticaoContada) eventosCorretos += 1;
        if (sessao.tentativaIncorreta) eventosIncorretos += 1;
        instante += 100;
    }

    assert.equal(eventosCorretos, 1);
    assert.equal(eventosIncorretos, 1);
    assert.equal(sessao.repeticoesCorretasTotal, 1);
    assert.equal(sessao.repeticoesIncorretasTotal, 1);
    assert.equal(sessao.exercicioConcluido, true);
});

test('orienta e rejeita compensação persistente do tronco no exercício de cotovelo', () => {
    const config = prepararConfiguracao(EXERCICIO);
    const pose = (angulo, inclinar = false) => {
        const pontos = poseComAngulo(angulo, config);
        pontos[12] = { x: inclinar ? 0.95 : 0.8, y: 0.5, visibility: 1 };
        pontos[24] = { x: 0.8, y: 0.85, visibility: 1 };
        pontos[11] = { x: 0.3, y: 0.5, visibility: 1 };
        return pontos;
    };
    let sessao = criarSessaoExercicio();
    let instante = 1000;
    let avisoVisto = false;
    let incorretas = 0;
    for (const pontos of [
        ...Array(8).fill(pose(160)),
        ...Array(10).fill(pose(60, true)),
        ...Array(10).fill(pose(160)),
    ]) {
        sessao = processarQuadro(sessao, pontos, config, instante);
        if (/tronco estável/.test(sessao.mensagemStatus)) avisoVisto = true;
        if (sessao.tentativaIncorreta) incorretas += 1;
        instante += 100;
    }

    assert.equal(avisoVisto, true);
    assert.equal(incorretas, 1);
    assert.equal(sessao.repeticoesRealizadas, 0);
});

test('detecta ombro elevado e ignora pontos sem visibilidade suficiente', () => {
    const config = prepararConfiguracao(EXERCICIO);
    const base = poseComAngulo(160, config);
    base[12] = { x: 0.8, y: 0.5, visibility: 1 };
    base[24] = { x: 0.8, y: 0.85, visibility: 1 };
    base[11] = { x: 0.3, y: 0.5, visibility: 1 };
    const referencia = criarReferenciaPostura(base, config.numeroArticulacao);
    const ombroElevado = structuredClone(base);
    ombroElevado[12].y = 0.35;

    assert.match(avaliarPostura(ombroElevado, referencia), /levantar o ombro/);
    const referenciaDeitado = criarReferenciaPostura(base, config.numeroArticulacao, POSICOES.DEITADO);
    assert.equal(avaliarPostura(ombroElevado, referenciaDeitado), null);
    ombroElevado[12].visibility = 0.2;
    assert.equal(avaliarPostura(ombroElevado, referencia), null);
});

test('rejeita movimento no sentido oposto ao alvo', () => {
    const config = prepararConfiguracao({
        ...EXERCICIO,
        angulo_inicial: 90,
        angulo_final: 30,
        tolerancia: 10,
    });
    let sessao = criarSessaoExercicio();
    let instante = 1000;
    let incorretas = 0;
    for (const pontos of [
        ...Array(8).fill(poseComAngulo(90, config)),
        ...Array(10).fill(poseComAngulo(145, config)),
    ]) {
        sessao = processarQuadro(sessao, pontos, config, instante);
        if (sessao.tentativaIncorreta) incorretas += 1;
        instante += 100;
    }
    assert.equal(incorretas, 1);
    assert.match(sessao.mensagemStatus, /sentido oposto/);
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
