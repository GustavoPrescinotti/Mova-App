// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import { numeroAngular } from './numeros.js';
import { numeroAngular } from './numeros.js';

// Continua a instrução iniciada nas linhas anteriores: test('exercise angle formatting preserves zero, decimal separators and tolerance signs', () => {
test('exercise angle formatting preserves zero, decimal separators and tolerance signs', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('±15°'), 15);
    assert.equal(numeroAngular('±15°'), 15);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('0°'), 0);
    assert.equal(numeroAngular('0°'), 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('1,5°'), 1.5);
    assert.equal(numeroAngular('1,5°'), 1.5);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('1.5°'), 1.5);
    assert.equal(numeroAngular('1.5°'), 1.5);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('180° ± 5°'), 180);
    assert.equal(numeroAngular('180° ± 5°'), 180);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular(' ± 12,5 ° '), 12.5);
    assert.equal(numeroAngular('  ± 12,5 °  '), 12.5);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular(0), 0);
    assert.equal(numeroAngular(0), 0);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('-5°'), -5);
    assert.equal(numeroAngular('-5°'), -5);
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('invalid or absent angles use only the explicit fallback', () => {
test('invalid or absent angles use only the explicit fallback', () => {
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular(''), null);
    assert.equal(numeroAngular(''), null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular(null), null);
    assert.equal(numeroAngular(null), null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular(undefined), null);
    assert.equal(numeroAngular(undefined), null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('abc15°'), null);
    assert.equal(numeroAngular('abc15°'), null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular('1,2,3°'), null);
    assert.equal(numeroAngular('1,2,3°'), null);
    // Continua a instrução iniciada nas linhas anteriores: assert.equal(numeroAngular(Infinity), null);
    assert.equal(numeroAngular(Infinity), null);
    // Continua a instrução iniciada nas linhas anteriores: assert.ok(Number.isNaN(numeroAngular('invalid', NaN)));
    assert.ok(Number.isNaN(numeroAngular('invalid', NaN)));
// Fecha a estrutura aberta nas linhas anteriores.
});
