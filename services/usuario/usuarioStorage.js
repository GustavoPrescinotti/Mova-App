// AsyncStorage is only used to migrate sessions created by older app versions.
// Access tokens are persisted in the operating system secure store instead.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const LEGACY_SESSION_KEY = '@mova:session';
// Android SecureStore accepts only alphanumerics plus '.', '-', and '_'.
// Keep the older @mova:session key only for AsyncStorage migration below.
const SESSION_KEY = 'mova.session.v2';
const DEVICE_ID_KEY = 'mova.device-id.v1';
const SECURE_STORE_OPTIONS = {
    // The token must not be included in an iCloud/iTunes backup or move to a
    // different device when a backup is restored.
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

// Navigation subscribes here so a server-side revocation can immediately
// remove protected screens after an authenticated request returns 401.
const invalidationListeners = new Set();
let sessionWriteQueue = Promise.resolve();

function writeSession(operation) {
    const result = sessionWriteQueue.then(operation);
    sessionWriteQueue = result.catch(() => {});
    return result;
}

async function removeStoredSession() {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
}

function createDeviceId() {
    return `mova-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
}

export async function getDeviceMetadata() {
    let deviceId = await SecureStore.getItemAsync(DEVICE_ID_KEY);

    if (!deviceId) {
        deviceId = createDeviceId();
        await SecureStore.setItemAsync(DEVICE_ID_KEY, deviceId, SECURE_STORE_OPTIONS);
    }

    const platform = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
    return {
        deviceId,
        deviceName: `${platform} ${Platform.Version || ''}`.trim(),
        platform,
    };
}

export function subscribeToSessionInvalidation(listener) {
    invalidationListeners.add(listener);
    return () => invalidationListeners.delete(listener);
}

export function notifySessionInvalidated() {
    invalidationListeners.forEach((listener) => listener());
}

export async function saveSession(loginResponse, device = null) {
    const currentDevice = device || await getDeviceMetadata();
    const session = {
        accessToken: loginResponse.access_token,
        deviceId: currentDevice.deviceId,
        user: {
            id: loginResponse.id_usuario,
            name: loginResponse.nome,
            email: loginResponse.email,
            profileType: loginResponse.tipo_perfil,
        },
    };

    await writeSession(() => SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session), SECURE_STORE_OPTIONS));
    return session;
}

export async function getSession() {
    let storedSession = await SecureStore.getItemAsync(SESSION_KEY);

    // One-time migration: remove the unencrypted legacy copy after persisting it
    // to Keychain (iOS) or Keystore (Android).
    if (!storedSession) {
        const legacySession = await AsyncStorage.getItem(LEGACY_SESSION_KEY);
        if (legacySession) {
            try {
                JSON.parse(legacySession);
                await SecureStore.setItemAsync(SESSION_KEY, legacySession, SECURE_STORE_OPTIONS);
                await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
                storedSession = legacySession;
            } catch {
                await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
            }
        }
    }

    if (!storedSession) {
        return null;
    }

    try {
        return JSON.parse(storedSession);
    } catch {
        await SecureStore.deleteItemAsync(SESSION_KEY);
        return null;
    }
}

export async function updateSessionUser(userData) {
    return writeSession(async () => {
        const session = await getSession();
        if (!session) return null;

        const updatedSession = {
            ...session,
            user: {
                ...session.user,
                ...userData,
            },
        };

        await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(updatedSession), SECURE_STORE_OPTIONS);
        return updatedSession;
    });
}

export async function clearSession() {
    await writeSession(removeStoredSession);
}

export async function invalidateSessionIfCurrent(accessToken) {
    if (!accessToken) return false;
    return writeSession(async () => {
        const currentSession = await getSession();
        if (currentSession?.accessToken !== accessToken) return false;
        await removeStoredSession();
        notifySessionInvalidated();
        return true;
    });
}
