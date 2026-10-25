// Importa a função utilitária para requisições autenticadas e serializador JSON.
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Cadastra um novo administrador no sistema.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function createAdmin(data) {
export function createAdmin(data) {
    // Devolve o resultado desta função: return authenticatedRequest('/cadastrar_adm', {
    return authenticatedRequest('/cadastrar_adm', {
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

// Atualiza os dados de uma conta administrativa existente.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updateAdmin(adminId, data) {
export function updateAdmin(adminId, data) {
    // Declara ou atualiza os dados usados por este trecho: const payload = {
    const payload = {
        // Continua a instrução iniciada nas linhas anteriores: nome: data.nome,
        nome: data.nome,
        // Continua a instrução iniciada nas linhas anteriores: email: data.email,
        email: data.email,
        // Continua a instrução iniciada nas linhas anteriores: cpf: String(data.cpf || '').replace(/\D/g, ''),
        cpf: String(data.cpf || '').replace(/\D/g, ''),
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

    // Devolve o resultado desta função: return authenticatedRequest(`/editar_adm/${adminId}`, {
    return authenticatedRequest(`/editar_adm/${adminId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody(payload),
        body: jsonBody(payload),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Inativa uma conta administrativa no sistema.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function inactivateAdmin(adminId) {
export function inactivateAdmin(adminId) {
    // Devolve o resultado desta função: return authenticatedRequest(`/inativar_adm/${adminId}`, {
    return authenticatedRequest(`/inativar_adm/${adminId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
