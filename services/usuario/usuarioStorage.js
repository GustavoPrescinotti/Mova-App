// AsyncStorage is only used to migrate sessions created by older app versions.
// Access tokens are persisted in the operating system secure store instead.
// Importa os módulos ou valores indicados: import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Importa os módulos ou valores indicados: import * as SecureStore from 'expo-secure-store';
import * as SecureStore from 'expo-secure-store';
// Importa os módulos ou valores indicados: import { Platform } from 'react-native';
import { Platform } from 'react-native';

// Declara ou atualiza os dados usados por este trecho: const LEGACY_SESSION_KEY = '@mova:session';
const LEGACY_SESSION_KEY = '@mova:session';
// Android SecureStore accepts only alphanumerics plus '.', '-', and '_'.
// Keep the older @mova:session key only for AsyncStorage migration below.
// Declara ou atualiza os dados usados por este trecho: const SESSION_KEY = 'mova.session.v2';
const SESSION_KEY = 'mova.session.v2';
// Declara ou atualiza os dados usados por este trecho: const DEVICE_ID_KEY = 'mova.device-id.v1';
const DEVICE_ID_KEY = 'mova.device-id.v1';
// Declara ou atualiza os dados usados por este trecho: const SECURE_STORE_OPTIONS = {
const SECURE_STORE_OPTIONS = {
    // The token must not be included in an iCloud/iTunes backup or move to a
    // different device when a backup is restored.
    // Continua a instrução iniciada nas linhas anteriores: keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
// Fecha a estrutura aberta nas linhas anteriores.
};

// Navigation subscribes here so a server-side revocation can immediately
// remove protected screens after an authenticated request returns 401.
// Declara ou atualiza os dados usados por este trecho: const invalidationListeners = new Set();
const invalidationListeners = new Set();
// Declara ou atualiza os dados usados por este trecho: let sessionWriteQueue = Promise.resolve();
let sessionWriteQueue = Promise.resolve();

// Define uma função para agrupar este comportamento: function writeSession(operation) {
function writeSession(operation) {
    // Declara ou atualiza os dados usados por este trecho: const result = sessionWriteQueue.then(operation);
    const result = sessionWriteQueue.then(operation);
    // Atribui o valor calculado a partir desta expressão: sessionWriteQueue = result.catch(() => {});
    sessionWriteQueue = result.catch(() => {});
    // Devolve o resultado desta função: return result;
    return result;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: async function removeStoredSession() {
async function removeStoredSession() {
    // Aguarda a conclusão da operação assíncrona: await SecureStore.deleteItemAsync(SESSION_KEY);
    await SecureStore.deleteItemAsync(SESSION_KEY);
    // Aguarda a conclusão da operação assíncrona: await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
    await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function createDeviceId() {
function createDeviceId() {
    // Devolve o resultado desta função: return `mova-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
    return `mova-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getDeviceMetadata() {
export async function getDeviceMetadata() {
    // Declara ou atualiza os dados usados por este trecho: let deviceId = await SecureStore.getItemAsync(DEVICE_ID_KEY);
    let deviceId = await SecureStore.getItemAsync(DEVICE_ID_KEY);

    // Controla este caminho condicional: if (!deviceId) {
    if (!deviceId) {
        // Atribui o valor calculado a partir desta expressão: deviceId = createDeviceId();
        deviceId = createDeviceId();
        // Aguarda a conclusão da operação assíncrona: await SecureStore.setItemAsync(DEVICE_ID_KEY, deviceId, SECURE_STORE_OPTIONS);
        await SecureStore.setItemAsync(DEVICE_ID_KEY, deviceId, SECURE_STORE_OPTIONS);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const platform = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
    const platform = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: deviceId,
        deviceId,
        // Continua a instrução iniciada nas linhas anteriores: deviceName: `${platform} ${Platform.Version || ''}`.trim(),
        deviceName: `${platform} ${Platform.Version || ''}`.trim(),
        // Continua a instrução iniciada nas linhas anteriores: platform,
        platform,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function subscribeToSessionInvalidation(listener) {
export function subscribeToSessionInvalidation(listener) {
    // Continua a instrução iniciada nas linhas anteriores: invalidationListeners.add(listener);
    invalidationListeners.add(listener);
    // Devolve o resultado desta função: return () => invalidationListeners.delete(listener);
    return () => invalidationListeners.delete(listener);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function notifySessionInvalidated() {
export function notifySessionInvalidated() {
    // Continua a instrução iniciada nas linhas anteriores: invalidationListeners.forEach((listener) => listener());
    invalidationListeners.forEach((listener) => listener());
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function saveSession(loginResponse, device = null) {
export async function saveSession(loginResponse, device = null) {
    // Declara ou atualiza os dados usados por este trecho: const currentDevice = device || await getDeviceMetadata();
    const currentDevice = device || await getDeviceMetadata();
    // Declara ou atualiza os dados usados por este trecho: const session = {
    const session = {
        // Continua a instrução iniciada nas linhas anteriores: accessToken: loginResponse.access_token,
        accessToken: loginResponse.access_token,
        // Continua a instrução iniciada nas linhas anteriores: deviceId: currentDevice.deviceId,
        deviceId: currentDevice.deviceId,
        // Continua a instrução iniciada nas linhas anteriores: user: {
        user: {
            // Continua a instrução iniciada nas linhas anteriores: id: loginResponse.id_usuario,
            id: loginResponse.id_usuario,
            // Continua a instrução iniciada nas linhas anteriores: name: loginResponse.nome,
            name: loginResponse.nome,
            // Continua a instrução iniciada nas linhas anteriores: email: loginResponse.email,
            email: loginResponse.email,
            // Continua a instrução iniciada nas linhas anteriores: profileType: loginResponse.tipo_perfil,
            profileType: loginResponse.tipo_perfil,
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Aguarda a conclusão da operação assíncrona: await writeSession(() => SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session), SECURE_STORE
    await writeSession(() => SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session), SECURE_STORE_OPTIONS));
    // Devolve o resultado desta função: return session;
    return session;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getSession() {
export async function getSession() {
    // Declara ou atualiza os dados usados por este trecho: let storedSession = await SecureStore.getItemAsync(SESSION_KEY);
    let storedSession = await SecureStore.getItemAsync(SESSION_KEY);

    // One-time migration: remove the unencrypted legacy copy after persisting it
    // to Keychain (iOS) or Keystore (Android).
    // Controla este caminho condicional: if (!storedSession) {
    if (!storedSession) {
        // Declara ou atualiza os dados usados por este trecho: const legacySession = await AsyncStorage.getItem(LEGACY_SESSION_KEY);
        const legacySession = await AsyncStorage.getItem(LEGACY_SESSION_KEY);
        // Controla este caminho condicional: if (legacySession) {
        if (legacySession) {
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Continua a instrução iniciada nas linhas anteriores: JSON.parse(legacySession);
                JSON.parse(legacySession);
                // Aguarda a conclusão da operação assíncrona: await SecureStore.setItemAsync(SESSION_KEY, legacySession, SECURE_STORE_OPTIONS);
                await SecureStore.setItemAsync(SESSION_KEY, legacySession, SECURE_STORE_OPTIONS);
                // Aguarda a conclusão da operação assíncrona: await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
                await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
                // Atribui o valor calculado a partir desta expressão: storedSession = legacySession;
                storedSession = legacySession;
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Aguarda a conclusão da operação assíncrona: await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
                await AsyncStorage.removeItem(LEGACY_SESSION_KEY);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (!storedSession) {
    if (!storedSession) {
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Devolve o resultado desta função: return JSON.parse(storedSession);
        return JSON.parse(storedSession);
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Aguarda a conclusão da operação assíncrona: await SecureStore.deleteItemAsync(SESSION_KEY);
        await SecureStore.deleteItemAsync(SESSION_KEY);
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function updateSessionUser(userData) {
export async function updateSessionUser(userData) {
    // Devolve o resultado desta função: return writeSession(async () => {
    return writeSession(async () => {
        // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
        const session = await getSession();
        // Controla este caminho condicional: if (!session) return null;
        if (!session) return null;

        // Declara ou atualiza os dados usados por este trecho: const updatedSession = {
        const updatedSession = {
            // Continua a instrução iniciada nas linhas anteriores: ...session,
            ...session,
            // Continua a instrução iniciada nas linhas anteriores: user: {
            user: {
                // Continua a instrução iniciada nas linhas anteriores: ...session.user,
                ...session.user,
                // Continua a instrução iniciada nas linhas anteriores: ...userData,
                ...userData,
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        };

        // Aguarda a conclusão da operação assíncrona: await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(updatedSession), SECURE_STORE_OPTIONS);
        await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(updatedSession), SECURE_STORE_OPTIONS);
        // Devolve o resultado desta função: return updatedSession;
        return updatedSession;
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function clearSession() {
export async function clearSession() {
    // Aguarda a conclusão da operação assíncrona: await writeSession(removeStoredSession);
    await writeSession(removeStoredSession);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function invalidateSessionIfCurrent(accessToken) {
export async function invalidateSessionIfCurrent(accessToken) {
    // Controla este caminho condicional: if (!accessToken) return false;
    if (!accessToken) return false;
    // Devolve o resultado desta função: return writeSession(async () => {
    return writeSession(async () => {
        // Declara ou atualiza os dados usados por este trecho: const currentSession = await getSession();
        const currentSession = await getSession();
        // Controla este caminho condicional: if (currentSession?.accessToken !== accessToken) return false;
        if (currentSession?.accessToken !== accessToken) return false;
        // Aguarda a conclusão da operação assíncrona: await removeStoredSession();
        await removeStoredSession();
        // Continua a instrução iniciada nas linhas anteriores: notifySessionInvalidated();
        notifySessionInvalidated();
        // Devolve o resultado desta função: return true;
        return true;
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
