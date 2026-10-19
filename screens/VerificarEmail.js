import { Text, TextInput } from '../components/AccessibleText';
// Tela que recebe e valida o código de seis dígitos enviado por e-mail.
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    View,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Platform,
} from 'react-native';
import {
    requestPasswordReset,
    verifyPasswordResetCode,
} from '../services/usuario/redefinirSenha';

// Recebe o e-mail da tela anterior e controla a navegação do fluxo.
export default function VerificarEmail({ navigation, route }) {
    // Armazena cada um dos seis dígitos em uma posição separada.
    const [code, setCode] = useState(['', '', '', '', '', '']);
    // Controla o carregamento da validação e do reenvio.
    const [carregando, setCarregando] = useState(false);
    const [reenviando, setReenviando] = useState(false);
    const [secondsUntilResend, setSecondsUntilResend] = useState(45);
    // Guarda referências para mover automaticamente o foco entre os campos.
    const inputsRef = useRef([]);
    // Recupera o e-mail recebido da tela de redefinição.
    const email = route?.params?.email || '';

    // Atualiza a contagem regressiva para o botão de reenviar código.
    useEffect(() => {
        if (secondsUntilResend <= 0) {
            return undefined;
        }

        const timer = setTimeout(
            () => setSecondsUntilResend((currentSeconds) => currentSeconds - 1),
            1000,
        );

        // Limpa o temporizador ao atualizar a tela ou sair dela.
        return () => clearTimeout(timer);
    }, [secondsUntilResend]);

    // Aceita somente um número por campo e pula para o próximo campo.
    const handleChangeText = (text, index) => {
        const digit = text.replace(/\D/g, '').slice(-1);
        const newCode = [...code];
        newCode[index] = digit;
        setCode(newCode);

        if (digit && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    // Junta os seis dígitos e envia o código para validação.
    const handleVerifyCode = async () => {
        const completeCode = code.join('');

        if (completeCode.length !== 6) {
            Alert.alert('Atenção', 'Digite os seis números do código.');
            return;
        }

        try {
            setCarregando(true);
            await verifyPasswordResetCode(email, completeCode);
            navigation.navigate('NovaSenha', { email, codigo: completeCode });
        } catch (error) {
            Alert.alert('Código não validado', error.message);
        } finally {
            setCarregando(false);
        }
    };

    // Pede um novo código quando a contagem regressiva termina.
    const handleResendCode = async () => {
        if (secondsUntilResend > 0 || reenviando) {
            return;
        }

        try {
            setReenviando(true);
            await requestPasswordReset(email);
            setSecondsUntilResend(45);
            Alert.alert('Código reenviado', `Enviamos um novo código para ${email}.`);
        } catch (error) {
            Alert.alert('Não foi possível reenviar', error.message);
        } finally {
            setReenviando(false);
        }
    };

    // Ao apagar uma caixa vazia, move o foco para a caixa anterior.
    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
                <Text style={styles.title}>Verifique seu e-mail</Text>
                <Text style={styles.subtitle}>
                    Enviamos um código de 6 dígitos para{'\n'}{email}
                </Text>

                {/* Inputs de Código */}
                {/* Mostra os seis campos usados para digitar o código recebido. */}
                <View style={styles.otpContainer}>
                    {code.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(ref) => (inputsRef.current[index] = ref)}
                            style={styles.otpBox}
                            keyboardType="number-pad"
                            maxLength={1}
                            value={digit}
                            onChangeText={(text) => handleChangeText(text, index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                        />
                    ))}
                </View>

                {/* Botão Validar */}
                {/* Confirma o código informado. */}
                <TouchableOpacity
                    style={[styles.primaryButton, carregando && styles.disabledButton]}
                    activeOpacity={0.8}
                    disabled={carregando}
                    onPress={handleVerifyCode}
                >
                    {carregando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.primaryButtonText}>Validar código</Text>
                    )}
                </TouchableOpacity>

                {/* Reenviar Código */}
                {/* Controla o reenvio do código e exibe o tempo restante. */}
                <TouchableOpacity
                    disabled={secondsUntilResend > 0 || reenviando}
                    onPress={handleResendCode}
                    style={styles.resendContainer}
                >
                    <Text
                        style={[
                            styles.resendText,
                            secondsUntilResend > 0 && styles.resendTextDisabled,
                        ]}
                    >
                        {reenviando
                            ? 'Reenviando código...'
                            : secondsUntilResend > 0
                                ? `Reenviar código em 00:${String(secondsUntilResend).padStart(2, '0')}`
                                : 'Reenviar código'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    // Fundo e espaçamento geral da tela.
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    content: {
        paddingHorizontal: 24,
        marginTop: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
        marginBottom: 32,
    },
    // Distribui as seis caixas de código em uma única linha.
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    // Estilo de cada posição numérica do código.
    otpBox: {
        width: 48,
        height: 56,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '700',
        color: '#0D172A',
    },
    primaryButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#1363DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    disabledButton: {
        opacity: 0.7,
    },
    resendContainer: {
        alignItems: 'center',
    },
    resendText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1363DF',
    },
    resendTextDisabled: {
        color: '#64748B',
    },
});
        // Cria um temporizador que diminui um segundo por vez.
        // Remove qualquer caractere que não seja número.
        // Move o cursor para a próxima caixa após digitar um número.
        // Exige o preenchimento completo antes da chamada à API.
            // Abre a tela de nova senha somente após o código ser validado.
