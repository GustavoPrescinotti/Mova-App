import { Text } from '../components/AccessibleText';
// Importa os hooks do React usados para controlar estados e executar ações ao abrir a tela.
import React, { useEffect, useState } from 'react';
// Importa o campo com máscara e a máscara brasileira pronta para CPF.
import MaskInput, { Masks } from 'react-native-mask-input';
// Importa componentes visuais nativos usados na tela.
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
// Mantém o conteúdo fora das áreas ocupadas por notch e barras do aparelho.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os componentes reutilizáveis da interface.
import AppLogo from '../components/AppLogo/AppLogo';
import CustomButton from '../components/CustomButton/CustomButton';
import CustomInput from '../components/CustomInput/CustomInput';
// Importa os serviços relacionados ao usuário.
import { getBiometria } from '../services/usuario/getBiometria';
import { login } from '../services/usuario/login';
import { getSession } from '../services/usuario/usuarioStorage';
import {
    prepararNotificacoesLocais,
} from '../services/localNotifications';

// Escolhe o dashboard correto conforme o tipo de perfil retornado pela API.
function getDashboardRoute(profileType) {
    // 0: paciente, 1: fisioterapeuta, 2: administrador.
    if (profileType === null || profileType === undefined || profileType === '') return null;
    const routes = {
        0: 'Dashboard',
        1: 'DashboardFisioterapeuta',
        2: 'DashboardAdministrador',
    };
    return routes[Number(profileType)] || null;
}

// Exporta a tela de login para que ela possa ser usada pela navegação do app.
export default function Login({ navigation }) {
    // Guarda o CPF formatado que a pessoa vê no campo.
    const [cpf, setCpf] = useState('');
    // Guarda a senha digitada pela pessoa.
    const [password, setPassword] = useState('');
    // Controla o estado de carregamento para evitar dois envios do login ao mesmo tempo.
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Executa a verificação de biometria quando a tela de login é aberta.
    useEffect(() => {
        // Impede navegação ou alteração visual caso a pessoa saia da tela durante a biometria.
        let isScreenActive = true;

        // Procura uma sessão salva e, se existir, tenta liberar o acesso por biometria.
        async function authenticateSavedSession() {
            try {
                // Lê a sessão armazenada depois de um login anterior.
                const session = await getSession();

                // Sem sessão salva, mantém a tela para login com CPF e senha.
                if (!session) {
                    return;
                }

                const dashboardRoute = getDashboardRoute(session.user?.profileType);
                if (!dashboardRoute) {
                    return;
                }

                // Solicita impressão digital ou reconhecimento facial no dispositivo.
                const isBiometricAuthenticationSuccessful = await getBiometria();

                // Não navega se a tela fechou ou se a pessoa cancelou/falhou na biometria.
                if (!isScreenActive || !isBiometricAuthenticationSuccessful) {
                    return;
                }

                // Substitui a tela atual pelo dashboard, impedindo voltar para o login pelo botão Voltar.
                navigation?.reset({
                    index: 0,
                    routes: [{
                        // Escolhe a área correspondente ao perfil salvo na sessão.
                        name: dashboardRoute,
                        // Envia o nome salvo para personalizar a saudação no dashboard.
                        params: { nome: session.user?.name },
                    }],
                });
            } catch {
                // Em qualquer erro de biometria, mantém o login manual disponível sem travar o app.
                // Se a biometria não estiver disponível, o login por CPF e senha continua.
            }
        }

        // Inicia a tentativa de autenticação assim que o efeito é montado.
        authenticateSavedSession();

        // Marca a tela como inativa quando ela é desmontada.
        return () => {
            isScreenActive = false;
        };
    }, [navigation]);

    // É executada quando a pessoa toca no botão "Logar".
    const handleLogin = async () => {
        // Remove pontos e hífen para validar somente os números do CPF.
        const cpfDigits = cpf.replace(/\D/g, '');

        // Exige que CPF e senha tenham sido preenchidos.
        if (!cpfDigits || !password) {
            Alert.alert('Atenção', 'Preencha o CPF e a senha.');
            return;
        }

        // Impede o envio de um CPF incompleto.
        if (cpfDigits.length !== 11) {
            Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            return;
        }

        try {
            // Mostra carregamento e desabilita o botão enquanto a API responde.
            setIsSubmitting(true);
            // Envia CPF e senha ao serviço de login; o serviço também remove a máscara por segurança.
            const response = await login(cpf, password);
            // Os avisos são locais ao aparelho e não usam token, API ou banco.
            prepararNotificacoesLocais().catch((error) => {
                console.warn('[Notificações locais] Não foi possível pedir permissão:', error.message);
            });
            // Define para qual dashboard a pessoa deve ser enviada após entrar.
            const dashboardRoute = getDashboardRoute(response.tipo_perfil);
            if (!dashboardRoute) {
                Alert.alert('Perfil não reconhecido', 'Este tipo de conta ainda não está disponível no aplicativo.');
                return;
            }

            // Limpa o histórico de navegação e abre o dashboard correspondente ao perfil.
            navigation?.reset({
                index: 0,
                routes: [{ name: dashboardRoute, params: { nome: response.nome } }],
            });
        } catch (error) {
            // Exibe a mensagem retornada pela API quando o login não é aceito.
            Alert.alert('Não foi possível entrar', error.message);
        } finally {
            // Para o carregamento tanto em caso de sucesso quanto em caso de erro.
            setIsSubmitting(false);
        }
    };

    // Renderiza a interface visual da tela.
    return (
        // Ajusta a altura do conteúdo quando o teclado virtual aparece.
        <KeyboardAvoidingView
            behavior={Platform.select({ ios: 'padding', android: 'height' })}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                {/* Configura a aparência da barra de status do celular. */}
                <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

                {/* Permite rolar os campos em telas pequenas ou quando o teclado está aberto. */}
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Exibe a marca do aplicativo. */}
                    <AppLogo style={styles.logo} />

                    {/* Apresenta o título e uma explicação curta da tela. */}
                    <Text style={styles.title}>Bem-vindo de volta</Text>
                    <Text style={styles.subtitle}>Entre para continuar seu tratamento</Text>

                    {/* Campo de CPF com a máscara 000.000.000-00. */}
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

                    {/* Campo de senha com a opção de mostrar ou ocultar o texto. */}
                    <CustomInput
                        autoCapitalize="none"
                        isPassword
                        label="Senha"
                        onChangeText={setPassword}
                        placeholder="Digite sua senha"
                        value={password}
                    />

                    {/* Abre o fluxo para redefinir a senha. */}
                    <TouchableOpacity
                        style={styles.forgotContainer}
                        onPress={() => navigation?.navigate('RedefinirSenha')}
                    >
                        <Text style={styles.forgotText}>Esqueci minha senha</Text>
                    </TouchableOpacity>

                    {/* Envia o login e exibe indicador de carregamento quando necessário. */}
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
    // Ocupa toda a tela e define a cor de fundo do login.
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    // Respeita as áreas seguras do dispositivo, como notch e barra superior.
    safeArea: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    // Centraliza o formulário e permite crescimento para funcionamento da rolagem.
    scrollContent: {
        alignSelf: 'center',
        flexGrow: 1,
        justifyContent: 'center',
        maxWidth: 480,
        paddingHorizontal: 24,
        width: '100%',
    },
    // Define o tamanho e o espaçamento do logo.
    logo: {
        width: 140,
        height: 45,
        alignSelf: 'center',
        marginBottom: 32,
    },
    // Estilo do título principal.
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
        textAlign: 'center',
        marginBottom: 8,
    },
    // Estilo do texto explicativo abaixo do título.
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 32,
    },
    // Posiciona o link de recuperação de senha.
    forgotContainer: {
        alignSelf: 'flex-start',
        marginTop: 12,
        marginBottom: 28,
    },
    // Define a aparência do texto de recuperação de senha.
    forgotText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1363DF',
    },
});
