// Importa a função utilitária para chamadas autenticadas com JWT e serializador de corpo JSON.
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Lista todos os usuários cadastrados na plataforma (pacientes, fisioterapeutas e administradores).
export async function listAllUsersAdm() {
    try {
        return await authenticatedRequest('/listar_usuarios_adm', {
            method: 'GET',
        });
    } catch {
        // Fallback caso a rota específica de administradores falhe, usa o catálogo geral de usuários.
        return await authenticatedRequest('/listar_usuario', {
            method: 'GET',
        });
    }
}

// Altera o status de ativação de qualquer usuário (0 = ativo, 1 = inativo).
export function updateUserStatus(userId, status) {
    return authenticatedRequest(`/alterar_status_usuario/${userId}`, {
        method: 'PUT',
        body: jsonBody({ status: Number(status) }),
    });
}

// Exclui ou desativa um usuário através da rota administrativa.
export function deleteUser(userId) {
    return authenticatedRequest(`/excluir_usuario/${userId}`, {
        method: 'DELETE',
    });
}
