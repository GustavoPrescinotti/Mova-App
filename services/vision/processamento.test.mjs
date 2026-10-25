// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import { prepararConfiguracao } from './configuracao.js';
import { prepararConfiguracao } from './configuracao.js';
// Importa os módulos ou valores indicados: import { criarSessaoExercicio, processarQuadro } from './processamento.js';
import { criarSessaoExercicio, processarQuadro } from './processamento.js';
// Importa os módulos ou valores indicados: import { avaliarPostura, criarReferenciaPostura } from './postura.js';
import { avaliarPostura, criarReferenciaPostura } from './postura.js';
// Importa os módulos ou valores indicados: import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
import { detectarPosicaoCorporal, POSICOES } from './posicoes.js';
// Importa os módulos ou valores indicados: import { ESTADOS } from './repeticoes.js';
import { ESTADOS } from './repeticoes.js';

// Declara ou atualiza os dados usados por este trecho: const EXERCICIO = {
const EXERCICIO = {
    // Continua a instrução iniciada nas linhas anteriores: nome: 'Flexão do cotovelo direito',
    nome: 'Flexão do cotovelo direito',
    // Continua a instrução iniciada nas linhas anteriores: numero_articulacao: 14,
    numero_articulacao: 14,
    // Continua a instrução iniciada nas linhas anteriores: angulo_inicial: 160,
    angulo_inicial: 160,
    // Continua a instrução iniciada nas linhas anteriores: angulo_final: 60,
    angulo_final: 60,
    // Continua a instrução iniciada nas linhas anteriores: tolerancia: 20,
    tolerancia: 20,
    // Continua a instrução iniciada nas linhas anteriores: series: 1,
    series: 1,
    // Continua a instrução iniciada nas linhas anteriores: repeticoes: 2,
    repeticoes: 2,
    // Continua a instrução iniciada nas linhas anteriores: tempo_minimo: 0.4,
    tempo_minimo: 0.4,
    // Continua a instrução iniciada nas linhas anteriores: tempo_maximo: 10,
    tempo_maximo: 10,
// Fecha a estrutura aberta nas linhas anteriores.
};

// Define uma função para agrupar este comportamento: function poseComAngulo(angulo, config) {
function poseComAngulo(angulo, config) {
    // Declara ou atualiza os dados usados por este trecho: const pontos = Array.from(
    const pontos = Array.from(
        // Abre ou continua uma estrutura de dados ou chamada: { length: 33 },
        { length: 33 },
        // Abre ou continua uma estrutura de dados ou chamada: () => ({ x: 0.5, y: 0.5, visibility: 1 }),
        () => ({ x: 0.5, y: 0.5, visibility: 1 }),
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Declara ou atualiza os dados usados por este trecho: const radianos = angulo * Math.PI / 180;
    const radianos = angulo * Math.PI / 180;
    // Atribui o valor calculado a partir desta expressão: pontos[config.pontoA] = { x: 0.8, y: 0.5, visibility: 1 };
    pontos[config.pontoA] = { x: 0.8, y: 0.5, visibility: 1 };
    // Atribui o valor calculado a partir desta expressão: pontos[config.pontoC] = {
    pontos[config.pontoC] = {
        // Continua a instrução iniciada nas linhas anteriores: x: 0.5 + 0.3 * Math.cos(radianos),
        x: 0.5 + 0.3 * Math.cos(radianos),
        // Continua a instrução iniciada nas linhas anteriores: y: 0.5 + 0.3 * Math.sin(radianos),
        y: 0.5 + 0.3 * Math.sin(radianos),
        // Continua a instrução iniciada nas linhas anteriores: visibility: 1,
        visibility: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Devolve o resultado desta função: return pontos;
    return pontos;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function poseNaPosicao(angulo, config, posicao) {
function poseNaPosicao(angulo, config, posicao) {
    // Declara ou atualiza os dados usados por este trecho: const pontos = poseComAngulo(angulo, config);
    const pontos = poseComAngulo(angulo, config);
    // Controla este caminho condicional: if (posicao === POSICOES.DEITADO) {
    if (posicao === POSICOES.DEITADO) {
        // Atribui o valor calculado a partir desta expressão: pontos[11] = { x: 0.8, y: 0.6, visibility: 1 };
        pontos[11] = { x: 0.8, y: 0.6, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[23] = { x: 0.6, y: 0.6, visibility: 1 };
        pontos[23] = { x: 0.6, y: 0.6, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[24] = { x: 0.6, y: 0.5, visibility: 1 };
        pontos[24] = { x: 0.6, y: 0.5, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[25] = { x: 0.4, y: 0.6, visibility: 1 };
        pontos[25] = { x: 0.4, y: 0.6, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[26] = { x: 0.4, y: 0.5, visibility: 1 };
        pontos[26] = { x: 0.4, y: 0.5, visibility: 1 };
    // Continua a instrução iniciada nas linhas anteriores: } else {
    } else {
        // Atribui o valor calculado a partir desta expressão: pontos[11] = { x: 0.6, y: 0.5, visibility: 1 };
        pontos[11] = { x: 0.6, y: 0.5, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[23] = { x: 0.6, y: 0.7, visibility: 1 };
        pontos[23] = { x: 0.6, y: 0.7, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[24] = { x: 0.8, y: 0.7, visibility: 1 };
        pontos[24] = { x: 0.8, y: 0.7, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[25] = posicao === POSICOES.SENTADO
        pontos[25] = posicao === POSICOES.SENTADO
            // Continua a instrução iniciada nas linhas anteriores: ? { x: 0.3, y: 0.75, visibility: 1 }
            ? { x: 0.3, y: 0.75, visibility: 1 }
            // Continua a instrução iniciada nas linhas anteriores: : { x: 0.6, y: 0.9, visibility: 1 };
            : { x: 0.6, y: 0.9, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[26] = posicao === POSICOES.SENTADO
        pontos[26] = posicao === POSICOES.SENTADO
            // Continua a instrução iniciada nas linhas anteriores: ? { x: 0.5, y: 0.75, visibility: 1 }
            ? { x: 0.5, y: 0.75, visibility: 1 }
            // Continua a instrução iniciada nas linhas anteriores: : { x: 0.8, y: 0.9, visibility: 1 };
            : { x: 0.8, y: 0.9, visibility: 1 };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return pontos;
    return pontos;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Continua a instrução iniciada nas linhas anteriores: test('reconhece as três posições e conclui o exercício em cada uma', () => {
test('reconhece as três posições e conclui o exercício em cada uma', () => {
    // Repete este bloco conforme a condição indicada: for (const posicao of [POSICOES.EM_PE, POSICOES.SENTADO, POSICOES.DEITADO]) {
    for (const posicao of [POSICOES.EM_PE, POSICOES.SENTADO, POSICOES.DEITADO]) {
        // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1, posicao });
        const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1, posicao });
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.posicaoEsperada, posicao);
        assert.equal(config.posicaoEsperada, posicao);
        // Declara ou atualiza os dados usados por este trecho: const inicial = poseNaPosicao(160, config, posicao);
        const inicial = poseNaPosicao(160, config, posicao);
        // Declara ou atualiza os dados usados por este trecho: const final = poseNaPosicao(60, config, posicao);
        const final = poseNaPosicao(60, config, posicao);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(detectarPosicaoCorporal(inicial), posicao);
        assert.equal(detectarPosicaoCorporal(inicial), posicao);

        // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
        let sessao = criarSessaoExercicio();
        // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
        let instante = 1000;
        // Declara ou atualiza os dados usados por este trecho: let rejeitadas = 0;
        let rejeitadas = 0;
        // Repete este bloco conforme a condição indicada: for (const pontos of [
        for (const pontos of [
            // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(inicial),
            ...Array(8).fill(inicial),
            // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(final),
            ...Array(10).fill(final),
            // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(inicial),
            ...Array(10).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ]) {
        ]) {
            // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pontos, config, instante);
            sessao = processarQuadro(sessao, pontos, config, instante);
            // Controla este caminho condicional: if (sessao.tentativaIncorreta) rejeitadas += 1;
            if (sessao.tentativaIncorreta) rejeitadas += 1;
            // Atribui o valor calculado a partir desta expressão: instante += 100;
            instante += 100;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.posicaoDetectada, posicao);
        assert.equal(sessao.posicaoDetectada, posicao);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.exercicioConcluido, true);
        assert.equal(sessao.exercicioConcluido, true);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(rejeitadas, 0);
        assert.equal(rejeitadas, 0);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('posição escolhida permite análise quando as pernas não estão visíveis', () => {
test('posição escolhida permite análise quando as pernas não estão visíveis', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1, posicao_corporal: 'decúbito dorsal' })
    const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1, posicao_corporal: 'decúbito dorsal' });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.posicaoEsperada, POSICOES.DEITADO);
    assert.equal(config.posicaoEsperada, POSICOES.DEITADO);
    // Declara ou atualiza os dados usados por este trecho: const inicial = poseNaPosicao(160, config, POSICOES.DEITADO);
    const inicial = poseNaPosicao(160, config, POSICOES.DEITADO);
    // Declara ou atualiza os dados usados por este trecho: const final = poseNaPosicao(60, config, POSICOES.DEITADO);
    const final = poseNaPosicao(60, config, POSICOES.DEITADO);
    // Repete este bloco conforme a condição indicada: for (const pontos of [inicial, final]) {
    for (const pontos of [inicial, final]) {
        // Atribui o valor calculado a partir desta expressão: pontos[25].visibility = 0.1;
        pontos[25].visibility = 0.1;
        // Atribui o valor calculado a partir desta expressão: pontos[26].visibility = 0.1;
        pontos[26].visibility = 0.1;
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(detectarPosicaoCorporal(pontos), null);
        assert.equal(detectarPosicaoCorporal(pontos), null);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Repete este bloco conforme a condição indicada: for (const pontos of [
    for (const pontos of [
        // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(inicial),
        ...Array(8).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(final),
        ...Array(10).fill(final),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(inicial),
        ...Array(10).fill(inicial),
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pontos, config, instante);
        sessao = processarQuadro(sessao, pontos, config, instante);
        // Atribui o valor calculado a partir desta expressão: instante += 100;
        instante += 100;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.posicaoDetectada, null);
    assert.equal(sessao.posicaoDetectada, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.exercicioConcluido, true);
    assert.equal(sessao.exercicioConcluido, true);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('a posição estimada exige 300 ms e desaparece quando o corpo sai do enquadramento', () => {
test('a posição estimada exige 300 ms e desaparece quando o corpo sai do enquadramento', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao(EXERCICIO);
    const config = prepararConfiguracao(EXERCICIO);
    // Declara ou atualiza os dados usados por este trecho: const emPe = poseNaPosicao(160, config, POSICOES.EM_PE);
    const emPe = poseNaPosicao(160, config, POSICOES.EM_PE);
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Repete este bloco conforme a condição indicada: for (let quadro = 0; quadro < 3; quadro += 1) {
    for (let quadro = 0; quadro < 3; quadro += 1) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, emPe, config, 1000 + quadro * 100);
        sessao = processarQuadro(sessao, emPe, config, 1000 + quadro * 100);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.posicaoDetectada, null);
    assert.equal(sessao.posicaoDetectada, null);
    // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, emPe, config, 1300);
    sessao = processarQuadro(sessao, emPe, config, 1300);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.posicaoDetectada, POSICOES.EM_PE);
    assert.equal(sessao.posicaoDetectada, POSICOES.EM_PE);
    // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, [], config, 2400);
    sessao = processarQuadro(sessao, [], config, 2400);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.posicaoDetectada, null);
    assert.equal(sessao.posicaoDetectada, null);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('conta somente ciclos completos e avança as séries', () => {
test('conta somente ciclos completos e avança as séries', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({ ...EXERCICIO, series: 2 });
    const config = prepararConfiguracao({ ...EXERCICIO, series: 2 });
    // Declara ou atualiza os dados usados por este trecho: const inicial = poseComAngulo(160, config);
    const inicial = poseComAngulo(160, config);
    // Declara ou atualiza os dados usados por este trecho: const final = poseComAngulo(60, config);
    const final = poseComAngulo(60, config);
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Declara ou atualiza os dados usados por este trecho: let eventos = 0;
    let eventos = 0;

    // Define uma função para agrupar este comportamento: function quadros(pose, quantidade) {
    function quadros(pose, quantidade) {
        // Repete este bloco conforme a condição indicada: for (let indice = 0; indice < quantidade; indice += 1) {
        for (let indice = 0; indice < quantidade; indice += 1) {
            // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pose, config, instante);
            sessao = processarQuadro(sessao, pose, config, instante);
            // Controla este caminho condicional: if (sessao.repeticaoContada) eventos += 1;
            if (sessao.repeticaoContada) eventos += 1;
            // Atribui o valor calculado a partir desta expressão: instante += 100;
            instante += 100;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Repete este bloco conforme a condição indicada: for (let serie = 0; serie < 2; serie += 1) {
    for (let serie = 0; serie < 2; serie += 1) {
        // Continua a instrução iniciada nas linhas anteriores: quadros(inicial, 8);
        quadros(inicial, 8);
        // Repete este bloco conforme a condição indicada: for (let repeticao = 0; repeticao < 2; repeticao += 1) {
        for (let repeticao = 0; repeticao < 2; repeticao += 1) {
            // Continua a instrução iniciada nas linhas anteriores: quadros(final, 10);
            quadros(final, 10);
            // Continua a instrução iniciada nas linhas anteriores: quadros(inicial, 10);
            quadros(inicial, 10);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.estadoMovimento, ESTADOS.CONCLUIDO);
    assert.equal(sessao.estadoMovimento, ESTADOS.CONCLUIDO);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.exercicioConcluido, true);
    assert.equal(sessao.exercicioConcluido, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(eventos, 4);
    assert.equal(eventos, 4);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesCorretasTotal, 4);
    assert.equal(sessao.repeticoesCorretasTotal, 4);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesIncorretasTotal, 0);
    assert.equal(sessao.repeticoesIncorretasTotal, 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('não conta quando a articulação sai da câmera', () => {
test('não conta quando a articulação sai da câmera', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao(EXERCICIO);
    const config = prepararConfiguracao(EXERCICIO);
    // Declara ou atualiza os dados usados por este trecho: const pose = poseComAngulo(160, config);
    const pose = poseComAngulo(160, config);
    // Atribui o valor calculado a partir desta expressão: pose[config.pontoC].x = 1.1;
    pose[config.pontoC].x = 1.1;
    // Declara ou atualiza os dados usados por este trecho: const sessao = processarQuadro(criarSessaoExercicio(), pose, config, 1000);
    const sessao = processarQuadro(criarSessaoExercicio(), pose, config, 1000);

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.anguloAtual, null);
    assert.equal(sessao.anguloAtual, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.repeticoesRealizadas, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesCorretasTotal, 0);
    assert.equal(sessao.repeticoesCorretasTotal, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesIncorretasTotal, 0);
    assert.equal(sessao.repeticoesIncorretasTotal, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.mensagemStatus, 'Articulação fora da câmera');
    assert.equal(sessao.mensagemStatus, 'Articulação fora da câmera');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('marca tentativa rápida demais como incorreta', () => {
test('marca tentativa rápida demais como incorreta', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({ ...EXERCICIO, tempo_minimo: 1 });
    const config = prepararConfiguracao({ ...EXERCICIO, tempo_minimo: 1 });
    // Declara ou atualiza os dados usados por este trecho: const inicial = poseComAngulo(160, config);
    const inicial = poseComAngulo(160, config);
    // Declara ou atualiza os dados usados por este trecho: const final = poseComAngulo(60, config);
    const final = poseComAngulo(60, config);
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Declara ou atualiza os dados usados por este trecho: let tentativasIncorretas = 0;
    let tentativasIncorretas = 0;

    // Repete este bloco conforme a condição indicada: for (const pose of [
    for (const pose of [
        // Continua a instrução iniciada nas linhas anteriores: ...Array(20).fill(inicial),
        ...Array(20).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(20).fill(final),
        ...Array(20).fill(final),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(20).fill(inicial),
        ...Array(20).fill(inicial),
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pose, config, instante);
        sessao = processarQuadro(sessao, pose, config, instante);
        // Controla este caminho condicional: if (sessao.tentativaIncorreta) tentativasIncorretas += 1;
        if (sessao.tentativaIncorreta) tentativasIncorretas += 1;
        // Atribui o valor calculado a partir desta expressão: instante += 20;
        instante += 20;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.repeticoesRealizadas, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(tentativasIncorretas, 1);
    assert.equal(tentativasIncorretas, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesCorretasTotal, 0);
    assert.equal(sessao.repeticoesCorretasTotal, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesIncorretasTotal, 1);
    assert.equal(sessao.repeticoesIncorretasTotal, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.match(sessao.mensagemStatus, /rápido/);
    assert.match(sessao.mensagemStatus, /rápido/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('registra como incorreta a volta antes da posição final', () => {
test('registra como incorreta a volta antes da posição final', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao(EXERCICIO);
    const config = prepararConfiguracao(EXERCICIO);
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Declara ou atualiza os dados usados por este trecho: let incorretas = 0;
    let incorretas = 0;
    // Repete este bloco conforme a condição indicada: for (const pose of [
    for (const pose of [
        // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(poseComAngulo(160, config)),
        ...Array(8).fill(poseComAngulo(160, config)),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(poseComAngulo(105, config)),
        ...Array(10).fill(poseComAngulo(105, config)),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(12).fill(poseComAngulo(160, config)),
        ...Array(12).fill(poseComAngulo(160, config)),
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pose, config, instante);
        sessao = processarQuadro(sessao, pose, config, instante);
        // Controla este caminho condicional: if (sessao.tentativaIncorreta) incorretas += 1;
        if (sessao.tentativaIncorreta) incorretas += 1;
        // Atribui o valor calculado a partir desta expressão: instante += 100;
        instante += 100;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(incorretas, 1);
    assert.equal(incorretas, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.repeticoesRealizadas, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesCorretasTotal, 0);
    assert.equal(sessao.repeticoesCorretasTotal, 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesIncorretasTotal, 1);
    assert.equal(sessao.repeticoesIncorretasTotal, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.match(sessao.mensagemStatus, /incompleto/);
    assert.match(sessao.mensagemStatus, /incompleto/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('acumula corretas e incorretas sem duplicar eventos entre quadros', () => {
test('acumula corretas e incorretas sem duplicar eventos entre quadros', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1 });
    const config = prepararConfiguracao({ ...EXERCICIO, repeticoes: 1 });
    // Declara ou atualiza os dados usados por este trecho: const inicial = poseComAngulo(160, config);
    const inicial = poseComAngulo(160, config);
    // Declara ou atualiza os dados usados por este trecho: const intermediaria = poseComAngulo(105, config);
    const intermediaria = poseComAngulo(105, config);
    // Declara ou atualiza os dados usados por este trecho: const final = poseComAngulo(60, config);
    const final = poseComAngulo(60, config);
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Declara ou atualiza os dados usados por este trecho: let eventosCorretos = 0;
    let eventosCorretos = 0;
    // Declara ou atualiza os dados usados por este trecho: let eventosIncorretos = 0;
    let eventosIncorretos = 0;

    // Repete este bloco conforme a condição indicada: for (const pose of [
    for (const pose of [
        // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(inicial),
        ...Array(8).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(intermediaria),
        ...Array(10).fill(intermediaria),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(12).fill(inicial),
        ...Array(12).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(inicial),
        ...Array(8).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(final),
        ...Array(10).fill(final),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(inicial),
        ...Array(10).fill(inicial),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(inicial),
        ...Array(10).fill(inicial),
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pose, config, instante);
        sessao = processarQuadro(sessao, pose, config, instante);
        // Controla este caminho condicional: if (sessao.repeticaoContada) eventosCorretos += 1;
        if (sessao.repeticaoContada) eventosCorretos += 1;
        // Controla este caminho condicional: if (sessao.tentativaIncorreta) eventosIncorretos += 1;
        if (sessao.tentativaIncorreta) eventosIncorretos += 1;
        // Atribui o valor calculado a partir desta expressão: instante += 100;
        instante += 100;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(eventosCorretos, 1);
    assert.equal(eventosCorretos, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(eventosIncorretos, 1);
    assert.equal(eventosIncorretos, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesCorretasTotal, 1);
    assert.equal(sessao.repeticoesCorretasTotal, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesIncorretasTotal, 1);
    assert.equal(sessao.repeticoesIncorretasTotal, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.exercicioConcluido, true);
    assert.equal(sessao.exercicioConcluido, true);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('orienta e rejeita compensação persistente do tronco no exercício de cotovelo', () => {
test('orienta e rejeita compensação persistente do tronco no exercício de cotovelo', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao(EXERCICIO);
    const config = prepararConfiguracao(EXERCICIO);
    // Declara ou atualiza os dados usados por este trecho: const pose = (angulo, inclinar = false) => {
    const pose = (angulo, inclinar = false) => {
        // Declara ou atualiza os dados usados por este trecho: const pontos = poseComAngulo(angulo, config);
        const pontos = poseComAngulo(angulo, config);
        // Atribui o valor calculado a partir desta expressão: pontos[12] = { x: inclinar ? 0.95 : 0.8, y: 0.5, visibility: 1 };
        pontos[12] = { x: inclinar ? 0.95 : 0.8, y: 0.5, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[24] = { x: 0.8, y: 0.85, visibility: 1 };
        pontos[24] = { x: 0.8, y: 0.85, visibility: 1 };
        // Atribui o valor calculado a partir desta expressão: pontos[11] = { x: 0.3, y: 0.5, visibility: 1 };
        pontos[11] = { x: 0.3, y: 0.5, visibility: 1 };
        // Devolve o resultado desta função: return pontos;
        return pontos;
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Declara ou atualiza os dados usados por este trecho: let avisoVisto = false;
    let avisoVisto = false;
    // Declara ou atualiza os dados usados por este trecho: let incorretas = 0;
    let incorretas = 0;
    // Repete este bloco conforme a condição indicada: for (const pontos of [
    for (const pontos of [
        // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(pose(160)),
        ...Array(8).fill(pose(160)),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(pose(60, true)),
        ...Array(10).fill(pose(60, true)),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(pose(160)),
        ...Array(10).fill(pose(160)),
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pontos, config, instante);
        sessao = processarQuadro(sessao, pontos, config, instante);
        // Controla este caminho condicional: if (/tronco estável/.test(sessao.mensagemStatus)) avisoVisto = true;
        if (/tronco estável/.test(sessao.mensagemStatus)) avisoVisto = true;
        // Controla este caminho condicional: if (sessao.tentativaIncorreta) incorretas += 1;
        if (sessao.tentativaIncorreta) incorretas += 1;
        // Atribui o valor calculado a partir desta expressão: instante += 100;
        instante += 100;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avisoVisto, true);
    assert.equal(avisoVisto, true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(incorretas, 1);
    assert.equal(incorretas, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(sessao.repeticoesRealizadas, 0);
    assert.equal(sessao.repeticoesRealizadas, 0);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('detecta ombro elevado e ignora pontos sem visibilidade suficiente', () => {
test('detecta ombro elevado e ignora pontos sem visibilidade suficiente', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao(EXERCICIO);
    const config = prepararConfiguracao(EXERCICIO);
    // Declara ou atualiza os dados usados por este trecho: const base = poseComAngulo(160, config);
    const base = poseComAngulo(160, config);
    // Atribui o valor calculado a partir desta expressão: base[12] = { x: 0.8, y: 0.5, visibility: 1 };
    base[12] = { x: 0.8, y: 0.5, visibility: 1 };
    // Atribui o valor calculado a partir desta expressão: base[24] = { x: 0.8, y: 0.85, visibility: 1 };
    base[24] = { x: 0.8, y: 0.85, visibility: 1 };
    // Atribui o valor calculado a partir desta expressão: base[11] = { x: 0.3, y: 0.5, visibility: 1 };
    base[11] = { x: 0.3, y: 0.5, visibility: 1 };
    // Declara ou atualiza os dados usados por este trecho: const referencia = criarReferenciaPostura(base, config.numeroArticulacao);
    const referencia = criarReferenciaPostura(base, config.numeroArticulacao);
    // Declara ou atualiza os dados usados por este trecho: const ombroElevado = structuredClone(base);
    const ombroElevado = structuredClone(base);
    // Atribui o valor calculado a partir desta expressão: ombroElevado[12].y = 0.35;
    ombroElevado[12].y = 0.35;

    // Continua a instrução iniciada nas linhas anteriores: assert.match(avaliarPostura(ombroElevado, referencia), /levantar o ombro/);
    assert.match(avaliarPostura(ombroElevado, referencia), /levantar o ombro/);
    // Declara ou atualiza os dados usados por este trecho: const referenciaDeitado = criarReferenciaPostura(base, config.numeroArticulacao, POSICOES.DEITADO);
    const referenciaDeitado = criarReferenciaPostura(base, config.numeroArticulacao, POSICOES.DEITADO);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarPostura(ombroElevado, referenciaDeitado), null);
    assert.equal(avaliarPostura(ombroElevado, referenciaDeitado), null);
    // Atribui o valor calculado a partir desta expressão: ombroElevado[12].visibility = 0.2;
    ombroElevado[12].visibility = 0.2;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(avaliarPostura(ombroElevado, referencia), null);
    assert.equal(avaliarPostura(ombroElevado, referencia), null);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('rejeita movimento no sentido oposto ao alvo', () => {
test('rejeita movimento no sentido oposto ao alvo', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({
    const config = prepararConfiguracao({
        // Continua a instrução iniciada nas linhas anteriores: ...EXERCICIO,
        ...EXERCICIO,
        // Continua a instrução iniciada nas linhas anteriores: angulo_inicial: 90,
        angulo_inicial: 90,
        // Continua a instrução iniciada nas linhas anteriores: angulo_final: 30,
        angulo_final: 30,
        // Continua a instrução iniciada nas linhas anteriores: tolerancia: 10,
        tolerancia: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Declara ou atualiza os dados usados por este trecho: let sessao = criarSessaoExercicio();
    let sessao = criarSessaoExercicio();
    // Declara ou atualiza os dados usados por este trecho: let instante = 1000;
    let instante = 1000;
    // Declara ou atualiza os dados usados por este trecho: let incorretas = 0;
    let incorretas = 0;
    // Repete este bloco conforme a condição indicada: for (const pontos of [
    for (const pontos of [
        // Continua a instrução iniciada nas linhas anteriores: ...Array(8).fill(poseComAngulo(90, config)),
        ...Array(8).fill(poseComAngulo(90, config)),
        // Continua a instrução iniciada nas linhas anteriores: ...Array(10).fill(poseComAngulo(145, config)),
        ...Array(10).fill(poseComAngulo(145, config)),
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Atribui o valor calculado a partir desta expressão: sessao = processarQuadro(sessao, pontos, config, instante);
        sessao = processarQuadro(sessao, pontos, config, instante);
        // Controla este caminho condicional: if (sessao.tentativaIncorreta) incorretas += 1;
        if (sessao.tentativaIncorreta) incorretas += 1;
        // Atribui o valor calculado a partir desta expressão: instante += 100;
        instante += 100;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(incorretas, 1);
    assert.equal(incorretas, 1);
    // Continua a instrução iniciada nas linhas anteriores: assert.match(sessao.mensagemStatus, /sentido oposto/);
    assert.match(sessao.mensagemStatus, /sentido oposto/);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('aceita os campos de ângulo do plano e nome da articulação', () => {
test('aceita os campos de ângulo do plano e nome da articulação', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = prepararConfiguracao({
    const config = prepararConfiguracao({
        // Continua a instrução iniciada nas linhas anteriores: nome: 'Joelho',
        nome: 'Joelho',
        // Continua a instrução iniciada nas linhas anteriores: articulacao: 'Joelho direito',
        articulacao: 'Joelho direito',
        // Continua a instrução iniciada nas linhas anteriores: angulo_maximo: 160,
        angulo_maximo: 160,
        // Continua a instrução iniciada nas linhas anteriores: angulo_minimo: 80,
        angulo_minimo: 80,
        // Continua a instrução iniciada nas linhas anteriores: tolerancia: 15,
        tolerancia: 15,
        // Continua a instrução iniciada nas linhas anteriores: series: 3,
        series: 3,
        // Continua a instrução iniciada nas linhas anteriores: repeticoes: 10,
        repeticoes: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.numeroArticulacao, 26);
    assert.equal(config.numeroArticulacao, 26);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloInicial, 160);
    assert.equal(config.anguloInicial, 160);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(config.anguloFinal, 80);
    assert.equal(config.anguloFinal, 80);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('rejeita faixas de movimento sobrepostas', () => {
test('rejeita faixas de movimento sobrepostas', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.throws(
    assert.throws(
        // Abre ou continua uma estrutura de dados ou chamada: () => prepararConfiguracao({ ...EXERCICIO, angulo_final: 140 }),
        () => prepararConfiguracao({ ...EXERCICIO, angulo_final: 140 }),
        // Continua a instrução iniciada nas linhas anteriores: /próximos demais/,
        /próximos demais/,
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
});
