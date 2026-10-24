import assert from 'node:assert/strict';
import test from 'node:test';
import {
    classificarPose, criarClassificador, criarEmbeddingPose, validarModeloPose,
} from './classificador.js';

// Fixture exclusivamente matemática. Não representa movimento validado por fisioterapeuta.
export function poseSintetica(flexionado = false) {
    const pose = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.2, z: 0, visibility: 1, presence: 1 }));
    const coordenadas = {
        11: [0.4, 0.3], 12: [0.6, 0.3], 13: [0.3, 0.45], 14: [0.7, 0.45],
        15: [0.2, 0.6], 16: flexionado ? [0.65, 0.2] : [0.8, 0.6],
        23: [0.43, 0.6], 24: [0.57, 0.6], 25: [0.43, 0.75], 26: [0.57, 0.75],
        27: [0.43, 0.9], 28: [0.57, 0.9],
    };
    for (const [indice, [x, y]] of Object.entries(coordenadas)) pose[indice] = { x, y, z: 0, visibility: 1, presence: 1 };
    return pose;
}

const OPCOES = { espaco: 'imagem', lado: 'direito', pares: [[12, 14], [14, 16], [12, 16]] };

function modeloSintetico() {
    return {
        tipo: 'mova-pose-knn', versao: 1, exercicioId: 'teste-sintetico', ...OPCOES,
        parametros: { vizinhosFiltro: 2, vizinhosVoto: 1, distanciaMaxima: 0.08 },
        classes: ['inicio', 'final'],
        amostras: [false, true].map((flexionado) => ({
            classe: flexionado ? 'final' : 'inicio',
            embedding: criarEmbeddingPose(poseSintetica(flexionado), OPCOES).embedding,
        })),
        metadados: { sintetico: true, aprovadoClinicamente: false },
    };
}

test('fixture sintética: reconhece as classes e não altera a entrada', () => {
    const pose = poseSintetica();
    const modelo = modeloSintetico();
    const copia = JSON.stringify({ pose, modelo });
    assert.equal(classificarPose(pose, modelo).classe, 'inicio');
    assert.equal(classificarPose(poseSintetica(true), modelo).classe, 'final');
    assert.equal(JSON.stringify({ pose, modelo }), copia);
});

test('embedding mantém escala, translação e inclinação no plano da câmera', () => {
    const original = poseSintetica(true);
    const escala = 0.65;
    const theta = 0.2;
    const transformado = original.map((ponto) => {
        const x = (ponto.x - 0.5) * escala;
        const y = (ponto.y - 0.5) * escala;
        return { ...ponto, x: 0.4 + x * Math.cos(theta) - y * Math.sin(theta),
            y: 0.5 + x * Math.sin(theta) + y * Math.cos(theta) };
    });
    const a = criarEmbeddingPose(original, OPCOES).embedding;
    const b = criarEmbeddingPose(transformado, OPCOES).embedding;
    a.forEach((valor, indice) => assert.ok(Math.abs(valor - b[indice]) < 1e-12));
    assert.equal(classificarPose(transformado, modeloSintetico()).classe, 'final');
});

test('lado oposto não é espelhado e o lado prescrito continua fixo', () => {
    const pose = poseSintetica();
    pose[15] = { ...pose[15], x: 0.35, y: 0.2 };
    assert.equal(classificarPose(pose, modeloSintetico()).classe, 'inicio');
    assert.equal(classificarPose(pose, modeloSintetico(), { lado: 'esquerdo' }).motivo, 'lado_incompativel');
});

test('ponto ausente, confiança ausente/baixa ou presença baixa impede classificação', () => {
    for (const alterar of [
        (pose) => { pose[16] = null; },
        (pose) => { delete pose[16].visibility; },
        (pose) => { pose[16].visibility = 0.2; },
        (pose) => { pose[16].presence = 0.2; },
        (pose) => { pose[16].x = Number.NaN; },
        (pose) => { pose[16].x = 1.1; },
        (pose) => { pose[11] = null; },
    ]) {
        const pose = poseSintetica();
        alterar(pose);
        const resultado = classificarPose(pose, modeloSintetico());
        assert.equal(resultado.classe, null);
        assert.equal(resultado.motivo, 'pontos_insuficientes');
    }
});

test('torso degenerado e pose fora da distribuição causam abstenção', () => {
    const semTorso = poseSintetica();
    [11, 12, 23, 24].forEach((indice) => { semTorso[indice] = { x: 0.5, y: 0.5, visibility: 1 }; });
    assert.equal(classificarPose(semTorso, modeloSintetico()).motivo, 'torso_degenerado');
    const fora = poseSintetica();
    fora[16] = { ...fora[16], x: 0.01, y: 0.99 };
    assert.equal(classificarPose(fora, modeloSintetico()).motivo, 'fora_distribuicao');
});

test('classes indistinguíveis não produzem uma certeza falsa', () => {
    const modelo = modeloSintetico();
    modelo.parametros.vizinhosVoto = 2;
    modelo.amostras[1].embedding = [...modelo.amostras[0].embedding];
    const resultado = classificarPose(poseSintetica(), modelo);
    assert.equal(resultado.classe, null);
    assert.equal(resultado.motivo, 'classe_ambigua');
    assert.equal(resultado.confianca, 0.5);
});

test('world usa profundidade real e não mistura espaços de coordenadas', () => {
    const config = { ...OPCOES, espaco: 'world' };
    const frente = poseSintetica(true);
    const profundidade = poseSintetica(true);
    profundidade[16].z = 0.4;
    const a = criarEmbeddingPose(frente, config);
    const b = criarEmbeddingPose(profundidade, config);
    assert.equal(a.embedding.length, 9);
    assert.notDeepEqual(a.embedding, b.embedding);
    assert.equal(classificarPose(frente, modeloSintetico(), { espaco: 'world' }).motivo, 'espaco_incompativel');
    delete profundidade[16].z;
    assert.equal(criarEmbeddingPose(profundidade, config).valido, false);
});

test('modelo e exercício são validados antes da interpretação', () => {
    assert.equal(classificarPose(poseSintetica(), null).motivo, 'modelo_nao_configurado');
    assert.equal(classificarPose(poseSintetica(), modeloSintetico(), { exercicioId: 'outro' }).motivo, 'exercicio_incompativel');
    for (const alterar of [
        (modelo) => { modelo.versao = 999; },
        (modelo) => { modelo.amostras[0].embedding[0] = Infinity; },
        (modelo) => { modelo.amostras[0].embedding.pop(); },
        (modelo) => { modelo.amostras[0].embedding = new Array(6); },
        (modelo) => { modelo.amostras[0] = null; },
        (modelo) => { modelo.classes.push('sem_amostras'); },
        (modelo) => { modelo.parametros.vizinhosVoto = 0; },
        (modelo) => { modelo.parametros.distanciaMaxima = -1; },
        (modelo) => { modelo.pares = [[-1, 90]]; },
        (modelo) => { modelo.pares = [new Array(2)]; },
    ]) {
        const modelo = modeloSintetico();
        alterar(modelo);
        assert.throws(() => validarModeloPose(modelo));
    }
});

test('adaptador imutável guarda cópia do modelo', () => {
    const modelo = modeloSintetico();
    const classificador = criarClassificador(modelo);
    modelo.amostras[0].classe = 'final';
    modelo.amostras[0].embedding[0] = 99;
    assert.equal(Object.isFrozen(classificador), true);
    assert.equal(classificador.classificar(poseSintetica()).classe, 'inicio');
});
