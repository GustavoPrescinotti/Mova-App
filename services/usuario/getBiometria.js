// Importa o AsyncStorage para guardar as preferências de biometria do usuário no aparelho.
import AsyncStorage from '@react-native-async-storage/async-storage';
// Importa o módulo oficial da Expo para autenticação biométrica (Touch ID, Face ID, impressão digital).
import * as LocalAuthentication from 'expo-local-authentication';

// Chave utilizada no armazenamento local para salvar se o usuário deseja entrar por biometria.
export const BIOMETRICS_PREF_KEY = '@mova:biometrics_enabled';

// Verifica se o dispositivo possui hardware biométrico compatível e se há biometria já cadastrada nele.
export async function isBiometricsConfigured() {
    try {
        // Checa se o dispositivo físico possui sensor biométrico disponível.
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        if (!hasHardware) return false;
        // Checa se o proprietário já cadastrou ao menos uma digital ou rosto nas configurações do sistema.
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        return isEnrolled;
    } catch {
        // Em caso de falha de leitura de hardware, retorna falso por segurança.
        return false;
    }
}

// Recupera a preferência salva pelo usuário nas opções de segurança do Mova.
export async function getBiometricsPreference() {
    try {
        // Lê a preferência salva no armazenamento local.
        const pref = await AsyncStorage.getItem(BIOMETRICS_PREF_KEY);
        // Se ainda não houver preferência definida, o comportamento padrão é considerado ativado.
        return pref !== 'false';
    } catch {
        // Se houver erro de leitura, assume verdadeiro por padrão.
        return true;
    }
}

// Salva a decisão do usuário de ativar ou desativar o login por biometria.
export async function setBiometricsPreference(enabled) {
    try {
        // Persiste o booleano como string 'true' ou 'false' no AsyncStorage.
        await AsyncStorage.setItem(BIOMETRICS_PREF_KEY, enabled ? 'true' : 'false');
    } catch {
        // Falha silenciosa no armazenamento para não travar a aplicação.
    }
}

// Executa o desafio biométrico nativo do aparelho para autenticar o usuário no aplicativo Mova.
export async function getBiometria() {
    // Verifica se o usuário permitiu o uso da biometria nas configurações do aplicativo.
    const isEnabled = await getBiometricsPreference();
    if (!isEnabled) {
        return false;
    }

    // Verifica se o aparelho possui biometria cadastrada e disponível.
    const isAvailable = await isBiometricsConfigured();
    if (!isAvailable) {
        return false;
    }

    try {
        // Dispara o diálogo oficial do sistema operacional (Android / iOS) solicitando digital ou rosto.
        const result = await LocalAuthentication.authenticateAsync({
            // Mensagem explicativa exibida no modal nativo.
            promptMessage: 'Confirme sua identidade para entrar no Mova',
            // Texto do botão para cancelar e optar por digitar a senha.
            cancelLabel: 'Usar senha',
            // A device PIN/passcode is not treated as biometric authentication.
            disableDeviceFallback: true,
            // Android accepts only hardware-backed strong biometrics here.
            biometricsSecurityLevel: 'strong',
        });

        // Retorna verdadeiro se a biometria foi reconhecida com sucesso.
        return result.success;
    } catch {
        // Retorna falso se o usuário cancelou ou se ocorreu algum erro no sensor.
        return false;
    }
}
