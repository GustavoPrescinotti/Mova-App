// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao,
    calcularQualidadeExecucao,
    // Continua a instrução iniciada nas linhas anteriores: compararAvaliacao,
    compararAvaliacao,
    // Continua a instrução iniciada nas linhas anteriores: resumirDor,
    resumirDor,
// Continua a instrução iniciada nas linhas anteriores: } from './resultadoAvaliacao.js';
} from './resultadoAvaliacao.js';

// Continua a instrução iniciada nas linhas anteriores: test('compara melhora, piora e valor igual após o exercício', () => {
test('compara melhora, piora e valor igual após o exercício', () => {
    // Declara ou atualiza os dados usados por este trecho: const comparacoes = compararAvaliacao(
    const comparacoes = compararAvaliacao(
        // Abre ou continua uma estrutura de dados ou chamada: { dor: '8', desconforto: '4', dificuldade: '5' },
        { dor: '8', desconforto: '4', dificuldade: '5' },
        // Abre ou continua uma estrutura de dados ou chamada: { dor: '3', desconforto: '6', dificuldade: '5' },
        { dor: '3', desconforto: '6', dificuldade: '5' },
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(
    assert.deepEqual(
        // Continua a instrução iniciada nas linhas anteriores: comparacoes.map(({ campo, diferenca, estado }) => ({ campo, diferenca, estado })),
        comparacoes.map(({ campo, diferenca, estado }) => ({ campo, diferenca, estado })),
        // Abre ou continua uma estrutura de dados ou chamada: [
        [
            // Abre ou continua uma estrutura de dados ou chamada: { campo: 'dor', diferenca: 5, estado: 'melhorou' },
            { campo: 'dor', diferenca: 5, estado: 'melhorou' },
            // Abre ou continua uma estrutura de dados ou chamada: { campo: 'desconforto', diferenca: -2, estado: 'piorou' },
            { campo: 'desconforto', diferenca: -2, estado: 'piorou' },
            // Abre ou continua uma estrutura de dados ou chamada: { campo: 'dificuldade', diferenca: 0, estado: 'igual' },
            { campo: 'dificuldade', diferenca: 0, estado: 'igual' },
        // Fecha a estrutura aberta nas linhas anteriores.
        ],
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('resume a melhora da dor informada pelo paciente', () => {
test('resume a melhora da dor informada pelo paciente', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(
    assert.equal(
        // Continua a instrução iniciada nas linhas anteriores: resumirDor(
        resumirDor(
            // Abre ou continua uma estrutura de dados ou chamada: { dor: '7', desconforto: '5', dificuldade: '6' },
            { dor: '7', desconforto: '5', dificuldade: '6' },
            // Abre ou continua uma estrutura de dados ou chamada: { dor: '4', desconforto: '3', dificuldade: '4' },
            { dor: '4', desconforto: '3', dificuldade: '4' },
        // Fecha a estrutura aberta nas linhas anteriores.
        ),
        // Continua a instrução iniciada nas linhas anteriores: 'Sua dor melhorou 3 pontos.',
        'Sua dor melhorou 3 pontos.',
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('informa quando a dor aumentou ou permaneceu igual', () => {
test('informa quando a dor aumentou ou permaneceu igual', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(
    assert.equal(
        // Continua a instrução iniciada nas linhas anteriores: resumirDor(
        resumirDor(
            // Abre ou continua uma estrutura de dados ou chamada: { dor: '2', desconforto: '1', dificuldade: '1' },
            { dor: '2', desconforto: '1', dificuldade: '1' },
            // Abre ou continua uma estrutura de dados ou chamada: { dor: '4', desconforto: '1', dificuldade: '1' },
            { dor: '4', desconforto: '1', dificuldade: '1' },
        // Fecha a estrutura aberta nas linhas anteriores.
        ),
        // Continua a instrução iniciada nas linhas anteriores: 'Sua dor aumentou 2 pontos.',
        'Sua dor aumentou 2 pontos.',
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(
    assert.equal(
        // Continua a instrução iniciada nas linhas anteriores: resumirDor(
        resumirDor(
            // Abre ou continua uma estrutura de dados ou chamada: { dor: '5', desconforto: '1', dificuldade: '1' },
            { dor: '5', desconforto: '1', dificuldade: '1' },
            // Abre ou continua uma estrutura de dados ou chamada: { dor: '5', desconforto: '1', dificuldade: '1' },
            { dor: '5', desconforto: '1', dificuldade: '1' },
        // Fecha a estrutura aberta nas linhas anteriores.
        ),
        // Continua a instrução iniciada nas linhas anteriores: 'Sua dor permaneceu igual após o exercício.',
        'Sua dor permaneceu igual após o exercício.',
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('calcula o percentual e a qualidade de cada execução', () => {
test('calcula o percentual e a qualidade de cada execução', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(
    assert.deepEqual(
        // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao(9, 1),
        calcularQualidadeExecucao(9, 1),
        // Abre ou continua uma estrutura de dados ou chamada: { percentual: 90, qualidade: 'Excelente', nivel: 'excelente' },
        { percentual: 90, qualidade: 'Excelente', nivel: 'excelente' },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(
    assert.deepEqual(
        // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao(3, 1),
        calcularQualidadeExecucao(3, 1),
        // Abre ou continua uma estrutura de dados ou chamada: { percentual: 75, qualidade: 'Boa', nivel: 'boa' },
        { percentual: 75, qualidade: 'Boa', nivel: 'boa' },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(
    assert.deepEqual(
        // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao(3, 2),
        calcularQualidadeExecucao(3, 2),
        // Abre ou continua uma estrutura de dados ou chamada: { percentual: 60, qualidade: 'Regular', nivel: 'regular' },
        { percentual: 60, qualidade: 'Regular', nivel: 'regular' },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(
    assert.deepEqual(
        // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao(2, 3),
        calcularQualidadeExecucao(2, 3),
        // Abre ou continua uma estrutura de dados ou chamada: { percentual: 40, qualidade: 'Precisa melhorar', nivel: 'precisa_melhorar' },
        { percentual: 40, qualidade: 'Precisa melhorar', nivel: 'precisa_melhorar' },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Continua a instrução iniciada nas linhas anteriores: assert.deepEqual(
    assert.deepEqual(
        // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao(0, 0),
        calcularQualidadeExecucao(0, 0),
        // Abre ou continua uma estrutura de dados ou chamada: { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' },
        { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
});
