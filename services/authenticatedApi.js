import { ApiError, apiRequest } from './api';
import {
    clearSession,
    getDeviceMetadata,
    getSession,
    notifySessionInvalidated,
} from './usuario/usuarioStorage';

// Executes a protected request and binds it to both the locally stored token
// and the generated installation identifier.
export async function authenticatedRequest(path, options = {}) {
    const session = await getSession();

    if (!session?.accessToken) {
        throw new ApiError('Sessao nao encontrada. Entre novamente.', 401);
    }

    const device = await getDeviceMetadata();

    try {
        return await apiRequest(path, {
            ...options,
            headers: {
                Authorization: `Bearer ${session.accessToken}`,
                'X-Device-Id': device.deviceId,
                ...(session.sessionId ? { 'X-Session-Id': String(session.sessionId) } : {}),
                ...options.headers,
            },
        });
    } catch (error) {
        // A 401 includes tokens that expired or were revoked on another device.
        if (error instanceof ApiError && error.status === 401) {
            await clearSession();
            notifySessionInvalidated();
        }
        throw error;
    }
}

export function jsonBody(data) {
    return JSON.stringify(data);
}
