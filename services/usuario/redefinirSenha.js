// Importa a função base para disparo de requisições HTTP da API.
// Importa os módulos ou valores indicados: import { apiRequest } from '../api';
import { apiRequest } from '../api';

// Normaliza o endereço de e-mail removendo espaços em branco e convertendo para minúsculas.
// Define uma função para agrupar este comportamento: function normalizeEmail(email) {
function normalizeEmail(email) {
    // Devolve o resultado desta função: return email.trim().toLowerCase();
    return email.trim().toLowerCase();
// Fecha a estrutura aberta nas linhas anteriores.
}

// Etapa 1: Solicita o envio do código de recuperação de 6 dígitos para o e-mail informado.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function requestPasswordReset(email) {
export function requestPasswordReset(email) {
    // Executa chamada POST para a rota de redefinição com etapa = 1.
    // Devolve o resultado desta função: return apiRequest('/redefinir_senha', {
    return apiRequest('/redefinir_senha', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: JSON.stringify({
        body: JSON.stringify({
            // Continua a instrução iniciada nas linhas anteriores: email: normalizeEmail(email),
            email: normalizeEmail(email),
            // Continua a instrução iniciada nas linhas anteriores: etapa: 1,
            etapa: 1,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Etapa 2: Valida se o código de 6 dígitos digitado pelo usuário confere com o enviado ao e-mail.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function verifyPasswordResetCode(email, code) {
export function verifyPasswordResetCode(email, code) {
    // Executa chamada POST para a rota de redefinição com etapa = 2.
    // Devolve o resultado desta função: return apiRequest('/redefinir_senha', {
    return apiRequest('/redefinir_senha', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: JSON.stringify({
        body: JSON.stringify({
            // Continua a instrução iniciada nas linhas anteriores: email: normalizeEmail(email),
            email: normalizeEmail(email),
            // Continua a instrução iniciada nas linhas anteriores: codigo: code,
            codigo: code,
            // Continua a instrução iniciada nas linhas anteriores: etapa: 2,
            etapa: 2,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Etapa 3: Efetiva a gravação da nova senha e confirmação no banco de dados.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function resetPassword(email, code, password, passwordConfirmation) {
export function resetPassword(email, code, password, passwordConfirmation) {
    // Executa chamada POST enviando nova senha e confirmação com etapa = 3.
    // Devolve o resultado desta função: return apiRequest('/redefinir_senha', {
    return apiRequest('/redefinir_senha', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: JSON.stringify({
        body: JSON.stringify({
            // Continua a instrução iniciada nas linhas anteriores: email: normalizeEmail(email),
            email: normalizeEmail(email),
            // Continua a instrução iniciada nas linhas anteriores: codigo: code,
            codigo: code,
            // Continua a instrução iniciada nas linhas anteriores: senha: password,
            senha: password,
            // Continua a instrução iniciada nas linhas anteriores: confirmar_nova_senha: passwordConfirmation,
            confirmar_nova_senha: passwordConfirmation,
            // Continua a instrução iniciada nas linhas anteriores: etapa: 3,
            etapa: 3,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
