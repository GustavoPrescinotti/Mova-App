// Importa a função utilitária para requisições autenticadas e serializador JSON.
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Cadastra um novo administrador no sistema.
export function createAdmin(data) {
    return authenticatedRequest('/cadastrar_adm', {
        method: 'POST',
        body: jsonBody({
            nome: data.nome,
            email: data.email,
            cpf: String(data.cpf || '').replace(/\D/g, ''),
            status: Number(data.status ?? 0),
            senha: data.senha,
        }),
    });
}

// Atualiza os dados de uma conta administrativa existente.
export function updateAdmin(adminId, data) {
    const payload = {
        nome: data.nome,
        email: data.email,
        cpf: String(data.cpf || '').replace(/\D/g, ''),
        status: Number(data.status ?? 0),
    };

    if (data.senha && String(data.senha).trim()) {
        payload.senha = String(data.senha).trim();
    }

    return authenticatedRequest(`/editar_adm/${adminId}`, {
        method: 'PUT',
        body: jsonBody(payload),
    });
}

// Inativa uma conta administrativa no sistema.
export function inactivateAdmin(adminId) {
    return authenticatedRequest(`/inativar_adm/${adminId}`, {
        method: 'PUT',
    });
}
