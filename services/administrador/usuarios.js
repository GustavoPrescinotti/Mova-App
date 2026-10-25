// Importa a função utilitária para chamadas autenticadas com JWT e serializador de corpo JSON.
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Lista todos os usuários cadastrados na plataforma (pacientes, fisioterapeutas e administradores).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function listAllUsersAdm() {
export async function listAllUsersAdm() {
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Devolve o resultado desta função: return await authenticatedRequest('/listar_usuarios_adm', {
        return await authenticatedRequest('/listar_usuarios_adm', {
            // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
            method: 'GET',
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Fallback caso a rota específica de administradores falhe, usa o catálogo geral de usuários.
        // Devolve o resultado desta função: return await authenticatedRequest('/listar_usuario', {
        return await authenticatedRequest('/listar_usuario', {
            // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
            method: 'GET',
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Altera o status de ativação de qualquer usuário (0 = ativo, 1 = inativo).
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updateUserStatus(userId, status) {
export function updateUserStatus(userId, status) {
    // Devolve o resultado desta função: return authenticatedRequest(`/alterar_status_usuario/${userId}`, {
    return authenticatedRequest(`/alterar_status_usuario/${userId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({ status: Number(status) }),
        body: jsonBody({ status: Number(status) }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exclui ou desativa um usuário através da rota administrativa.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function deleteUser(userId) {
export function deleteUser(userId) {
    // Devolve o resultado desta função: return authenticatedRequest(`/excluir_usuario/${userId}`, {
    return authenticatedRequest(`/excluir_usuario/${userId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'DELETE',
        method: 'DELETE',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
