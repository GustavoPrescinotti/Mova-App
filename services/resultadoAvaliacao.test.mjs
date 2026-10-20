import assert from 'node:assert/strict';
import test from 'node:test';
import {
    calcularQualidadeExecucao,
    compararAvaliacao,
    resumirDor,
} from './resultadoAvaliacao.js';

test('compara melhora, piora e valor igual após o exercício', () => {
    const comparacoes = compararAvaliacao(
        { dor: '8', desconforto: '4', dificuldade: '5' },
        { dor: '3', desconforto: '6', dificuldade: '5' },
    );

    assert.deepEqual(
        comparacoes.map(({ campo, diferenca, estado }) => ({ campo, diferenca, estado })),
        [
            { campo: 'dor', diferenca: 5, estado: 'melhorou' },
            { campo: 'desconforto', diferenca: -2, estado: 'piorou' },
            { campo: 'dificuldade', diferenca: 0, estado: 'igual' },
        ],
    );
});

test('resume a melhora da dor informada pelo paciente', () => {
    assert.equal(
        resumirDor(
            { dor: '7', desconforto: '5', dificuldade: '6' },
            { dor: '4', desconforto: '3', dificuldade: '4' },
        ),
        'Sua dor melhorou 3 pontos.',
    );
});

test('informa quando a dor aumentou ou permaneceu igual', () => {
    assert.equal(
        resumirDor(
            { dor: '2', desconforto: '1', dificuldade: '1' },
            { dor: '4', desconforto: '1', dificuldade: '1' },
        ),
        'Sua dor aumentou 2 pontos.',
    );
    assert.equal(
        resumirDor(
            { dor: '5', desconforto: '1', dificuldade: '1' },
            { dor: '5', desconforto: '1', dificuldade: '1' },
        ),
        'Sua dor permaneceu igual após o exercício.',
    );
});

test('calcula o percentual e a qualidade de cada execução', () => {
    assert.deepEqual(
        calcularQualidadeExecucao(9, 1),
        { percentual: 90, qualidade: 'Excelente', nivel: 'excelente' },
    );
    assert.deepEqual(
        calcularQualidadeExecucao(3, 1),
        { percentual: 75, qualidade: 'Boa', nivel: 'boa' },
    );
    assert.deepEqual(
        calcularQualidadeExecucao(3, 2),
        { percentual: 60, qualidade: 'Regular', nivel: 'regular' },
    );
    assert.deepEqual(
        calcularQualidadeExecucao(2, 3),
        { percentual: 40, qualidade: 'Precisa melhorar', nivel: 'precisa_melhorar' },
    );
    assert.deepEqual(
        calcularQualidadeExecucao(0, 0),
        { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' },
    );
});
