// Importa os módulos ou valores indicados: import { ApiError, apiRequest } from './api';
import { ApiError, apiRequest } from './api';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: getSession,
    getSession,
    // Continua a instrução iniciada nas linhas anteriores: invalidateSessionIfCurrent,
    invalidateSessionIfCurrent,
// Continua a instrução iniciada nas linhas anteriores: } from './usuario/usuarioStorage';
} from './usuario/usuarioStorage';

// Executes a protected request using the locally stored access token.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function authenticatedRequest(path, options = {}) {
export async function authenticatedRequest(path, options = {}) {
    // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
    const session = await getSession();

    // Controla este caminho condicional: if (!session?.accessToken) {
    if (!session?.accessToken) {
        // Sinaliza uma falha lançando este erro: throw new ApiError('Sessao nao encontrada. Entre novamente.', 401);
        throw new ApiError('Sessao nao encontrada. Entre novamente.', 401);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Devolve o resultado desta função: return await apiRequest(path, {
        return await apiRequest(path, {
            // Continua a instrução iniciada nas linhas anteriores: ...options,
            ...options,
            // Continua a instrução iniciada nas linhas anteriores: headers: {
            headers: {
                // Continua a instrução iniciada nas linhas anteriores: Authorization: `Bearer ${session.accessToken}`,
                Authorization: `Bearer ${session.accessToken}`,
                // Continua a instrução iniciada nas linhas anteriores: ...options.headers,
                ...options.headers,
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
    } catch (error) {
        // A genuine 401 invalidates only the token used by this request.
        // Controla este caminho condicional: if (error instanceof ApiError && error.status === 401) {
        if (error instanceof ApiError && error.status === 401) {
            // Aguarda a conclusão da operação assíncrona: await invalidateSessionIfCurrent(session.accessToken);
            await invalidateSessionIfCurrent(session.accessToken);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Sinaliza uma falha lançando este erro: throw error;
        throw error;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function jsonBody(data) {
export function jsonBody(data) {
    // Devolve o resultado desta função: return JSON.stringify(data);
    return JSON.stringify(data);
// Fecha a estrutura aberta nas linhas anteriores.
}
