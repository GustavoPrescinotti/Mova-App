// Importa a função utilitária para requisições autenticadas e serializador JSON.
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Cadastra um novo fisioterapeuta na plataforma via rota administrativa.
export function createPhysiotherapist(data) {
    return authenticatedRequest('/cadastrar_fisioterapeuta', {
        method: 'POST',
        body: jsonBody({
            nome: data.nome,
            email: data.email,
            cpf: String(data.cpf || '').replace(/\D/g, ''),
            crefito: data.crefito,
            especialidade: data.especialidade || '',
            status: Number(data.status ?? 0),
            senha: data.senha,
        }),
    });
}

// Atualiza os dados de um fisioterapeuta existente pelo ID.
export function updatePhysiotherapist(physiotherapistId, data) {
    const payload = {
        nome: data.nome,
        email: data.email,
        cpf: String(data.cpf || '').replace(/\D/g, ''),
        crefito: data.crefito,
        especialidade: data.especialidade || '',
        status: Number(data.status ?? 0),
    };

    if (data.senha && String(data.senha).trim()) {
        payload.senha = String(data.senha).trim();
    }

    return authenticatedRequest(`/editar_fisioterapeuta/${physiotherapistId}`, {
        method: 'PUT',
        body: jsonBody(payload),
    });
}

// Altera o status (ativo/inativo) de um fisioterapeuta especificamente.
export function updatePhysiotherapistStatus(physiotherapistId, status) {
    return authenticatedRequest(`/alterar_status_fisioterapeuta/${physiotherapistId}`, {
        method: 'PUT',
        body: jsonBody({ status: Number(status) }),
    });
}

// Remove um fisioterapeuta do sistema (ou orienta inativação se possuir vínculos clínicos).
export function deletePhysiotherapist(physiotherapistId) {
    return authenticatedRequest(`/deletar_fisioterapeuta/${physiotherapistId}`, {
        method: 'DELETE',
    });
}
