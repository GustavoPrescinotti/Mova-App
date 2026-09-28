import React, { useState } from 'react';
import MaskInput, { Masks } from 'react-native-mask-input';
import {
    Alert,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import CustomButton from '../components/CustomButton/CustomButton';
import CustomInput from '../components/CustomInput/CustomInput';
import { login } from '../services/authService';

export default function Login({ navigation }) {
    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = async () => {
        if (!cpf.trim() || !password) {
            Alert.alert('Atenção', 'Preencha o CPF e a senha.');
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await login(cpf, password);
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
            setIsSubmitting(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <View style={styles.content}>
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

                {/* Esqueci minha senha */}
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
