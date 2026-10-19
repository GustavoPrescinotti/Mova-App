import { Text, TextInput } from '../components/AccessibleText';
// Tela final do fluxo de recuperação: cria e confirma uma nova senha.
import React, { useState } from 'react';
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
import { resetPassword } from '../services/usuario/redefinirSenha';

// Recebe e-mail e código validados para concluir a redefinição.
export default function NovaSenha({ navigation, route }) {
    // Guarda os valores digitados e controla visibilidade/carregamento.
    const [novaSenha, setNovaSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [mostrarNova, setMostrarNova] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const email = route?.params?.email || '';
    const codigo = route?.params?.codigo || '';

    const tem8Caracteres = novaSenha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(novaSenha);
    const temMinuscula = /[a-z]/.test(novaSenha);
    const temNumero = /[0-9]/.test(novaSenha);
    const temSimbolo = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(novaSenha);
    const senhasIguais = novaSenha.length > 0 && novaSenha === confirmarSenha;
    const senhaValida = tem8Caracteres
        && temMaiuscula
        && temMinuscula
        && temNumero
        && temSimbolo
        && senhasIguais;

    // Envia a nova senha para a API depois de validar os requisitos.
    const handleResetPassword = async () => {
        if (!senhaValida) {
            Alert.alert('Senha inválida', 'Confira todos os requisitos e a confirmação da senha.');
            return;
        }

        try {
            setCarregando(true);
            await resetPassword(email, codigo, novaSenha, confirmarSenha);
            Alert.alert('Senha alterada', 'Sua senha foi redefinida com sucesso.', [
                {
                    text: 'Entrar',
                    onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] }),
                },
            ]);
        } catch (error) {
            Alert.alert('Não foi possível alterar a senha', error.message);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
                <Text style={styles.title}>Crie uma nova senha</Text>
                <Text style={styles.subtitle}>Use pelo menos 8 caracteres.</Text>

                {/* Nova Senha */}
                <Text style={styles.label}>Nova senha</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite sua nova senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarNova}
                        value={novaSenha}
                        onChangeText={setNovaSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarNova(!mostrarNova)}>
                        <Text style={styles.toggleText}>{mostrarNova ? 'Ocultar' : 'Mostrar'}</Text>
                    </TouchableOpacity>
                </View>

                {/* Confirmar Nova Senha */}
                <Text style={styles.label}>Confirmar nova senha</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Confirme sua nova senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarConfirmar}
                        value={confirmarSenha}
                        onChangeText={setConfirmarSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarConfirmar(!mostrarConfirmar)}>
                        <Text style={styles.toggleText}>{mostrarConfirmar ? 'Ocultar' : 'Mostrar'}</Text>
                    </TouchableOpacity>
                </View>

                {/* Requisitos de Validação */}
                <View style={styles.requirementsContainer}>
                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, tem8Caracteres && styles.circleActive]} />
                        <Text style={styles.requirementText}>8 caracteres</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temMaiuscula && styles.circleActive]} />
                        <Text style={styles.requirementText}>Uma letra maiúscula</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temMinuscula && styles.circleActive]} />
                        <Text style={styles.requirementText}>Uma letra minúscula</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temNumero && styles.circleActive]} />
                        <Text style={styles.requirementText}>Um número</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, temSimbolo && styles.circleActive]} />
                        <Text style={styles.requirementText}>Um símbolo especial</Text>
                    </View>

                    <View style={styles.requirementRow}>
                        <View style={[styles.circle, senhasIguais && styles.circleActive]} />
                        <Text style={styles.requirementText}>As senhas são iguais</Text>
                    </View>
                </View>

                {/* Botão Salvar */}
                <TouchableOpacity
                    style={[styles.primaryButton, carregando && styles.disabledButton]}
                    activeOpacity={0.8}
                    disabled={carregando}
                    onPress={handleResetPassword}
                >
                    {carregando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.primaryButtonText}>Salvar nova senha</Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    // Define o fundo e a ocupação total da tela.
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
        marginBottom: 28,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0D172A',
        marginBottom: 6,
        marginTop: 8,
    },
    // Cria o visual dos campos de senha.
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 14,
        marginBottom: 12,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#0D172A',
    },
    toggleText: {
        color: '#1363DF',
        fontSize: 13,
        fontWeight: '600',
        marginLeft: 8,
    },
    requirementsContainer: {
        marginVertical: 16,
        gap: 10,
    },
    requirementRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    circle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: '#CBD5E1',
        marginRight: 10,
    },
    circleActive: {
        backgroundColor: '#1363DF',
        borderColor: '#1363DF',
    },
    requirementText: {
        fontSize: 13,
        color: '#64748B',
    },
    // Estilo do botão que confirma a redefinição.
    primaryButton: {
        width: '100%',
        height: 50,
        backgroundColor: '#1363DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    disabledButton: {
        opacity: 0.7,
    },
});
    // Recupera os dados enviados pelas telas anteriores do fluxo.
    // Cada constante verifica um requisito da senha.
    // Só é verdadeira quando todos os requisitos e a confirmação são atendidos.
            // Mostra uma confirmação e retorna ao login após sucesso.
                {/* Campo da nova senha com ação para mostrar ou ocultar o conteúdo. */}
                {/* Campo de confirmação para evitar erro de digitação. */}
                {/* Lista visualmente todos os requisitos da senha. */}
                {/* Envia a nova senha e exibe carregamento durante a chamada. */}
