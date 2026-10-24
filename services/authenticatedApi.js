import { ApiError, apiRequest } from './api';
import {
    getSession,
    invalidateSessionIfCurrent,
} from './usuario/usuarioStorage';

// Executes a protected request using the locally stored access token.
export async function authenticatedRequest(path, options = {}) {
    const session = await getSession();

    if (!session?.accessToken) {
        throw new ApiError('Sessao nao encontrada. Entre novamente.', 401);
    }

    try {
        return await apiRequest(path, {
            ...options,
            headers: {
                Authorization: `Bearer ${session.accessToken}`,
                ...options.headers,
            },
        });
    } catch (error) {
        // A genuine 401 invalidates only the token used by this request.
        if (error instanceof ApiError && error.status === 401) {
            await invalidateSessionIfCurrent(session.accessToken);
        }
        throw error;
    }
}

export function jsonBody(data) {
    return JSON.stringify(data);
}
