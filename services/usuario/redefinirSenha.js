import { apiRequest } from '../api';

function normalizeEmail(email) {
    return email.trim().toLowerCase();
}

export function requestPasswordReset(email) {
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: normalizeEmail(email),
            etapa: 1,
        }),
    });
}

export function verifyPasswordResetCode(email, code) {
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: normalizeEmail(email),
            codigo: code,
            etapa: 2,
        }),
    });
}

export function resetPassword(email, code, password, passwordConfirmation) {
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
