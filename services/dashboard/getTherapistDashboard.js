import { apiRequest, ApiError } from '../api';
import { getSession } from '../usuario/usuarioStorage';

export async function getTherapistDashboard() {
    const session = await getSession();

    if (!session?.accessToken) {
        throw new ApiError('Sessão não encontrada. Entre novamente.', 401);
    }

    return apiRequest('/dashboard/resumo', {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${session.accessToken}`,
        },
    });
}
