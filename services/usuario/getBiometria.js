// Importa o AsyncStorage para guardar as preferências de biometria do usuário no aparelho.
// Importa os módulos ou valores indicados: import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Importa o módulo oficial da Expo para autenticação biométrica (Touch ID, Face ID, impressão digital).
// Importa os módulos ou valores indicados: import * as LocalAuthentication from 'expo-local-authentication';
import * as LocalAuthentication from 'expo-local-authentication';

// Chave utilizada no armazenamento local para salvar se o usuário deseja entrar por biometria.
// Exporta a declaração ou valor indicado para uso em outros módulos: export const BIOMETRICS_PREF_KEY = '@mova:biometrics_enabled';
export const BIOMETRICS_PREF_KEY = '@mova:biometrics_enabled';

// Verifica se o dispositivo possui hardware biométrico compatível e se há biometria já cadastrada nele.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function isBiometricsConfigured() {
export async function isBiometricsConfigured() {
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Checa se o dispositivo físico possui sensor biométrico disponível.
        // Declara ou atualiza os dados usados por este trecho: const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        // Controla este caminho condicional: if (!hasHardware) return false;
        if (!hasHardware) return false;
        // Checa se o proprietário já cadastrou ao menos uma digital ou rosto nas configurações do sistema.
        // Declara ou atualiza os dados usados por este trecho: const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        // Devolve o resultado desta função: return isEnrolled;
        return isEnrolled;
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Em caso de falha de leitura de hardware, retorna falso por segurança.
        // Devolve o resultado desta função: return false;
        return false;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Recupera a preferência salva pelo usuário nas opções de segurança do Mova.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getBiometricsPreference() {
export async function getBiometricsPreference() {
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Lê a preferência salva no armazenamento local.
        // Declara ou atualiza os dados usados por este trecho: const pref = await AsyncStorage.getItem(BIOMETRICS_PREF_KEY);
        const pref = await AsyncStorage.getItem(BIOMETRICS_PREF_KEY);
        // Se ainda não houver preferência definida, o comportamento padrão é considerado ativado.
        // Devolve o resultado desta função: return pref !== 'false';
        return pref !== 'false';
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Se houver erro de leitura, assume verdadeiro por padrão.
        // Devolve o resultado desta função: return true;
        return true;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Salva a decisão do usuário de ativar ou desativar o login por biometria.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function setBiometricsPreference(enabled) {
export async function setBiometricsPreference(enabled) {
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Persiste o booleano como string 'true' ou 'false' no AsyncStorage.
        // Aguarda a conclusão da operação assíncrona: await AsyncStorage.setItem(BIOMETRICS_PREF_KEY, enabled ? 'true' : 'false');
        await AsyncStorage.setItem(BIOMETRICS_PREF_KEY, enabled ? 'true' : 'false');
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Falha silenciosa no armazenamento para não travar a aplicação.
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Executa o desafio biométrico nativo do aparelho para autenticar o usuário no aplicativo Mova.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getBiometria() {
export async function getBiometria() {
    // Verifica se o usuário permitiu o uso da biometria nas configurações do aplicativo.
    // Declara ou atualiza os dados usados por este trecho: const isEnabled = await getBiometricsPreference();
    const isEnabled = await getBiometricsPreference();
    // Controla este caminho condicional: if (!isEnabled) {
    if (!isEnabled) {
        // Devolve o resultado desta função: return false;
        return false;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Verifica se o aparelho possui biometria cadastrada e disponível.
    // Declara ou atualiza os dados usados por este trecho: const isAvailable = await isBiometricsConfigured();
    const isAvailable = await isBiometricsConfigured();
    // Controla este caminho condicional: if (!isAvailable) {
    if (!isAvailable) {
        // Devolve o resultado desta função: return false;
        return false;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Dispara o diálogo oficial do sistema operacional (Android / iOS) solicitando digital ou rosto.
        // Declara ou atualiza os dados usados por este trecho: const result = await LocalAuthentication.authenticateAsync({
        const result = await LocalAuthentication.authenticateAsync({
            // Mensagem explicativa exibida no modal nativo.
            // Continua a instrução iniciada nas linhas anteriores: promptMessage: 'Confirme sua identidade para entrar no Mova',
            promptMessage: 'Confirme sua identidade para entrar no Mova',
            // Texto do botão para cancelar e optar por digitar a senha.
            // Continua a instrução iniciada nas linhas anteriores: cancelLabel: 'Usar senha',
            cancelLabel: 'Usar senha',
            // A device PIN/passcode is not treated as biometric authentication.
            // Continua a instrução iniciada nas linhas anteriores: disableDeviceFallback: true,
            disableDeviceFallback: true,
            // Android accepts only hardware-backed strong biometrics here.
            // Continua a instrução iniciada nas linhas anteriores: biometricsSecurityLevel: 'strong',
            biometricsSecurityLevel: 'strong',
        // Fecha a estrutura aberta nas linhas anteriores.
        });

        // Retorna verdadeiro se a biometria foi reconhecida com sucesso.
        // Devolve o resultado desta função: return result.success;
        return result.success;
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Retorna falso se o usuário cancelou ou se ocorreu algum erro no sensor.
        // Devolve o resultado desta função: return false;
        return false;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
