import * as LocalAuthentication from 'expo-local-authentication';

/**
 * Solicita biometria somente quando o dispositivo possui o recurso e uma
 * impressão digital ou reconhecimento facial já foi cadastrado nele.
 */
export async function getBiometria() {
    const hasBiometricHardware = await LocalAuthentication.hasHardwareAsync();

    if (!hasBiometricHardware) {
        return false;
    }

    const hasEnrolledBiometrics = await LocalAuthentication.isEnrolledAsync();

    if (!hasEnrolledBiometrics) {
        return false;
    }

    const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Confirme sua identidade para entrar no Mova',
        cancelLabel: 'Usar senha',
    });

    return result.success;
}
