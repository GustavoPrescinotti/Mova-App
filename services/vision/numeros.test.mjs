import assert from 'node:assert/strict';
import test from 'node:test';
import { numeroAngular } from './numeros.js';

test('exercise angle formatting preserves zero, decimal separators and tolerance signs', () => {
    assert.equal(numeroAngular('±15°'), 15);
    assert.equal(numeroAngular('0°'), 0);
    assert.equal(numeroAngular('1,5°'), 1.5);
    assert.equal(numeroAngular('1.5°'), 1.5);
    assert.equal(numeroAngular('180° ± 5°'), 180);
    assert.equal(numeroAngular('  ± 12,5 °  '), 12.5);
    assert.equal(numeroAngular(0), 0);
    assert.equal(numeroAngular('-5°'), -5);
});

test('invalid or absent angles use only the explicit fallback', () => {
    assert.equal(numeroAngular(''), null);
    assert.equal(numeroAngular(null), null);
    assert.equal(numeroAngular(undefined), null);
    assert.equal(numeroAngular('abc15°'), null);
    assert.equal(numeroAngular('1,2,3°'), null);
    assert.equal(numeroAngular(Infinity), null);
    assert.ok(Number.isNaN(numeroAngular('invalid', NaN)));
});
