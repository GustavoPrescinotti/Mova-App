import assert from 'node:assert/strict';
import test from 'node:test';
import { atividadeNativaAutorizada, executarAtividadeNativa, limparAtividadeNativa } from './atividadeNativa.js';

test('native picker guard stays scoped to one token and expires even while activity is pending', async () => {
    const original = Date.now;
    let now = 1000;
    Date.now = () => now;
    let finish;
    try {
        const pending = executarAtividadeNativa('login-a', () => new Promise(resolve => { finish = resolve; }));
        assert.equal(atividadeNativaAutorizada('login-a', now), true);
        assert.equal(atividadeNativaAutorizada('login-b', now), false);
        assert.equal(atividadeNativaAutorizada(null, now), false);
        now += 60_001;
        assert.equal(atividadeNativaAutorizada('login-a', now), false);
        finish();
        await pending;
        assert.equal(atividadeNativaAutorizada('login-a', now), false);
    } finally { Date.now = original; limparAtividadeNativa(); }
});

test('guard ends shortly after picker resolves and is cleared on logout even if operation fails', async () => {
    const original = Date.now;
    let now = 1000;
    Date.now = () => now;
    try {
        await executarAtividadeNativa('login-a', async () => { now = 2000; });
        assert.equal(atividadeNativaAutorizada('login-a', 3499), true);
        assert.equal(atividadeNativaAutorizada('login-a', 3501), false);
        await assert.rejects(executarAtividadeNativa('login-a', async () => { throw new Error('cancel'); }));
        limparAtividadeNativa();
        assert.equal(atividadeNativaAutorizada('login-a', now), false);
    } finally { Date.now = original; limparAtividadeNativa(); }
});
