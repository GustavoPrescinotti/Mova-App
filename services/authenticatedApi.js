// Importa a classe de erro personalizada e a função genérica de requisição HTTP da API base.
import { ApiError, apiRequest } from './api';
// Importa o utilitário de persistência que recupera a sessão do usuário conectado.
import { getSession } from './usuario/usuarioStorage';

// Executa requisições HTTP adicionando automaticamente o token JWT de autorização do usuário logado.
export async function authenticatedRequest(path, options = {}) {
    // Busca os dados da sessão gravados no armazenamento local do dispositivo.
    const session = await getSession();

    // Caso não exista um token de acesso válido, interrompe o fluxo com erro 401 (Não Autorizado).
    if (!session?.accessToken) {
        throw new ApiError('Sessão não encontrada. Entre novamente.', 401);
    }

    // Encaminha a chamada para o apiRequest, injetando o cabeçalho Authorization Bearer.
    return apiRequest(path, {
        // Espalha as opções originais (método, body, etc.).
        ...options,
        // Mescla os cabeçalhos incluindo o token JWT.
        headers: {
            Authorization: `Bearer ${session.accessToken}`,
            ...options.headers,
        },
    });
}

// Converte convenientemente qualquer objeto Javascript para uma string no formato JSON.
export function jsonBody(data) {
    return JSON.stringify(data);
}
