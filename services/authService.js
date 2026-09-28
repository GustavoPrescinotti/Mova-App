import { apiRequest, ApiError } from './api';
import { saveSession } from './sessionStorage';

export async function login(cpf, password) {
    const response = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({
            cpf: cpf.replace(/\D/g, ''),
            senha: password,
        }),
    });

    if (!response?.access_token) {
        throw new ApiError('O servidor não retornou uma sessão válida.');
    }

    await saveSession(response);
    return response;
}

export function requestPasswordReset(email) {
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: email.trim().toLowerCase(),
            etapa: 1,
        }),
    });
}

export function verifyPasswordResetCode(email, code) {
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: email.trim().toLowerCase(),
            codigo: code,
            etapa: 2,
        }),
    });
}

export function resetPassword(email, code, password, passwordConfirmation) {
    return apiRequest('/redefinir_senha', {
        method: 'POST',
        body: JSON.stringify({
            email: email.trim().toLowerCase(),
            codigo: code,
            senha: password,
            confirmar_nova_senha: passwordConfirmation,
            etapa: 3,
        }),
    });
}
