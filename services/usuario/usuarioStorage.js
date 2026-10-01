import AsyncStorage from '@react-native-async-storage/async-storage';

const SESSION_KEY = '@mova:session';

export async function saveSession(loginResponse) {
    const session = {
        accessToken: loginResponse.access_token,
        user: {
            id: loginResponse.id_usuario,
            name: loginResponse.nome,
            email: loginResponse.email,
            profileType: loginResponse.tipo_perfil,
        },
    };

    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
}

export async function getSession() {
    const storedSession = await AsyncStorage.getItem(SESSION_KEY);

    if (!storedSession) {
        return null;
    }

    try {
        return JSON.parse(storedSession);
    } catch {
        await AsyncStorage.removeItem(SESSION_KEY);
        return null;
    }
}

export async function updateSessionUser(userData) {
    const session = await getSession();

    if (!session) {
        return null;
    }

    const updatedSession = {
        ...session,
        user: {
            ...session.user,
            ...userData,
        },
    };

    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(updatedSession));
    return updatedSession;
}

export async function clearSession() {
    await AsyncStorage.removeItem(SESSION_KEY);
}
