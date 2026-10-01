import { ApiError, apiRequest } from './api';
import { getSession } from './usuario/usuarioStorage';

export async function authenticatedRequest(path, options = {}) {
    const session = await getSession();

    if (!session?.accessToken) {
        throw new ApiError('Sessão não encontrada. Entre novamente.', 401);
    }

    return apiRequest(path, {
        ...options,
        headers: {
            Authorization: `Bearer ${session.accessToken}`,
            ...options.headers,
        },
    });
}

export function jsonBody(data) {
    return JSON.stringify(data);
}
