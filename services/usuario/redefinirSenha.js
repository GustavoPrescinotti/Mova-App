// Importa a função base para disparo de requisições HTTP da API.
import { apiRequest } from '../api';

// Normaliza o endereço de e-mail removendo espaços em branco e convertendo para minúsculas.
function normalizeEmail(email) {
    return email.trim().toLowerCase();
}

// Etapa 1: Solicita o envio do código de recuperação de 6 dígitos para o e-mail informado.
export function requestPasswordReset(email) {
    // Executa chamada POST para a rota de redefinição com etapa = 1.
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: normalizeEmail(email),
            etapa: 1,
        }),
    });
}

// Etapa 2: Valida se o código de 6 dígitos digitado pelo usuário confere com o enviado ao e-mail.
export function verifyPasswordResetCode(email, code) {
    // Executa chamada POST para a rota de redefinição com etapa = 2.
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: normalizeEmail(email),
            codigo: code,
            etapa: 2,
        }),
    });
}

// Etapa 3: Efetiva a gravação da nova senha e confirmação no banco de dados.
export function resetPassword(email, code, password, passwordConfirmation) {
    // Executa chamada POST enviando nova senha e confirmação com etapa = 3.
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: normalizeEmail(email),
            codigo: code,
            senha: password,
            confirmar_nova_senha: passwordConfirmation,
            etapa: 3,
        }),
    });
}
