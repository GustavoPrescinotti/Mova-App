import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';

export const BIOMETRICS_PREF_KEY = '@mova:biometrics_enabled';

/**
 * Verifica se o hardware suporta biometria e se há biometria cadastrada.
 */
export async function isBiometricsConfigured() {
    try {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        if (!hasHardware) return false;
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        return isEnrolled;
    } catch {
        return false;
    }
}

/**
 * Retorna a preferência salva pelo usuário para biometria.
 */
export async function getBiometricsPreference() {
    try {
        const pref = await AsyncStorage.getItem(BIOMETRICS_PREF_KEY);
        // Ativo por padrão se não houver preferência salva ainda
        return pref !== 'false';
    } catch {
        return true;
    }
}

/**
 * Salva a preferência do usuário de biometria.
 */
export async function setBiometricsPreference(enabled) {
    try {
        await AsyncStorage.setItem(BIOMETRICS_PREF_KEY, enabled ? 'true' : 'false');
    } catch {
        // Falha silenciosa no armazenamento
    }
}

/**
 * Solicita biometria somente quando o dispositivo possui o recurso,
 * uma impressão digital ou reconhecimento facial está cadastrado e
 * o usuário permitiu nas preferências de segurança.
 */
export async function getBiometria() {
    const isEnabled = await getBiometricsPreference();
    if (!isEnabled) {
        return false;
    }

    const isAvailable = await isBiometricsConfigured();
    if (!isAvailable) {
        return false;
    }

    try {
        const result = await LocalAuthentication.authenticateAsync({
            promptMessage: 'Confirme sua identidade para entrar no Mova',
            cancelLabel: 'Usar senha',
        });

        return result.success;
    } catch {
        return false;
    }
}
