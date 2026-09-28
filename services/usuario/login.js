import { apiRequest, ApiError } from '../api';
import { saveSession } from './usuarioStorage';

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
