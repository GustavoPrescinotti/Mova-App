import React, { useEffect, useState } from 'react';
import MaskInput, { Masks } from 'react-native-mask-input';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import CustomButton from '../components/CustomButton/CustomButton';
import CustomInput from '../components/CustomInput/CustomInput';
import { getBiometria } from '../services/usuario/getBiometria';
import { login } from '../services/usuario/login';
import { getSession } from '../services/usuario/usuarioStorage';

function getDashboardRoute(profileType) {
    return Number(profileType) === 1 ? 'DashboardFisioterapeuta' : 'Dashboard';
}

export default function Login({ navigation }) {
    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        let isScreenActive = true;

        async function authenticateSavedSession() {
            try {
                const session = await getSession();

                if (!session) {
                    return;
                }

                const isBiometricAuthenticationSuccessful = await getBiometria();

                if (!isScreenActive || !isBiometricAuthenticationSuccessful) {
                    return;
                }

                navigation?.reset({
                    index: 0,
                    routes: [{
                        name: getDashboardRoute(session.user?.profileType),
                        params: { nome: session.user?.name },
                    }],
                });
            } catch {
                // Se a biometria não estiver disponível, o login por CPF e senha continua.
            }
        }

        authenticateSavedSession();

        return () => {
            isScreenActive = false;
        };
    }, [navigation]);

    const handleLogin = async () => {
        const cpfDigits = cpf.replace(/\D/g, '');

        if (!cpfDigits || !password) {
            Alert.alert('Atenção', 'Preencha o CPF e a senha.');
            return;
        }

        if (cpfDigits.length !== 11) {
            Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await login(cpf, password);
            const dashboardRoute = getDashboardRoute(response.tipo_perfil);

            navigation?.reset({
                index: 0,
                routes: [{ name: dashboardRoute, params: { nome: response.nome } }],
            });
        } catch (error) {
            Alert.alert('Não foi possível entrar', error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.select({ ios: 'padding', android: 'height' })}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <AppLogo style={styles.logo} />

                    <Text style={styles.title}>Bem-vindo de volta</Text>
                    <Text style={styles.subtitle}>Entre para continuar seu tratamento</Text>

                    <CustomInput
                        autoCapitalize="none"
                        InputComponent={MaskInput}
                        keyboardType="number-pad"
                        label="CPF"
                        mask={Masks.BRL_CPF}
                        maxLength={14}
                        onChangeText={(maskedCpf) => setCpf(maskedCpf)}
                        placeholder="Digite seu CPF"
                        value={cpf}
                    />

                    <CustomInput
                        autoCapitalize="none"
                        isPassword
                        label="Senha"
                        onChangeText={setPassword}
                        placeholder="Digite sua senha"
                        value={password}
                    />

                    <TouchableOpacity
                        style={styles.forgotContainer}
                        onPress={() => navigation?.navigate('RedefinirSenha')}
                    >
                        <Text style={styles.forgotText}>Esqueci minha senha</Text>
                    </TouchableOpacity>

                    <CustomButton
                        loading={isSubmitting}
                        onPress={handleLogin}
                        title="Logar"
                    />
                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    safeArea: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    scrollContent: {
        flexGrow: 1,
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
});
