import { apiRequest } from '../api';
import { clearSession, getSession } from './usuarioStorage';

export async function logout() {
    const session = await getSession();

    await apiRequest('/logout', {
        method: 'POST',
        credentials: 'include',
        headers: session?.accessToken
            ? { Authorization: `Bearer ${session.accessToken}` }
            : undefined,
    });

    await clearSession();
}
