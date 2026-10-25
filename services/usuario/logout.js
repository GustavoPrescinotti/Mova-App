// Importa os módulos ou valores indicados: import { apiRequest } from '../api';
import { apiRequest } from '../api';
// Importa os módulos ou valores indicados: import { clearSession, getSession } from './usuarioStorage';
import { clearSession, getSession } from './usuarioStorage';

// Clears the server cookie and always removes the local credential.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function logout() {
export async function logout() {
    // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
    const session = await getSession();

    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Aguarda a conclusão da operação assíncrona: await apiRequest('/logout', {
        await apiRequest('/logout', {
            // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
            method: 'POST',
            // Continua a instrução iniciada nas linhas anteriores: credentials: 'include',
            credentials: 'include',
            // Continua a instrução iniciada nas linhas anteriores: headers: session?.accessToken
            headers: session?.accessToken
                // Continua a instrução iniciada nas linhas anteriores: ? {
                ? {
                    // Continua a instrução iniciada nas linhas anteriores: Authorization: `Bearer ${session.accessToken}`,
                    Authorization: `Bearer ${session.accessToken}`,
                // Fecha a estrutura aberta nas linhas anteriores.
                }
                // Continua a instrução iniciada nas linhas anteriores: : undefined,
                : undefined,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: } finally {
    } finally {
        // A local logout must complete even when the API is unavailable.
        // Aguarda a conclusão da operação assíncrona: await clearSession();
        await clearSession();
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
