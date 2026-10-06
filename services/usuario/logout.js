// Importa a função base para disparo de chamadas HTTP.
import { apiRequest } from '../api';
// Importa as funções para recuperar e limpar a sessão persistida no aparelho.
import { clearSession, getSession } from './usuarioStorage';
import { unregisterPushToken } from '../pushNotifications';

// Realiza o logout do usuário, invalidando o token no backend e limpando o armazenamento local.
export async function logout() {
    // Recupera a sessão atual para obter o token que será revogado.
    const session = await getSession();

    // Desvincula o token push antes de revogar a credencial usada pela API.
    await unregisterPushToken();

    // Notifica o backend sobre o encerramento da sessão ativa.
    await apiRequest('/logout', {
        method: 'POST',
        credentials: 'include',
        // Se houver token JWT, envia no cabeçalho Authorization Bearer.
        headers: session?.accessToken
            ? { Authorization: `Bearer ${session.accessToken}` }
            : undefined,
    });

    // Remove todos os dados locais de sessão gravados no AsyncStorage.
    await clearSession();
}
