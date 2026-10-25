// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os hooks do React usados para controlar estados e executar ações ao abrir a tela.
// Importa os módulos ou valores indicados: import React, { useEffect, useState } from 'react';
import React, { useEffect, useState } from 'react';
// Importa o campo com máscara e a máscara brasileira pronta para CPF.
// Importa os módulos ou valores indicados: import MaskInput, { Masks } from 'react-native-mask-input';
import MaskInput, { Masks } from 'react-native-mask-input';
// Importa componentes visuais nativos usados na tela.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Mantém o conteúdo fora das áreas ocupadas por notch e barras do aparelho.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os componentes reutilizáveis da interface.
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Importa os módulos ou valores indicados: import CustomButton from '../components/CustomButton/CustomButton';
import CustomButton from '../components/CustomButton/CustomButton';
// Importa os módulos ou valores indicados: import CustomInput from '../components/CustomInput/CustomInput';
import CustomInput from '../components/CustomInput/CustomInput';
// Importa os serviços relacionados ao usuário.
// Importa os módulos ou valores indicados: import { getBiometria } from '../services/usuario/getBiometria';
import { getBiometria } from '../services/usuario/getBiometria';
// Importa os módulos ou valores indicados: import { login } from '../services/usuario/login';
import { login } from '../services/usuario/login';
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: prepararNotificacoesLocais,
    prepararNotificacoesLocais,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/localNotifications';
} from '../services/localNotifications';

// Escolhe o dashboard correto conforme o tipo de perfil retornado pela API.
// Define uma função para agrupar este comportamento: function getDashboardRoute(profileType) {
function getDashboardRoute(profileType) {
    // 0: paciente, 1: fisioterapeuta, 2: administrador.
    // Controla este caminho condicional: if (profileType === null || profileType === undefined || profileType === '') return null;
    if (profileType === null || profileType === undefined || profileType === '') return null;
    // Declara ou atualiza os dados usados por este trecho: const routes = {
    const routes = {
        // Continua a instrução iniciada nas linhas anteriores: 0: 'Dashboard',
        0: 'Dashboard',
        // Continua a instrução iniciada nas linhas anteriores: 1: 'DashboardFisioterapeuta',
        1: 'DashboardFisioterapeuta',
        // Continua a instrução iniciada nas linhas anteriores: 2: 'DashboardAdministrador',
        2: 'DashboardAdministrador',
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Devolve o resultado desta função: return routes[Number(profileType)] || null;
    return routes[Number(profileType)] || null;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a tela de login para que ela possa ser usada pela navegação do app.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Login({ navigation }) {
export default function Login({ navigation }) {
    // Guarda o CPF formatado que a pessoa vê no campo.
    // Declara ou atualiza os dados usados por este trecho: const [cpf, setCpf] = useState('');
    const [cpf, setCpf] = useState('');
    // Guarda a senha digitada pela pessoa.
    // Declara ou atualiza os dados usados por este trecho: const [password, setPassword] = useState('');
    const [password, setPassword] = useState('');
    // Controla o estado de carregamento para evitar dois envios do login ao mesmo tempo.
    // Declara ou atualiza os dados usados por este trecho: const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Executa a verificação de biometria quando a tela de login é aberta.
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Impede navegação ou alteração visual caso a pessoa saia da tela durante a biometria.
        // Declara ou atualiza os dados usados por este trecho: let isScreenActive = true;
        let isScreenActive = true;

        // Procura uma sessão salva e, se existir, tenta liberar o acesso por biometria.
        // Define uma função para agrupar este comportamento: async function authenticateSavedSession() {
        async function authenticateSavedSession() {
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Lê a sessão armazenada depois de um login anterior.
                // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
                const session = await getSession();

                // Sem sessão salva, mantém a tela para login com CPF e senha.
                // Controla este caminho condicional: if (!session) {
                if (!session) {
                    // Devolve o resultado desta função: return;
                    return;
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Declara ou atualiza os dados usados por este trecho: const dashboardRoute = getDashboardRoute(session.user?.profileType);
                const dashboardRoute = getDashboardRoute(session.user?.profileType);
                // Controla este caminho condicional: if (!dashboardRoute) {
                if (!dashboardRoute) {
                    // Devolve o resultado desta função: return;
                    return;
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Solicita impressão digital ou reconhecimento facial no dispositivo.
                // Declara ou atualiza os dados usados por este trecho: const isBiometricAuthenticationSuccessful = await getBiometria();
                const isBiometricAuthenticationSuccessful = await getBiometria();

                // Não navega se a tela fechou ou se a pessoa cancelou/falhou na biometria.
                // Controla este caminho condicional: if (!isScreenActive || !isBiometricAuthenticationSuccessful) {
                if (!isScreenActive || !isBiometricAuthenticationSuccessful) {
                    // Devolve o resultado desta função: return;
                    return;
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Substitui a tela atual pelo dashboard, impedindo voltar para o login pelo botão Voltar.
                // Continua a instrução iniciada nas linhas anteriores: navigation?.reset({
                navigation?.reset({
                    // Continua a instrução iniciada nas linhas anteriores: index: 0,
                    index: 0,
                    // Continua a instrução iniciada nas linhas anteriores: routes: [{
                    routes: [{
                        // Escolhe a área correspondente ao perfil salvo na sessão.
                        // Continua a instrução iniciada nas linhas anteriores: name: dashboardRoute,
                        name: dashboardRoute,
                        // Envia o nome salvo para personalizar a saudação no dashboard.
                        // Continua a instrução iniciada nas linhas anteriores: params: { nome: session.user?.name },
                        params: { nome: session.user?.name },
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }],
                // Fecha a estrutura aberta nas linhas anteriores.
                });
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Em qualquer erro de biometria, mantém o login manual disponível sem travar o app.
                // Se a biometria não estiver disponível, o login por CPF e senha continua.
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Inicia a tentativa de autenticação assim que o efeito é montado.
        // Continua a instrução iniciada nas linhas anteriores: authenticateSavedSession();
        authenticateSavedSession();

        // Marca a tela como inativa quando ela é desmontada.
        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isScreenActive = false;
            isScreenActive = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [navigation]);
    }, [navigation]);

    // É executada quando a pessoa toca no botão "Logar".
    // Declara ou atualiza os dados usados por este trecho: const handleLogin = async () => {
    const handleLogin = async () => {
        // Remove pontos e hífen para validar somente os números do CPF.
        // Declara ou atualiza os dados usados por este trecho: const cpfDigits = cpf.replace(/\D/g, '');
        const cpfDigits = cpf.replace(/\D/g, '');

        // Exige que CPF e senha tenham sido preenchidos.
        // Controla este caminho condicional: if (!cpfDigits || !password) {
        if (!cpfDigits || !password) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Atenção', 'Preencha o CPF e a senha.');
            Alert.alert('Atenção', 'Preencha o CPF e a senha.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Impede o envio de um CPF incompleto.
        // Controla este caminho condicional: if (cpfDigits.length !== 11) {
        if (cpfDigits.length !== 11) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Mostra carregamento e desabilita o botão enquanto a API responde.
            // Continua a instrução iniciada nas linhas anteriores: setIsSubmitting(true);
            setIsSubmitting(true);
            // Envia CPF e senha ao serviço de login; o serviço também remove a máscara por segurança.
            // Declara ou atualiza os dados usados por este trecho: const response = await login(cpf, password);
            const response = await login(cpf, password);
            // Os avisos são locais ao aparelho e não usam token, API ou banco.
            // Continua a instrução iniciada nas linhas anteriores: prepararNotificacoesLocais().catch((error) => {
            prepararNotificacoesLocais().catch((error) => {
                // Continua a instrução iniciada nas linhas anteriores: console.warn('[Notificações locais] Não foi possível pedir permissão:', error.message);
                console.warn('[Notificações locais] Não foi possível pedir permissão:', error.message);
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Define para qual dashboard a pessoa deve ser enviada após entrar.
            // Declara ou atualiza os dados usados por este trecho: const dashboardRoute = getDashboardRoute(response.tipo_perfil);
            const dashboardRoute = getDashboardRoute(response.tipo_perfil);
            // Controla este caminho condicional: if (!dashboardRoute) {
            if (!dashboardRoute) {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Perfil não reconhecido', 'Este tipo de conta ainda não está disponível no aplicativo.');
                Alert.alert('Perfil não reconhecido', 'Este tipo de conta ainda não está disponível no aplicativo.');
                // Devolve o resultado desta função: return;
                return;
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Limpa o histórico de navegação e abre o dashboard correspondente ao perfil.
            // Continua a instrução iniciada nas linhas anteriores: navigation?.reset({
            navigation?.reset({
                // Continua a instrução iniciada nas linhas anteriores: index: 0,
                index: 0,
                // Continua a instrução iniciada nas linhas anteriores: routes: [{ name: dashboardRoute, params: { nome: response.nome } }],
                routes: [{ name: dashboardRoute, params: { nome: response.nome } }],
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Exibe a mensagem retornada pela API quando o login não é aceito.
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível entrar', error.message);
            Alert.alert('Não foi possível entrar', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Para o carregamento tanto em caso de sucesso quanto em caso de erro.
            // Continua a instrução iniciada nas linhas anteriores: setIsSubmitting(false);
            setIsSubmitting(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Renderiza a interface visual da tela.
    // Devolve o resultado desta função: return (
    return (
            <SafeAreaView style={[styles.container, styles.safeArea]}>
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Ocupa toda a tela e define a cor de fundo do login.
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Respeita as áreas seguras do dispositivo, como notch e barra superior.
    // Continua a instrução iniciada nas linhas anteriores: safeArea: {
    safeArea: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Centraliza o formulário e permite crescimento para funcionamento da rolagem.
    // Continua a instrução iniciada nas linhas anteriores: scrollContent: {
    scrollContent: {
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
        alignSelf: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexGrow: 1,
        flexGrow: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 480,
        maxWidth: 480,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Define o tamanho e o espaçamento do logo.
    // Continua a instrução iniciada nas linhas anteriores: logo: {
    logo: {
        // Continua a instrução iniciada nas linhas anteriores: width: 140,
        width: 140,
        // Continua a instrução iniciada nas linhas anteriores: height: 45,
        height: 45,
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
        alignSelf: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do título principal.
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 24,
        fontSize: 24,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do texto explicativo abaixo do título.
    // Continua a instrução iniciada nas linhas anteriores: subtitle: {
    subtitle: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Posiciona o link de recuperação de senha.
    // Continua a instrução iniciada nas linhas anteriores: forgotContainer: {
    forgotContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-start',
        alignSelf: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 28,
        marginBottom: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Define a aparência do texto de recuperação de senha.
    // Continua a instrução iniciada nas linhas anteriores: forgotText: {
    forgotText: {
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
