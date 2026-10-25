// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Tela que recebe e valida o código de seis dígitos enviado por e-mail.
// Importa os módulos ou valores indicados: import React, { useEffect, useRef, useState } from 'react';
import React, { useEffect, useRef, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: SafeAreaView,
    SafeAreaView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: requestPasswordReset,
    requestPasswordReset,
    // Continua a instrução iniciada nas linhas anteriores: verifyPasswordResetCode,
    verifyPasswordResetCode,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/usuario/redefinirSenha';
} from '../services/usuario/redefinirSenha';

// Recebe o e-mail da tela anterior e controla a navegação do fluxo.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function VerificarEmail({ navigation, route }) {
export default function VerificarEmail({ navigation, route }) {
    // Armazena cada um dos seis dígitos em uma posição separada.
    // Declara ou atualiza os dados usados por este trecho: const [code, setCode] = useState(['', '', '', '', '', '']);
    const [code, setCode] = useState(['', '', '', '', '', '']);
    // Controla o carregamento da validação e do reenvio.
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(false);
    const [carregando, setCarregando] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [reenviando, setReenviando] = useState(false);
    const [reenviando, setReenviando] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [secondsUntilResend, setSecondsUntilResend] = useState(45);
    const [secondsUntilResend, setSecondsUntilResend] = useState(45);
    // Guarda referências para mover automaticamente o foco entre os campos.
    // Declara ou atualiza os dados usados por este trecho: const inputsRef = useRef([]);
    const inputsRef = useRef([]);
    // Recupera o e-mail recebido da tela de redefinição.
    // Declara ou atualiza os dados usados por este trecho: const email = route?.params?.email || '';
    const email = route?.params?.email || '';

    // Atualiza a contagem regressiva para o botão de reenviar código.
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (secondsUntilResend <= 0) {
        if (secondsUntilResend <= 0) {
            // Devolve o resultado desta função: return undefined;
            return undefined;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Declara ou atualiza os dados usados por este trecho: const timer = setTimeout(
        const timer = setTimeout(
            // Abre ou continua uma estrutura de dados ou chamada: () => setSecondsUntilResend((currentSeconds) => currentSeconds - 1),
            () => setSecondsUntilResend((currentSeconds) => currentSeconds - 1),
            // Continua a instrução iniciada nas linhas anteriores: 1000,
            1000,
        // Fecha a estrutura aberta nas linhas anteriores.
        );

        // Limpa o temporizador ao atualizar a tela ou sair dela.
        // Devolve o resultado desta função: return () => clearTimeout(timer);
        return () => clearTimeout(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [secondsUntilResend]);
    }, [secondsUntilResend]);

    // Aceita somente um número por campo e pula para o próximo campo.
    // Declara ou atualiza os dados usados por este trecho: const handleChangeText = (text, index) => {
    const handleChangeText = (text, index) => {
        // Declara ou atualiza os dados usados por este trecho: const digit = text.replace(/\D/g, '').slice(-1);
        const digit = text.replace(/\D/g, '').slice(-1);
        // Declara ou atualiza os dados usados por este trecho: const newCode = [...code];
        const newCode = [...code];
        // Atribui o valor calculado a partir desta expressão: newCode[index] = digit;
        newCode[index] = digit;
        // Continua a instrução iniciada nas linhas anteriores: setCode(newCode);
        setCode(newCode);

        // Controla este caminho condicional: if (digit && index < 5) {
        if (digit && index < 5) {
            // Continua a instrução iniciada nas linhas anteriores: inputsRef.current[index + 1]?.focus();
            inputsRef.current[index + 1]?.focus();
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Junta os seis dígitos e envia o código para validação.
    // Declara ou atualiza os dados usados por este trecho: const handleVerifyCode = async () => {
    const handleVerifyCode = async () => {
        // Declara ou atualiza os dados usados por este trecho: const completeCode = code.join('');
        const completeCode = code.join('');

        // Controla este caminho condicional: if (completeCode.length !== 6) {
        if (completeCode.length !== 6) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Atenção', 'Digite os seis números do código.');
            Alert.alert('Atenção', 'Digite os seis números do código.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
            setCarregando(true);
            // Aguarda a conclusão da operação assíncrona: await verifyPasswordResetCode(email, completeCode);
            await verifyPasswordResetCode(email, completeCode);
            // Continua a instrução iniciada nas linhas anteriores: navigation.navigate('NovaSenha', { email, codigo: completeCode });
            navigation.navigate('NovaSenha', { email, codigo: completeCode });
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Código não validado', error.message);
            Alert.alert('Código não validado', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Pede um novo código quando a contagem regressiva termina.
    // Declara ou atualiza os dados usados por este trecho: const handleResendCode = async () => {
    const handleResendCode = async () => {
        // Controla este caminho condicional: if (secondsUntilResend > 0 || reenviando) {
        if (secondsUntilResend > 0 || reenviando) {
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setReenviando(true);
            setReenviando(true);
            // Aguarda a conclusão da operação assíncrona: await requestPasswordReset(email);
            await requestPasswordReset(email);
            // Continua a instrução iniciada nas linhas anteriores: setSecondsUntilResend(45);
            setSecondsUntilResend(45);
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Código reenviado', `Enviamos um novo código para ${email}.`);
            Alert.alert('Código reenviado', `Enviamos um novo código para ${email}.`);
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível reenviar', error.message);
            Alert.alert('Não foi possível reenviar', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setReenviando(false);
            setReenviando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Ao apagar uma caixa vazia, move o foco para a caixa anterior.
    // Declara ou atualiza os dados usados por este trecho: const handleKeyPress = (e, index) => {
    const handleKeyPress = (e, index) => {
        // Controla este caminho condicional: if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
        if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            // Continua a instrução iniciada nas linhas anteriores: inputsRef.current[index - 1]?.focus();
            inputsRef.current[index - 1]?.focus();
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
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
                        // Insere este elemento na interface: <TextInput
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
                        // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                        <ActivityIndicator color="#FFFFFF" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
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
                            // Continua a instrução iniciada nas linhas anteriores: ? 'Reenviando código...'
                            ? 'Reenviando código...'
                            // Continua a instrução iniciada nas linhas anteriores: : secondsUntilResend > 0
                            : secondsUntilResend > 0
                                // Continua a instrução iniciada nas linhas anteriores: ? `Reenviar código em 00:${String(secondsUntilResend).padStart(2, '0')}`
                                ? `Reenviar código em 00:${String(secondsUntilResend).padStart(2, '0')}`
                                : 'Reenviar código'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Fundo e espaçamento geral da tela.
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 40,
        marginTop: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 24,
        fontSize: 24,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: {
    subtitle: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
        lineHeight: 20,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Distribui as seis caixas de código em uma única linha.
    // Continua a instrução iniciada nas linhas anteriores: otpContainer: {
    otpContainer: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo de cada posição numérica do código.
    // Continua a instrução iniciada nas linhas anteriores: otpBox: {
    otpBox: {
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
        // Continua a instrução iniciada nas linhas anteriores: height: 56,
        height: 56,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: primaryButton: {
    primaryButton: {
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1363DF',
        backgroundColor: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 24,
        marginBottom: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: primaryButtonText: {
    primaryButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: disabledButton: {
    disabledButton: {
        // Continua a instrução iniciada nas linhas anteriores: opacity: 0.7,
        opacity: 0.7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: resendContainer: {
    resendContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: resendText: {
    resendText: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: color: '#1363DF',
        color: '#1363DF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: resendTextDisabled: {
    resendTextDisabled: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
        // Cria um temporizador que diminui um segundo por vez.
        // Remove qualquer caractere que não seja número.
        // Move o cursor para a próxima caixa após digitar um número.
        // Exige o preenchimento completo antes da chamada à API.
            // Abre a tela de nova senha somente após o código ser validado.
