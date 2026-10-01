// Importa o módulo de armazenamento assíncrono chave-valor nativo do React Native.
import AsyncStorage from '@react-native-async-storage/async-storage';

// Chave identificadora única utilizada para armazenar a sessão ativa no dispositivo.
const SESSION_KEY = '@mova:session';

// Salva o token de acesso e os dados essenciais do usuário após o login.
export async function saveSession(loginResponse) {
    // Monta a estrutura padronizada da sessão para a aplicação móvel.
    const session = {
        // Token JWT utilizado para autorizar chamadas protegidas.
        accessToken: loginResponse.access_token,
        // Informações cadastrais básicas do usuário autenticado.
        user: {
            id: loginResponse.id_usuario,
            name: loginResponse.nome,
            email: loginResponse.email,
            profileType: loginResponse.tipo_perfil,
        },
    };

    // Grava a sessão serializada em formato JSON no AsyncStorage.
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
    // Retorna o objeto de sessão construído.
    return session;
}

// Recupera a sessão armazenada no aparelho para permitir login automático ou validações.
export async function getSession() {
    // Lê a string gravada sob a chave de sessão.
    const storedSession = await AsyncStorage.getItem(SESSION_KEY);

    // Se não houver nada salvo, retorna null.
    if (!storedSession) {
        return null;
    }

    try {
        // Faz o parse do texto para objeto JavaScript.
        return JSON.parse(storedSession);
    } catch {
        // Se a string estiver corrompida, remove a chave inválida e retorna null.
        await AsyncStorage.removeItem(SESSION_KEY);
        return null;
    }
}

// Atualiza dados específicos do usuário dentro da sessão salva sem perder o token.
export async function updateSessionUser(userData) {
    // Lê a sessão atualmente gravada.
    const session = await getSession();

    // Se nenhuma sessão ativa existir, não há o que atualizar.
    if (!session) {
        return null;
    }

    // Mescla os novos dados do usuário com os já existentes, mantendo o accessToken intacto.
    const updatedSession = {
        ...session,
        user: {
            ...session.user,
            ...userData,
        },
    };

    // Salva a sessão atualizada novamente no armazenamento local.
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(updatedSession));
    // Retorna a sessão após a atualização.
    return updatedSession;
}

// Limpa e destrói os dados da sessão gravados no aparelho (usado no logout).
export async function clearSession() {
    // Deleta a chave da sessão do AsyncStorage.
    await AsyncStorage.removeItem(SESSION_KEY);
}
