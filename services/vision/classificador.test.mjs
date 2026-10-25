// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: classificarPose, criarClassificador, criarEmbeddingPose, validarModeloPose,
    classificarPose, criarClassificador, criarEmbeddingPose, validarModeloPose,
// Continua a instrução iniciada nas linhas anteriores: } from './classificador.js';
} from './classificador.js';

// Fixture exclusivamente matemática. Não representa movimento validado por fisioterapeuta.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function poseSintetica(flexionado = false) {
export function poseSintetica(flexionado = false) {
    // Declara ou atualiza os dados usados por este trecho: const pose = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.2, z: 0, visibility: 1, presence: 1 }));
    const pose = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.2, z: 0, visibility: 1, presence: 1 }));
    // Declara ou atualiza os dados usados por este trecho: const coordenadas = {
    const coordenadas = {
        // Continua a instrução iniciada nas linhas anteriores: 11: [0.4, 0.3], 12: [0.6, 0.3], 13: [0.3, 0.45], 14: [0.7, 0.45],
        11: [0.4, 0.3], 12: [0.6, 0.3], 13: [0.3, 0.45], 14: [0.7, 0.45],
        // Continua a instrução iniciada nas linhas anteriores: 15: [0.2, 0.6], 16: flexionado ? [0.65, 0.2] : [0.8, 0.6],
        15: [0.2, 0.6], 16: flexionado ? [0.65, 0.2] : [0.8, 0.6],
        // Continua a instrução iniciada nas linhas anteriores: 23: [0.43, 0.6], 24: [0.57, 0.6], 25: [0.43, 0.75], 26: [0.57, 0.75],
        23: [0.43, 0.6], 24: [0.57, 0.6], 25: [0.43, 0.75], 26: [0.57, 0.75],
        // Continua a instrução iniciada nas linhas anteriores: 27: [0.43, 0.9], 28: [0.57, 0.9],
        27: [0.43, 0.9], 28: [0.57, 0.9],
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Repete este bloco conforme a condição indicada: for (const [indice, [x, y]] of Object.entries(coordenadas)) pose[indice] = { x, y, z: 0, visibility:
    for (const [indice, [x, y]] of Object.entries(coordenadas)) pose[indice] = { x, y, z: 0, visibility: 1, presence: 1 };
    // Devolve o resultado desta função: return pose;
    return pose;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const OPCOES = { espaco: 'imagem', lado: 'direito', pares: [[12, 14], [14, 16], [12, 16]] };
const OPCOES = { espaco: 'imagem', lado: 'direito', pares: [[12, 14], [14, 16], [12, 16]] };

// Define uma função para agrupar este comportamento: function modeloSintetico() {
function modeloSintetico() {
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: tipo: 'mova-pose-knn', versao: 1, exercicioId: 'teste-sintetico', ...OPCOES,
        tipo: 'mova-pose-knn', versao: 1, exercicioId: 'teste-sintetico', ...OPCOES,
        // Continua a instrução iniciada nas linhas anteriores: parametros: { vizinhosFiltro: 2, vizinhosVoto: 1, distanciaMaxima: 0.08 },
        parametros: { vizinhosFiltro: 2, vizinhosVoto: 1, distanciaMaxima: 0.08 },
        // Continua a instrução iniciada nas linhas anteriores: classes: ['inicio', 'final'],
        classes: ['inicio', 'final'],
        // Continua a instrução iniciada nas linhas anteriores: amostras: [false, true].map((flexionado) => ({
        amostras: [false, true].map((flexionado) => ({
            // Continua a instrução iniciada nas linhas anteriores: classe: flexionado ? 'final' : 'inicio',
            classe: flexionado ? 'final' : 'inicio',
            // Continua a instrução iniciada nas linhas anteriores: embedding: criarEmbeddingPose(poseSintetica(flexionado), OPCOES).embedding,
            embedding: criarEmbeddingPose(poseSintetica(flexionado), OPCOES).embedding,
        // Fecha a estrutura aberta nas linhas anteriores.
        })),
        // Continua a instrução iniciada nas linhas anteriores: metadados: { sintetico: true, aprovadoClinicamente: false },
        metadados: { sintetico: true, aprovadoClinicamente: false },
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Continua a instrução iniciada nas linhas anteriores: test('fixture sintética: reconhece as classes e não altera a entrada', () => {
test('fixture sintética: reconhece as classes e não altera a entrada', () => {
    // Declara ou atualiza os dados usados por este trecho: const pose = poseSintetica();
    const pose = poseSintetica();
    // Declara ou atualiza os dados usados por este trecho: const modelo = modeloSintetico();
    const modelo = modeloSintetico();
    // Declara ou atualiza os dados usados por este trecho: const copia = JSON.stringify({ pose, modelo });
    const copia = JSON.stringify({ pose, modelo });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(pose, modelo).classe, 'inicio');
    assert.equal(classificarPose(pose, modelo).classe, 'inicio');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(poseSintetica(true), modelo).classe, 'final');
    assert.equal(classificarPose(poseSintetica(true), modelo).classe, 'final');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(JSON.stringify({ pose, modelo }), copia);
    assert.equal(JSON.stringify({ pose, modelo }), copia);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('embedding mantém escala, translação e inclinação no plano da câmera', () => {
test('embedding mantém escala, translação e inclinação no plano da câmera', () => {
    // Declara ou atualiza os dados usados por este trecho: const original = poseSintetica(true);
    const original = poseSintetica(true);
    // Declara ou atualiza os dados usados por este trecho: const escala = 0.65;
    const escala = 0.65;
    // Declara ou atualiza os dados usados por este trecho: const theta = 0.2;
    const theta = 0.2;
    // Declara ou atualiza os dados usados por este trecho: const transformado = original.map((ponto) => {
    const transformado = original.map((ponto) => {
        // Declara ou atualiza os dados usados por este trecho: const x = (ponto.x - 0.5) * escala;
        const x = (ponto.x - 0.5) * escala;
        // Declara ou atualiza os dados usados por este trecho: const y = (ponto.y - 0.5) * escala;
        const y = (ponto.y - 0.5) * escala;
        // Devolve o resultado desta função: return { ...ponto, x: 0.4 + x * Math.cos(theta) - y * Math.sin(theta),
        return { ...ponto, x: 0.4 + x * Math.cos(theta) - y * Math.sin(theta),
            // Continua a instrução iniciada nas linhas anteriores: y: 0.5 + x * Math.sin(theta) + y * Math.cos(theta) };
            y: 0.5 + x * Math.sin(theta) + y * Math.cos(theta) };
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Declara ou atualiza os dados usados por este trecho: const a = criarEmbeddingPose(original, OPCOES).embedding;
    const a = criarEmbeddingPose(original, OPCOES).embedding;
    // Declara ou atualiza os dados usados por este trecho: const b = criarEmbeddingPose(transformado, OPCOES).embedding;
    const b = criarEmbeddingPose(transformado, OPCOES).embedding;
    // Continua a instrução iniciada nas linhas anteriores: a.forEach((valor, indice) => assert.ok(Math.abs(valor - b[indice]) < 1e-12));
    a.forEach((valor, indice) => assert.ok(Math.abs(valor - b[indice]) < 1e-12));
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(transformado, modeloSintetico()).classe, 'final');
    assert.equal(classificarPose(transformado, modeloSintetico()).classe, 'final');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('lado oposto não é espelhado e o lado prescrito continua fixo', () => {
test('lado oposto não é espelhado e o lado prescrito continua fixo', () => {
    // Declara ou atualiza os dados usados por este trecho: const pose = poseSintetica();
    const pose = poseSintetica();
    // Atribui o valor calculado a partir desta expressão: pose[15] = { ...pose[15], x: 0.35, y: 0.2 };
    pose[15] = { ...pose[15], x: 0.35, y: 0.2 };
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(pose, modeloSintetico()).classe, 'inicio');
    assert.equal(classificarPose(pose, modeloSintetico()).classe, 'inicio');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(pose, modeloSintetico(), { lado: 'esquerdo' }).motivo, 'lado_incompativel');
    assert.equal(classificarPose(pose, modeloSintetico(), { lado: 'esquerdo' }).motivo, 'lado_incompativel');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('ponto ausente, confiança ausente/baixa ou presença baixa impede classificação', () => {
test('ponto ausente, confiança ausente/baixa ou presença baixa impede classificação', () => {
    // Repete este bloco conforme a condição indicada: for (const alterar of [
    for (const alterar of [
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { pose[16] = null; },
        (pose) => { pose[16] = null; },
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { delete pose[16].visibility; },
        (pose) => { delete pose[16].visibility; },
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { pose[16].visibility = 0.2; },
        (pose) => { pose[16].visibility = 0.2; },
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { pose[16].presence = 0.2; },
        (pose) => { pose[16].presence = 0.2; },
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { pose[16].x = Number.NaN; },
        (pose) => { pose[16].x = Number.NaN; },
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { pose[16].x = 1.1; },
        (pose) => { pose[16].x = 1.1; },
        // Abre ou continua uma estrutura de dados ou chamada: (pose) => { pose[11] = null; },
        (pose) => { pose[11] = null; },
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Declara ou atualiza os dados usados por este trecho: const pose = poseSintetica();
        const pose = poseSintetica();
        // Continua a instrução iniciada nas linhas anteriores: alterar(pose);
        alterar(pose);
        // Declara ou atualiza os dados usados por este trecho: const resultado = classificarPose(pose, modeloSintetico());
        const resultado = classificarPose(pose, modeloSintetico());
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.classe, null);
        assert.equal(resultado.classe, null);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.motivo, 'pontos_insuficientes');
        assert.equal(resultado.motivo, 'pontos_insuficientes');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('torso degenerado e pose fora da distribuição causam abstenção', () => {
test('torso degenerado e pose fora da distribuição causam abstenção', () => {
    // Declara ou atualiza os dados usados por este trecho: const semTorso = poseSintetica();
    const semTorso = poseSintetica();
    // Abre ou continua uma estrutura de dados ou chamada: [11, 12, 23, 24].forEach((indice) => { semTorso[indice] = { x: 0.5, y: 0.5, visibility: 1 }; });
    [11, 12, 23, 24].forEach((indice) => { semTorso[indice] = { x: 0.5, y: 0.5, visibility: 1 }; });
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(semTorso, modeloSintetico()).motivo, 'torso_degenerado');
    assert.equal(classificarPose(semTorso, modeloSintetico()).motivo, 'torso_degenerado');
    // Declara ou atualiza os dados usados por este trecho: const fora = poseSintetica();
    const fora = poseSintetica();
    // Atribui o valor calculado a partir desta expressão: fora[16] = { ...fora[16], x: 0.01, y: 0.99 };
    fora[16] = { ...fora[16], x: 0.01, y: 0.99 };
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(fora, modeloSintetico()).motivo, 'fora_distribuicao');
    assert.equal(classificarPose(fora, modeloSintetico()).motivo, 'fora_distribuicao');
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('classes indistinguíveis não produzem uma certeza falsa', () => {
test('classes indistinguíveis não produzem uma certeza falsa', () => {
    // Declara ou atualiza os dados usados por este trecho: const modelo = modeloSintetico();
    const modelo = modeloSintetico();
    // Atribui o valor calculado a partir desta expressão: modelo.parametros.vizinhosVoto = 2;
    modelo.parametros.vizinhosVoto = 2;
    // Atribui o valor calculado a partir desta expressão: modelo.amostras[1].embedding = [...modelo.amostras[0].embedding];
    modelo.amostras[1].embedding = [...modelo.amostras[0].embedding];
    // Declara ou atualiza os dados usados por este trecho: const resultado = classificarPose(poseSintetica(), modelo);
    const resultado = classificarPose(poseSintetica(), modelo);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.classe, null);
    assert.equal(resultado.classe, null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.motivo, 'classe_ambigua');
    assert.equal(resultado.motivo, 'classe_ambigua');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(resultado.confianca, 0.5);
    assert.equal(resultado.confianca, 0.5);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('world usa profundidade real e não mistura espaços de coordenadas', () => {
test('world usa profundidade real e não mistura espaços de coordenadas', () => {
    // Declara ou atualiza os dados usados por este trecho: const config = { ...OPCOES, espaco: 'world' };
    const config = { ...OPCOES, espaco: 'world' };
    // Declara ou atualiza os dados usados por este trecho: const frente = poseSintetica(true);
    const frente = poseSintetica(true);
    // Declara ou atualiza os dados usados por este trecho: const profundidade = poseSintetica(true);
    const profundidade = poseSintetica(true);
    // Atribui o valor calculado a partir desta expressão: profundidade[16].z = 0.4;
    profundidade[16].z = 0.4;
    // Declara ou atualiza os dados usados por este trecho: const a = criarEmbeddingPose(frente, config);
    const a = criarEmbeddingPose(frente, config);
    // Declara ou atualiza os dados usados por este trecho: const b = criarEmbeddingPose(profundidade, config);
    const b = criarEmbeddingPose(profundidade, config);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(a.embedding.length, 9);
    assert.equal(a.embedding.length, 9);
    // Continua a instrução iniciada nas linhas anteriores: assert.notDeepEqual(a.embedding, b.embedding);
    assert.notDeepEqual(a.embedding, b.embedding);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(frente, modeloSintetico(), { espaco: 'world' }).motivo, 'espaco_incompativel');
    assert.equal(classificarPose(frente, modeloSintetico(), { espaco: 'world' }).motivo, 'espaco_incompativel');
    // Continua a instrução iniciada nas linhas anteriores: delete profundidade[16].z;
    delete profundidade[16].z;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(criarEmbeddingPose(profundidade, config).valido, false);
    assert.equal(criarEmbeddingPose(profundidade, config).valido, false);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('modelo e exercício são validados antes da interpretação', () => {
test('modelo e exercício são validados antes da interpretação', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(poseSintetica(), null).motivo, 'modelo_nao_configurado');
    assert.equal(classificarPose(poseSintetica(), null).motivo, 'modelo_nao_configurado');
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificarPose(poseSintetica(), modeloSintetico(), { exercicioId: 'outro' }).motivo, 'exercicio_
    assert.equal(classificarPose(poseSintetica(), modeloSintetico(), { exercicioId: 'outro' }).motivo, 'exercicio_incompativel');
    // Repete este bloco conforme a condição indicada: for (const alterar of [
    for (const alterar of [
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.versao = 999; },
        (modelo) => { modelo.versao = 999; },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.amostras[0].embedding[0] = Infinity; },
        (modelo) => { modelo.amostras[0].embedding[0] = Infinity; },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.amostras[0].embedding.pop(); },
        (modelo) => { modelo.amostras[0].embedding.pop(); },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.amostras[0].embedding = new Array(6); },
        (modelo) => { modelo.amostras[0].embedding = new Array(6); },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.amostras[0] = null; },
        (modelo) => { modelo.amostras[0] = null; },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.classes.push('sem_amostras'); },
        (modelo) => { modelo.classes.push('sem_amostras'); },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.parametros.vizinhosVoto = 0; },
        (modelo) => { modelo.parametros.vizinhosVoto = 0; },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.parametros.distanciaMaxima = -1; },
        (modelo) => { modelo.parametros.distanciaMaxima = -1; },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.pares = [[-1, 90]]; },
        (modelo) => { modelo.pares = [[-1, 90]]; },
        // Abre ou continua uma estrutura de dados ou chamada: (modelo) => { modelo.pares = [new Array(2)]; },
        (modelo) => { modelo.pares = [new Array(2)]; },
    // Continua a instrução iniciada nas linhas anteriores: ]) {
    ]) {
        // Declara ou atualiza os dados usados por este trecho: const modelo = modeloSintetico();
        const modelo = modeloSintetico();
        // Continua a instrução iniciada nas linhas anteriores: alterar(modelo);
        alterar(modelo);
        // Continua a instrução iniciada nas linhas anteriores: assert.throws(() => validarModeloPose(modelo));
        assert.throws(() => validarModeloPose(modelo));
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('adaptador imutável guarda cópia do modelo', () => {
test('adaptador imutável guarda cópia do modelo', () => {
    // Declara ou atualiza os dados usados por este trecho: const modelo = modeloSintetico();
    const modelo = modeloSintetico();
    // Declara ou atualiza os dados usados por este trecho: const classificador = criarClassificador(modelo);
    const classificador = criarClassificador(modelo);
    // Atribui o valor calculado a partir desta expressão: modelo.amostras[0].classe = 'final';
    modelo.amostras[0].classe = 'final';
    // Atribui o valor calculado a partir desta expressão: modelo.amostras[0].embedding[0] = 99;
    modelo.amostras[0].embedding[0] = 99;
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(Object.isFrozen(classificador), true);
    assert.equal(Object.isFrozen(classificador), true);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(classificador.classificar(poseSintetica()).classe, 'inicio');
    assert.equal(classificador.classificar(poseSintetica()).classe, 'inicio');
// Fecha a estrutura aberta nas linhas anteriores.
});
