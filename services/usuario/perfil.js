import { ApiError, apiRequest } from '../api';
import { getSession, saveSession, updateSessionUser } from './usuarioStorage';

async function requireSession() {
    const session = await getSession();

    if (!session?.user?.id || !session?.accessToken) {
        throw new ApiError('Sua sessão expirou. Entre novamente para continuar.', 401);
    }

    return session;
}

function authorizationHeader(accessToken) {
    return { Authorization: `Bearer ${accessToken}` };
}

export async function getUserProfile() {
    const session = await requireSession();

    return apiRequest(`/editar_usuario/${session.user.id}`, {
        method: 'GET',
        headers: authorizationHeader(session.accessToken),
    });
}

export async function updateUserProfile({ name, email, cpf, crefito, photo }) {
    const session = await requireSession();
    const formData = new FormData();

    formData.append('nome', name.trim());
    formData.append('email', email.trim().toLowerCase());
    formData.append('cpf', cpf.replace(/\D/g, ''));

    if (crefito) {
        formData.append('crefito', crefito.trim());
    }

    if (photo) {
        formData.append('foto_perfil', photo);
    }

    const response = await apiRequest(`/editar_usuario/${session.user.id}`, {
        method: 'POST',
        headers: authorizationHeader(session.accessToken),
        body: formData,
    });

    await updateSessionUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
    });

    return response;
}

export async function changeUserPassword(currentPassword, newPassword) {
    const session = await requireSession();
    const profile = await getUserProfile();
    const loginResponse = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({
            cpf: String(profile.cpf || '').replace(/\D/g, ''),
            senha: currentPassword,
        }),
    });

    if (!loginResponse?.access_token) {
        throw new ApiError('O servidor não retornou uma sessão válida.');
    }

    const formData = new FormData();
    formData.append('senha', newPassword);

    const response = await apiRequest(`/editar_usuario/${session.user.id}`, {
        method: 'POST',
        headers: authorizationHeader(loginResponse.access_token),
        body: formData,
    });

    await saveSession(loginResponse);
    return response;
}
