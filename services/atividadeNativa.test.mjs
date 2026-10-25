// Importa os módulos ou valores indicados: import assert from 'node:assert/strict';
import assert from 'node:assert/strict';
// Importa os módulos ou valores indicados: import test from 'node:test';
import test from 'node:test';
// Importa os módulos ou valores indicados: import { atividadeNativaAutorizada, executarAtividadeNativa, limparAtividadeNativa } from './ativida
import { atividadeNativaAutorizada, executarAtividadeNativa, limparAtividadeNativa } from './atividadeNativa.js';

// Continua a instrução iniciada nas linhas anteriores: test('native picker guard stays scoped to one token and expires even while activity is pending', async () => {
test('native picker guard stays scoped to one token and expires even while activity is pending', async () => {
    // Declara ou atualiza os dados usados por este trecho: const original = Date.now;
    const original = Date.now;
    // Declara ou atualiza os dados usados por este trecho: let now = 1000;
    let now = 1000;
    // Atribui o valor calculado a partir desta expressão: Date.now = () => now;
    Date.now = () => now;
    // Declara ou atualiza os dados usados por este trecho: let finish;
    let finish;
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Declara ou atualiza os dados usados por este trecho: const pending = executarAtividadeNativa('login-a', () => new Promise(resolve => { finish = resolve; }));
        const pending = executarAtividadeNativa('login-a', () => new Promise(resolve => { finish = resolve; }));
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-a', now), true);
        assert.equal(atividadeNativaAutorizada('login-a', now), true);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-b', now), false);
        assert.equal(atividadeNativaAutorizada('login-b', now), false);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada(null, now), false);
        assert.equal(atividadeNativaAutorizada(null, now), false);
        // Atribui o valor calculado a partir desta expressão: now += 60_001;
        now += 60_001;
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-a', now), false);
        assert.equal(atividadeNativaAutorizada('login-a', now), false);
        // Continua a instrução iniciada nas linhas anteriores: finish();
        finish();
        // Aguarda a conclusão da operação assíncrona: await pending;
        await pending;
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-a', now), false);
        assert.equal(atividadeNativaAutorizada('login-a', now), false);
    // Continua a instrução iniciada nas linhas anteriores: } finally { Date.now = original; limparAtividadeNativa(); }
    } finally { Date.now = original; limparAtividadeNativa(); }
// Fecha a estrutura aberta nas linhas anteriores.
});

// Continua a instrução iniciada nas linhas anteriores: test('guard ends shortly after picker resolves and is cleared on logout even if operation fails', async () =>
test('guard ends shortly after picker resolves and is cleared on logout even if operation fails', async () => {
    // Declara ou atualiza os dados usados por este trecho: const original = Date.now;
    const original = Date.now;
    // Declara ou atualiza os dados usados por este trecho: let now = 1000;
    let now = 1000;
    // Atribui o valor calculado a partir desta expressão: Date.now = () => now;
    Date.now = () => now;
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Aguarda a conclusão da operação assíncrona: await executarAtividadeNativa('login-a', async () => { now = 2000; });
        await executarAtividadeNativa('login-a', async () => { now = 2000; });
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-a', 3499), true);
        assert.equal(atividadeNativaAutorizada('login-a', 3499), true);
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-a', 3501), false);
        assert.equal(atividadeNativaAutorizada('login-a', 3501), false);
        // Aguarda a conclusão da operação assíncrona: await assert.rejects(executarAtividadeNativa('login-a', async () => { throw new Error('cancel'); }))
        await assert.rejects(executarAtividadeNativa('login-a', async () => { throw new Error('cancel'); }));
        // Continua a instrução iniciada nas linhas anteriores: limparAtividadeNativa();
        limparAtividadeNativa();
        // Continua a instrução iniciada nas linhas anteriores: assert.equal(atividadeNativaAutorizada('login-a', now), false);
        assert.equal(atividadeNativaAutorizada('login-a', now), false);
    // Continua a instrução iniciada nas linhas anteriores: } finally { Date.now = original; limparAtividadeNativa(); }
    } finally { Date.now = original; limparAtividadeNativa(); }
// Fecha a estrutura aberta nas linhas anteriores.
});
