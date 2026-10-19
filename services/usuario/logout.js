import { apiRequest } from '../api';
import { clearSession, getSession } from './usuarioStorage';

// Revokes the current device remotely and always clears its local credential.
export async function logout() {
    const session = await getSession();

    try {
        await apiRequest('/logout', {
            method: 'POST',
            credentials: 'include',
            headers: session?.accessToken
                ? {
                    Authorization: `Bearer ${session.accessToken}`,
                    ...(session.sessionId ? { 'X-Session-Id': String(session.sessionId) } : {}),
                }
                : undefined,
        });
    } finally {
        // A local logout must complete even when the API is unavailable.
        await clearSession();
    }
}
