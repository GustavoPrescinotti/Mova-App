import { apiRequest } from '../api';
import { clearSession, getSession } from './usuarioStorage';

// Clears the server cookie and always removes the local credential.
export async function logout() {
    const session = await getSession();

    try {
        await apiRequest('/logout', {
            method: 'POST',
            credentials: 'include',
            headers: session?.accessToken
                ? {
                    Authorization: `Bearer ${session.accessToken}`,
                }
                : undefined,
        });
    } finally {
        // A local logout must complete even when the API is unavailable.
        await clearSession();
    }
}
