import { Text, TextInput } from '../components/AccessibleText';
// Tela que inicia o fluxo de recuperação de senha por e-mail.
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    View,
    TouchableOpacity,
    StatusBar,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { requestPasswordReset } from '../services/usuario/redefinirSenha';

// Recebe a navegação para avançar ou voltar entre as telas do fluxo.
export default function RedefinirSenha({ navigation }) {
    // Guarda o e-mail informado pela pessoa.
    const [email, setEmail] = useState('');
    // Controla o estado do botão enquanto o código é solicitado à API.
    const [carregando, setCarregando] = useState(false);

    // Valida o e-mail e pede ao backend o envio de um código de confirmação.
    const handleSendCode = async () => {
        // Remove espaços e padroniza o e-mail antes do envio.
        const normalizedEmail = email.trim().toLowerCase();

        // Não permite avançar sem um e-mail preenchido.
        if (!normalizedEmail) {
            Alert.alert('Atenção', 'Digite seu e-mail.');
            return;
        }

        try {
            // Exibe carregamento enquanto a requisição está em andamento.
            setCarregando(true);
            // Solicita o código de redefinição de senha.
            await requestPasswordReset(normalizedEmail);
            // Abre a tela seguinte e leva o e-mail para ela.
            navigation?.navigate('VerificarEmail', { email: normalizedEmail });
        } catch (error) {
            // Mostra ao usuário qualquer erro retornado pela API.
            Alert.alert('Não foi possível enviar o código', error.message);
        } finally {
            // Encerra o carregamento mesmo se a requisição falhar.
            setCarregando(false);
        }
    };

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
                        <ActivityIndicator color="#FFFFFF" />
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
    );
}

const styles = StyleSheet.create({
    // Define o fundo e distribui conteúdo, topo e rodapé pela tela.
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        justifyContent: 'space-between',
    },
    backButton: {
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    backText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1363DF',
    },
    content: {
        paddingHorizontal: 24,
        marginTop: 20,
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
        marginBottom: 28,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0D172A',
        marginBottom: 6,
    },
    // Estilos compartilhados para o campo de e-mail.
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 14,
        marginBottom: 24,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#0D172A',
    },
    // Estilo do botão principal de envio.
    primaryButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#1363DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    disabledButton: {
        opacity: 0.7,
    },
    footerButton: {
        paddingBottom: 24,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1363DF',
    },
});
