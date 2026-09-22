import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    StatusBar,
    Platform,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { login } from '../services/authService';

export default function Login({ navigation }) {
    const [cpf, setCpf] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [carregando, setCarregando] = useState(false);

    const handleLogin = async () => {
        if (!cpf.trim() || !senha) {
            Alert.alert('Atenção', 'Preencha o CPF e a senha.');
            return;
        }

        try {
            setCarregando(true);
            const response = await login(cpf, senha);
            const dashboardRoute = Number(response.tipo_perfil) === 1
                ? 'DashboardFisioterapeuta'
                : 'Dashboard';

            navigation?.reset({
                index: 0,
                routes: [{ name: dashboardRoute, params: { nome: response.nome } }],
            });
        } catch (error) {
            Alert.alert('Não foi possível entrar', error.message);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
                {/* Logo */}
                <Image
                    source={require('../assets/Logo.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />

                {/* Título */}
                <Text style={styles.title}>Bem-vindo de volta</Text>
                <Text style={styles.subtitle}>Entre para continuar seu tratamento</Text>

                {/* CPF */}
                <Text style={styles.label}>CPF</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite seu CPF"
                        placeholderTextColor="#94A3B8"
                        value={cpf}
                        onChangeText={setCpf}
                        keyboardType="number-pad"
                        autoCapitalize="none"
                    />
                </View>

                {/* Senha */}
                <Text style={styles.label}>Senha</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Digite sua senha"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!mostrarSenha}
                        value={senha}
                        onChangeText={setSenha}
                    />
                    <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
                        <Text style={styles.toggleText}>
                            {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Esqueci minha senha */}
                <TouchableOpacity
                    style={styles.forgotContainer}
                    onPress={() => navigation?.navigate('RedefinirSenha')}
                >
                    <Text style={styles.forgotText}>Esqueci minha senha</Text>
                </TouchableOpacity>

                {/* Botão Logar */}
                <TouchableOpacity
                    style={[styles.primaryButton, carregando && styles.disabledButton]}
                    activeOpacity={0.8}
                    disabled={carregando}
                    onPress={handleLogin}
                >
                    {carregando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.primaryButtonText}>Logar</Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    logo: {
        width: 140,
        height: 45,
        alignSelf: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 32,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0D172A',
        marginBottom: 6,
        marginTop: 12,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 14,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#0D172A',
    },
    toggleText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1363DF',
        marginLeft: 8,
    },
    forgotContainer: {
        alignSelf: 'flex-start',
        marginTop: 12,
        marginBottom: 28,
    },
    forgotText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1363DF',
    },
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
});
