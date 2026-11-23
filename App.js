// Importa o container essencial de navegação do React Navigation.
// Importa os módulos ou valores indicados: import { createNavigationContainerRef, NavigationContainer } from "@react-navigation/native";
import { createNavigationContainerRef, NavigationContainer } from "@react-navigation/native";
// Importa o criador de pilha nativa de telas para transições fluidas e performáticas.
// Importa os módulos ou valores indicados: import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// Importa os módulos ou valores indicados: import React, { useEffect } from "react";
import React, { useEffect } from "react";
// Importa os módulos ou valores indicados: import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { AppState, KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
// Importa os módulos ou valores indicados: import { SafeAreaProvider } from "react-native-safe-area-context";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
// Importa os módulos ou valores indicados: import { AccessibilityProvider } from "./context/AccessibilityContext";
import { AccessibilityProvider } from "./context/AccessibilityContext";
// Importa os módulos ou valores indicados: import { prepararNotificacoesLocais } from "./services/localNotifications";
import { prepararNotificacoesLocais } from "./services/localNotifications";
import { sincronizarOfertasDeVaga } from "./services/ofertasDeVaga";
// Importa os módulos ou valores indicados: import {
import {
    getSession,
    // Continua a instrução iniciada nas linhas anteriores: subscribeToSessionInvalidation,
    subscribeToSessionInvalidation,
// Continua a instrução iniciada nas linhas anteriores: } from "./services/usuario/usuarioStorage";
} from "./services/usuario/usuarioStorage";

// Importa todas as telas do aplicativo para compor a árvore de rotas.
// Importa os módulos ou valores indicados: import Dashboard from "./screens/Dashboard";
import Dashboard from "./screens/Dashboard";
// Importa os módulos ou valores indicados: import DashboardFisioterapeuta from "./screens/DashboardFisioterapeuta";
import DashboardFisioterapeuta from "./screens/DashboardFisioterapeuta";
// Importa os módulos ou valores indicados: import DashboardAdministrador from "./screens/DashboardAdministrador";
import DashboardAdministrador from "./screens/DashboardAdministrador";
// Importa os módulos ou valores indicados: import AlterarSenha from "./screens/AlterarSenha";
import AlterarSenha from "./screens/AlterarSenha";
// Importa os módulos ou valores indicados: import AjudaSuporte from "./screens/AjudaSuporte";
import AjudaSuporte from "./screens/AjudaSuporte";
// Importa os módulos ou valores indicados: import EditarPerfil from "./screens/EditarPerfil";
import EditarPerfil from "./screens/EditarPerfil";
// Importa os módulos ou valores indicados: import EditarPaciente from "./screens/EditarPaciente";
import EditarPaciente from "./screens/EditarPaciente";
// Importa os módulos ou valores indicados: import CadastrarPaciente from "./screens/CadastrarPaciente";
import CadastrarPaciente from "./screens/CadastrarPaciente";
// Importa os módulos ou valores indicados: import Exercicios from "./screens/Exercicios";
import Exercicios from "./screens/Exercicios";
// Importa os módulos ou valores indicados: import ExecutarExercicio from "./screens/ExecutarExercicio";
import ExecutarExercicio from "./screens/ExecutarExercicio";
// Importa os módulos ou valores indicados: import ExecutarExercicioManual from "./screens/ExecutarExercicioManual";
import ExecutarExercicioManual from "./screens/ExecutarExercicioManual";
// Importa os módulos ou valores indicados: import ResultadoExercicio from "./screens/ResultadoExercicio";
import ResultadoExercicio from "./screens/ResultadoExercicio";
// Importa os módulos ou valores indicados: import ExerciciosFisioterapeuta from "./screens/ExerciciosFisioterapeuta";
import ExerciciosFisioterapeuta from "./screens/ExerciciosFisioterapeuta";
// Importa os módulos ou valores indicados: import CadastrarExercicio from "./screens/CadastrarExercicio";
import CadastrarExercicio from "./screens/CadastrarExercicio";
// Importa os módulos ou valores indicados: import EditarExercicio from "./screens/EditarExercicio";
import EditarExercicio from "./screens/EditarExercicio";
// Importa os módulos ou valores indicados: import Sessoes from "./screens/Sessoes";
import Sessoes from "./screens/Sessoes";
import AgendaFisioterapeuta from "./screens/AgendaFisioterapeuta";
// Importa os módulos ou valores indicados: import NovaSessao from "./screens/NovaSessao";
import NovaSessao from "./screens/NovaSessao";
// Importa os módulos ou valores indicados: import AdicionarExercicios from "./screens/AdicionarExercicios";
import AdicionarExercicios from "./screens/AdicionarExercicios";
// Importa os módulos ou valores indicados: import Home from "./screens/Home";
import Home from "./screens/Home";
// Importa os módulos ou valores indicados: import Login from "./screens/Login";
import Login from "./screens/Login";
// Importa os módulos ou valores indicados: import NovaSenha from "./screens/NovaSenha";
import NovaSenha from "./screens/NovaSenha";
// Importa os módulos ou valores indicados: import Notificacoes from "./screens/Notificacoes";
import Notificacoes from "./screens/Notificacoes";
// Importa os módulos ou valores indicados: import Perfil from "./screens/Perfil";
import Perfil from "./screens/Perfil";
// Importa os módulos ou valores indicados: import Pacientes from "./screens/Pacientes";
import Pacientes from "./screens/Pacientes";
// Importa os módulos ou valores indicados: import RedefinirSenha from "./screens/RedefinirSenha";
import RedefinirSenha from "./screens/RedefinirSenha";
// Importa os módulos ou valores indicados: import VerificarEmail from "./screens/VerificarEmail";
import VerificarEmail from "./screens/VerificarEmail";
// Importa os módulos ou valores indicados: import Financeiro from "./screens/Financeiro";
import Financeiro from "./screens/Financeiro";
// Importa os módulos ou valores indicados: import Seguranca from "./screens/Seguranca";
import Seguranca from "./screens/Seguranca";
// Importa os módulos ou valores indicados: import EditarPlanoPaciente from "./screens/EditarPlanoPaciente";
import EditarPlanoPaciente from "./screens/EditarPlanoPaciente";
// Importa os módulos ou valores indicados: import EquipePaciente from "./screens/EquipePaciente";
import EquipePaciente from "./screens/EquipePaciente";
// Importa os módulos ou valores indicados: import MinhaAgenda from "./screens/MinhaAgenda";
import MinhaAgenda from "./screens/MinhaAgenda";
// Importa os módulos ou valores indicados: import MinhaEvolucao from "./screens/MinhaEvolucao";
import MinhaEvolucao from "./screens/MinhaEvolucao";
// Importa os módulos ou valores indicados: import EvolucaoPaciente from "./screens/EvolucaoPaciente";
import EvolucaoPaciente from "./screens/EvolucaoPaciente";
// Importa os módulos ou valores indicados: import Chat from "./screens/Chat";
import Chat from "./screens/Chat";
// Importa os módulos ou valores indicados: import Acessibilidade from "./screens/Acessibilidade";
import Acessibilidade from "./screens/Acessibilidade";
// Importa os módulos ou valores indicados: import AdminFisioterapeutas from "./screens/AdminFisioterapeutas";
import AdminFisioterapeutas from "./screens/AdminFisioterapeutas";
// Importa os módulos ou valores indicados: import CadastrarFisioterapeuta from "./screens/CadastrarFisioterapeuta";
import CadastrarFisioterapeuta from "./screens/CadastrarFisioterapeuta";
// Importa os módulos ou valores indicados: import EditarFisioterapeuta from "./screens/EditarFisioterapeuta";
import EditarFisioterapeuta from "./screens/EditarFisioterapeuta";
// Importa os módulos ou valores indicados: import AdminUsuarios from "./screens/AdminUsuarios";
import AdminUsuarios from "./screens/AdminUsuarios";
// Importa os módulos ou valores indicados: import AdminAdministradores from "./screens/AdminAdministradores";
import AdminAdministradores from "./screens/AdminAdministradores";
// Importa os módulos ou valores indicados: import CadastrarAdministrador from "./screens/CadastrarAdministrador";
import CadastrarAdministrador from "./screens/CadastrarAdministrador";
// Importa os módulos ou valores indicados: import EditarAdministrador from "./screens/EditarAdministrador";
import EditarAdministrador from "./screens/EditarAdministrador";
// Importa os módulos ou valores indicados: import AdminAuditoria from "./screens/AdminAuditoria";
import AdminAuditoria from "./screens/AdminAuditoria";


// Cria a instância do navegador em pilha (Stack Navigator).
// Declara ou atualiza os dados usados por este trecho: const Stack = createNativeStackNavigator();
const Stack = createNativeStackNavigator();
// Declara ou atualiza os dados usados por este trecho: const navigationRef = createNavigationContainerRef();
const navigationRef = createNavigationContainerRef();

async function abrirAvisoDaFila(resposta) {
    if (resposta?.notification?.request?.content?.data?.tipo !== 'vaga_espera'
            || !navigationRef.isReady()) return;
    const sessao = await getSession();
    if (Number(sessao?.user?.profileType) !== 0) return;
    navigationRef.navigate('MinhaAgenda');
    await require('expo-notifications').clearLastNotificationResponseAsync();
}

// Configura o mapeamento de todas as rotas e componentes correspondentes do app.
// Declara ou atualiza os dados usados por este trecho: const screens = [
const screens = [
    // Tela inicial de apresentação / onboarding.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Home", component: Home },
    { name: "Home", component: Home },
    // Tela de autenticação por CPF e senha com suporte a biometria.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Login", component: Login },
    { name: "Login", component: Login },
    // Tela da 1ª etapa de recuperação de senha por e-mail.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "RedefinirSenha", component: RedefinirSenha },
    { name: "RedefinirSenha", component: RedefinirSenha },
    // Tela da 2ª etapa para validação do código de 6 dígitos recebido.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "VerificarEmail", component: VerificarEmail },
    { name: "VerificarEmail", component: VerificarEmail },
    // Tela da 3ª etapa para digitação e confirmação da nova senha.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "NovaSenha", component: NovaSenha },
    { name: "NovaSenha", component: NovaSenha },
    // Dashboard principal do paciente com planos de exercícios.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Dashboard", component: Dashboard },
    { name: "Dashboard", component: Dashboard },
    // Área inicial de contas administrativas.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "DashboardAdministrador", component: DashboardAdministrador },
    { name: "DashboardAdministrador", component: DashboardAdministrador },
    // Gestão administrativa completa
    // Abre ou continua uma estrutura de dados ou chamada: { name: "AdminFisioterapeutas", component: AdminFisioterapeutas },
    { name: "AdminFisioterapeutas", component: AdminFisioterapeutas },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "CadastrarFisioterapeuta", component: CadastrarFisioterapeuta },
    { name: "CadastrarFisioterapeuta", component: CadastrarFisioterapeuta },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EditarFisioterapeuta", component: EditarFisioterapeuta },
    { name: "EditarFisioterapeuta", component: EditarFisioterapeuta },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "AdminUsuarios", component: AdminUsuarios },
    { name: "AdminUsuarios", component: AdminUsuarios },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "AdminAdministradores", component: AdminAdministradores },
    { name: "AdminAdministradores", component: AdminAdministradores },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "CadastrarAdministrador", component: CadastrarAdministrador },
    { name: "CadastrarAdministrador", component: CadastrarAdministrador },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EditarAdministrador", component: EditarAdministrador },
    { name: "EditarAdministrador", component: EditarAdministrador },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "AdminAuditoria", component: AdminAuditoria },
    { name: "AdminAuditoria", component: AdminAuditoria },

    // Catálogo e acompanhamento de exercícios prescritos para o paciente.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Exercicios", component: Exercicios },
    { name: "Exercicios", component: Exercicios },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "ExecutarExercicio", component: ExecutarExercicio },
    { name: "ExecutarExercicio", component: ExecutarExercicio },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "ExecutarExercicioManual", component: ExecutarExercicioManual },
    { name: "ExecutarExercicioManual", component: ExecutarExercicioManual },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "ResultadoExercicio", component: ResultadoExercicio },
    { name: "ResultadoExercicio", component: ResultadoExercicio },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "MinhaAgenda", component: MinhaAgenda },
    { name: "MinhaAgenda", component: MinhaAgenda },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "MinhaEvolucao", component: MinhaEvolucao },
    { name: "MinhaEvolucao", component: MinhaEvolucao },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EvolucaoPaciente", component: EvolucaoPaciente },
    { name: "EvolucaoPaciente", component: EvolucaoPaciente },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Chat", component: Chat },
    { name: "Chat", component: Chat },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EditarPlanoPaciente", component: EditarPlanoPaciente },
    { name: "EditarPlanoPaciente", component: EditarPlanoPaciente },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EquipePaciente", component: EquipePaciente },
    { name: "EquipePaciente", component: EquipePaciente },
    // Gestão e catálogo de exercícios sob a visão do fisioterapeuta.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "ExerciciosFisioterapeuta", component: ExerciciosFisioterapeuta },
    { name: "ExerciciosFisioterapeuta", component: ExerciciosFisioterapeuta },
    // Visualização geral do perfil e dados cadastrais.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Perfil", component: Perfil },
    { name: "Perfil", component: Perfil },
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Acessibilidade", component: Acessibilidade },
    { name: "Acessibilidade", component: Acessibilidade },
    // Listagem e busca de pacientes atendidos pelo fisioterapeuta.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Pacientes", component: Pacientes },
    { name: "Pacientes", component: Pacientes },
    // Formulário de edição dos dados pessoais, profissionais e foto de perfil.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EditarPerfil", component: EditarPerfil },
    { name: "EditarPerfil", component: EditarPerfil },
    // Formulário para cadastro de novos pacientes.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "CadastrarPaciente", component: CadastrarPaciente },
    { name: "CadastrarPaciente", component: CadastrarPaciente },
    // Formulário de alteração de dados de pacientes já existentes.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "EditarPaciente", component: EditarPaciente },
    { name: "EditarPaciente", component: EditarPaciente },
    // Listagem e agenda de sessões de fisioterapia.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Sessoes", component: Sessoes },
    { name: "Sessoes", component: Sessoes },
    { name: "AgendaFisioterapeuta", component: AgendaFisioterapeuta },
    // Formulário de agendamento de novas sessões de fisioterapia.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "NovaSessao", component: NovaSessao },
    { name: "NovaSessao", component: NovaSessao },
    // Seleção de exercícios adicionais para inclusão na sessão.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "AdicionarExercicios", component: AdicionarExercicios },
    { name: "AdicionarExercicios", component: AdicionarExercicios },
    // Cadastro de novos modelos de exercícios no catálogo.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "CadastrarExercicio", component: CadastrarExercicio },
    { name: "CadastrarExercicio", component: CadastrarExercicio },
    // Modal transparente para edição de exercícios já cadastrados.
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: name: "EditarExercicio",
        name: "EditarExercicio",
        // Continua a instrução iniciada nas linhas anteriores: component: EditarExercicio,
        component: EditarExercicio,
        // Continua a instrução iniciada nas linhas anteriores: options: {
        options: {
            // Continua a instrução iniciada nas linhas anteriores: animation: "fade",
            animation: "fade",
            // Continua a instrução iniciada nas linhas anteriores: contentStyle: { backgroundColor: "transparent" },
            contentStyle: { backgroundColor: "transparent" },
            // Continua a instrução iniciada nas linhas anteriores: presentation: "transparentModal",
            presentation: "transparentModal",
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Modal transparente para alteração rápida da senha de acesso.
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: name: "AlterarSenha",
        name: "AlterarSenha",
        // Continua a instrução iniciada nas linhas anteriores: component: AlterarSenha,
        component: AlterarSenha,
        // Continua a instrução iniciada nas linhas anteriores: options: {
        options: {
            // Continua a instrução iniciada nas linhas anteriores: animation: "fade",
            animation: "fade",
            // Continua a instrução iniciada nas linhas anteriores: contentStyle: { backgroundColor: "transparent" },
            contentStyle: { backgroundColor: "transparent" },
            // Continua a instrução iniciada nas linhas anteriores: presentation: "transparentModal",
            presentation: "transparentModal",
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Central de notificações e avisos do aplicativo.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Notificacoes", component: Notificacoes },
    { name: "Notificacoes", component: Notificacoes },
    // Central de suporte ao usuário, canal por e-mail e perguntas frequentes (FAQ).
    // Abre ou continua uma estrutura de dados ou chamada: { name: "AjudaSuporte", component: AjudaSuporte },
    { name: "AjudaSuporte", component: AjudaSuporte },
    // Dashboard consolidado para o fisioterapeuta com métricas e atalhos rápidos.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "DashboardFisioterapeuta", component: DashboardFisioterapeuta },
    { name: "DashboardFisioterapeuta", component: DashboardFisioterapeuta },
    // Painel de gestão financeira e integração bancária Pix via Arkhé Bank.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Financeiro", component: Financeiro },
    { name: "Financeiro", component: Financeiro },
    // Painel de controle de segurança, biometria, 2FA, sessões e conformidade LGPD.
    // Abre ou continua uma estrutura de dados ou chamada: { name: "Seguranca", component: Seguranca },
    { name: "Seguranca", component: Seguranca },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Componente principal App que engloba toda a navegação do sistema.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function App() {
export default function App() {
    useEffect(() => {
        if (Platform.OS === 'web') return undefined;
        const Notifications = require('expo-notifications');
        const assinatura = Notifications.addNotificationResponseReceivedListener((resposta) => {
            abrirAvisoDaFila(resposta).catch((erro) =>
                console.warn('[Lista de espera] Falha ao abrir aviso:', erro.message));
        });
        return () => assinatura.remove();
    }, []);
    useEffect(() => {
        const conferir = () => sincronizarOfertasDeVaga().catch((erro) => {
            console.warn('[Lista de espera] Falha ao consultar ofertas:', erro.message);
        });
        conferir();
        const intervalo = setInterval(() => {
            if (AppState.currentState === 'active') conferir();
        }, 45000);
        const assinatura = AppState.addEventListener('change', (estado) => {
            if (estado === 'active') conferir();
        });
        return () => {
            clearInterval(intervalo);
            assinatura.remove();
        };
    }, []);
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Continua a instrução iniciada nas linhas anteriores: prepararNotificacoesLocais().catch((error) => {
        prepararNotificacoesLocais().catch((error) => {
            // Continua a instrução iniciada nas linhas anteriores: console.warn('[Notificações locais] Não foi possível preparar os avisos:', error.message);
            console.warn('[Notificações locais] Não foi possível preparar os avisos:', error.message);
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Uma resposta 401 ainda encerra a sessão imediatamente. Sair do Mova
        // para abrir YouTube, WhatsApp ou outro aplicativo não invalida o token
        // e não deve apagar a tela em que a pessoa estava trabalhando.
        // Devolve o resultado desta função: return subscribeToSessionInvalidation(() => {
        return subscribeToSessionInvalidation(() => {
            // Controla este caminho condicional: if (navigationRef.isReady()) {
            if (navigationRef.isReady()) {
                // Continua a instrução iniciada nas linhas anteriores: navigationRef.resetRoot({ index: 0, routes: [{ name: "Login" }] });
                navigationRef.resetRoot({ index: 0, routes: [{ name: "Login" }] });
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Devolve o resultado desta função: return (
    return (
        // Fornece o contexto de navegação para toda a árvore de componentes.
        <SafeAreaProvider>
            {/* A margem inferior do sistema é aplicada uma única vez para todas as telas. */}
            <SafeAreaView edges={['bottom']} style={styles.systemSafeArea}>
            <KeyboardAvoidingView
                behavior={Platform.select({ android: 'height', ios: 'padding' })}
                style={styles.keyboardArea}
            >
                <AccessibilityProvider>
                    <NavigationContainer
                        ref={navigationRef}
                        onReady={() => {
                            if (Platform.OS === 'web') return;
                            require('expo-notifications').getLastNotificationResponseAsync()
                                .then(abrirAvisoDaFila)
                                .catch((erro) => console.warn('[Lista de espera] Falha ao abrir aviso:', erro.message));
                        }}
                    >
                        {/* Pilha de telas sem barra de cabeçalho padrão para usar cabeçalhos customizados. */}
                        <Stack.Navigator
                            initialRouteName="Home"
                            screenOptions={{ headerShown: false }}
                        >
                            {/* Itera sobre a lista de telas registrando cada Stack.Screen dinamicamente. */}
                            {screens.map((screen) => (
                                // Insere este elemento na interface: <Stack.Screen key={screen.name} {...screen} />
                                <Stack.Screen key={screen.name} {...screen} />
                            ))}
                        </Stack.Navigator>
                    </NavigationContainer>
                </AccessibilityProvider>
            </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    systemSafeArea: { flex: 1, backgroundColor: '#F8FAFC' },
    // Continua a instrução iniciada nas linhas anteriores: keyboardArea: { flex: 1 },
    keyboardArea: { flex: 1 },
// Fecha a estrutura aberta nas linhas anteriores.
});
