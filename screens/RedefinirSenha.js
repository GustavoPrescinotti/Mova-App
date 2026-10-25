// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Tela que inicia o fluxo de recuperação de senha por e-mail.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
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
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import { requestPasswordReset } from '../services/usuario/redefinirSenha';
import { requestPasswordReset } from '../services/usuario/redefinirSenha';

// Recebe a navegação para avançar ou voltar entre as telas do fluxo.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function RedefinirSenha({ navigation }) {
export default function RedefinirSenha({ navigation }) {
    // Guarda o e-mail informado pela pessoa.
    // Declara ou atualiza os dados usados por este trecho: const [email, setEmail] = useState('');
    const [email, setEmail] = useState('');
    // Controla o estado do botão enquanto o código é solicitado à API.
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(false);
    const [carregando, setCarregando] = useState(false);

    // Valida o e-mail e pede ao backend o envio de um código de confirmação.
    // Declara ou atualiza os dados usados por este trecho: const handleSendCode = async () => {
    const handleSendCode = async () => {
        // Remove espaços e padroniza o e-mail antes do envio.
        // Declara ou atualiza os dados usados por este trecho: const normalizedEmail = email.trim().toLowerCase();
        const normalizedEmail = email.trim().toLowerCase();

        // Não permite avançar sem um e-mail preenchido.
        // Controla este caminho condicional: if (!normalizedEmail) {
        if (!normalizedEmail) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Atenção', 'Digite seu e-mail.');
            Alert.alert('Atenção', 'Digite seu e-mail.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Exibe carregamento enquanto a requisição está em andamento.
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
            setCarregando(true);
            // Solicita o código de redefinição de senha.
            // Aguarda a conclusão da operação assíncrona: await requestPasswordReset(normalizedEmail);
            await requestPasswordReset(normalizedEmail);
            // Abre a tela seguinte e leva o e-mail para ela.
            // Continua a instrução iniciada nas linhas anteriores: navigation?.navigate('VerificarEmail', { email: normalizedEmail });
            navigation?.navigate('VerificarEmail', { email: normalizedEmail });
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Mostra ao usuário qualquer erro retornado pela API.
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível enviar o código', error.message);
            Alert.alert('Não foi possível enviar o código', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Encerra o carregamento mesmo se a requisição falhar.
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            {/* Botão Voltar Topo */}
            {/* Retorna para a tela anterior. */}
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation?.goBack()}
            >
                <Text style={styles.backText}>← Voltar</Text>
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={styles.title}>Redefinir senha</Text>
                <Text style={styles.subtitle}>
                    Digite seu e-mail para receber o código de verificação.
                </Text>

                {/* Campo para informar o e-mail que receberá o código. */}
                <Text style={styles.label}>E-mail</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="seu@email.com"
                        placeholderTextColor="#94A3B8"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                {/* Envia a solicitação e mostra um indicador enquanto aguarda. */}
                <TouchableOpacity
                    style={[styles.primaryButton, carregando && styles.disabledButton]}
                    activeOpacity={0.8}
                    disabled={carregando}
                    onPress={handleSendCode}
                >
                    {carregando ? (
                        // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                        <ActivityIndicator color="#FFFFFF" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                    ) : (
                        <Text style={styles.primaryButtonText}>Enviar código</Text>
                    )}
                </TouchableOpacity>
            </View>

            {/* Rodapé */}
            {/* Oferece um caminho direto de volta ao login. */}
            <TouchableOpacity
                style={styles.footerButton}
                onPress={() => navigation?.navigate('Login')}
            >
                <Text style={styles.footerText}>Voltar para entrar</Text>
            </TouchableOpacity>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Define o fundo e distribui conteúdo, topo e rodapé pela tela.
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: backButton: {
    backButton: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 16,
        paddingTop: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: backText: {
    backText: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: color: '#1363DF',
        color: '#1363DF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 20,
        marginTop: 20,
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
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 28,
        marginBottom: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilos compartilhados para o campo de e-mail.
    // Continua a instrução iniciada nas linhas anteriores: inputContainer: {
    inputContainer: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 24,
        marginBottom: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: input: {
    input: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do botão principal de envio.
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
    // Continua a instrução iniciada nas linhas anteriores: footerButton: {
    footerButton: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 24,
        paddingBottom: 24,
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: footerText: {
    footerText: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: color: '#1363DF',
        color: '#1363DF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
