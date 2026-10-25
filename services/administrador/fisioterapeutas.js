// Importa a função utilitária para requisições autenticadas e serializador JSON.
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Cadastra um novo fisioterapeuta na plataforma via rota administrativa.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function createPhysiotherapist(data) {
export function createPhysiotherapist(data) {
    // Devolve o resultado desta função: return authenticatedRequest('/cadastrar_fisioterapeuta', {
    return authenticatedRequest('/cadastrar_fisioterapeuta', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({
        body: jsonBody({
            // Continua a instrução iniciada nas linhas anteriores: nome: data.nome,
            nome: data.nome,
            // Continua a instrução iniciada nas linhas anteriores: email: data.email,
            email: data.email,
            // Continua a instrução iniciada nas linhas anteriores: cpf: String(data.cpf || '').replace(/\D/g, ''),
            cpf: String(data.cpf || '').replace(/\D/g, ''),
            // Continua a instrução iniciada nas linhas anteriores: crefito: data.crefito,
            crefito: data.crefito,
            // Continua a instrução iniciada nas linhas anteriores: especialidade: data.especialidade || '',
            especialidade: data.especialidade || '',
            // Continua a instrução iniciada nas linhas anteriores: status: Number(data.status ?? 0),
            status: Number(data.status ?? 0),
            // Continua a instrução iniciada nas linhas anteriores: senha: data.senha,
            senha: data.senha,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Atualiza os dados de um fisioterapeuta existente pelo ID.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updatePhysiotherapist(physiotherapistId, data) {
export function updatePhysiotherapist(physiotherapistId, data) {
    // Declara ou atualiza os dados usados por este trecho: const payload = {
    const payload = {
        // Continua a instrução iniciada nas linhas anteriores: nome: data.nome,
        nome: data.nome,
        // Continua a instrução iniciada nas linhas anteriores: email: data.email,
        email: data.email,
        // Continua a instrução iniciada nas linhas anteriores: cpf: String(data.cpf || '').replace(/\D/g, ''),
        cpf: String(data.cpf || '').replace(/\D/g, ''),
        // Continua a instrução iniciada nas linhas anteriores: crefito: data.crefito,
        crefito: data.crefito,
        // Continua a instrução iniciada nas linhas anteriores: especialidade: data.especialidade || '',
        especialidade: data.especialidade || '',
        // Continua a instrução iniciada nas linhas anteriores: status: Number(data.status ?? 0),
        status: Number(data.status ?? 0),
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Controla este caminho condicional: if (data.senha && String(data.senha).trim()) {
    if (data.senha && String(data.senha).trim()) {
        // Atribui o valor calculado a partir desta expressão: payload.senha = String(data.senha).trim();
        payload.senha = String(data.senha).trim();
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return authenticatedRequest(`/editar_fisioterapeuta/${physiotherapistId}`, {
    return authenticatedRequest(`/editar_fisioterapeuta/${physiotherapistId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody(payload),
        body: jsonBody(payload),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Altera o status (ativo/inativo) de um fisioterapeuta especificamente.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updatePhysiotherapistStatus(physiotherapistId, status) {
export function updatePhysiotherapistStatus(physiotherapistId, status) {
    // Devolve o resultado desta função: return authenticatedRequest(`/alterar_status_fisioterapeuta/${physiotherapistId}`, {
    return authenticatedRequest(`/alterar_status_fisioterapeuta/${physiotherapistId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({ status: Number(status) }),
        body: jsonBody({ status: Number(status) }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Remove um fisioterapeuta do sistema (ou orienta inativação se possuir vínculos clínicos).
// Exporta a declaração ou valor indicado para uso em outros módulos: export function deletePhysiotherapist(physiotherapistId) {
export function deletePhysiotherapist(physiotherapistId) {
    // Devolve o resultado desta função: return authenticatedRequest(`/deletar_fisioterapeuta/${physiotherapistId}`, {
    return authenticatedRequest(`/deletar_fisioterapeuta/${physiotherapistId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'DELETE',
        method: 'DELETE',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
