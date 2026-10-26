// Importa os módulos ou valores indicados: import { apiRequest } from '../api';
import { apiRequest } from '../api';
// Importa os módulos ou valores indicados: import { clearSession, getSession } from './usuarioStorage';
import { clearSession, getSession } from './usuarioStorage';

// Encerra a sessão no servidor quando ele estiver disponível e sempre remove
// do aparelho a credencial local. Assim, falha de rede ou token expirado não
// prende o usuário dentro do aplicativo.
export async function logout() {
    const session = await getSession();
    let remoteSessionClosed = false;

    // A chamada remota serve para encerrar cookie e registrar a saída. Ela não
    // pode impedir o logout local caso o backend esteja fora do ar.
    if (session?.accessToken) {
        try {
            await apiRequest('/logout', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    Authorization: `Bearer ${session.accessToken}`,
                },
            });
            remoteSessionClosed = true;
        } catch (error) {
            // A falha remota é apenas diagnóstica. O token do aparelho será
            // apagado abaixo e a tela poderá voltar normalmente para o login.
            console.warn('[Logout] Não foi possível avisar o servidor:', error?.message);
        }
    }

    // Se esta etapa falhar, o erro deve chegar à tela, porque a credencial ainda
    // pode estar armazenada no aparelho. Nos demais casos, o logout está concluído.
    await clearSession();

    return { remoteSessionClosed };
}
