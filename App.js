// Importa o container essencial de navegação do React Navigation.
import { createNavigationContainerRef, NavigationContainer } from "@react-navigation/native";
// Importa o criador de pilha nativa de telas para transições fluidas e performáticas.
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect, useRef } from "react";
import { AppState, KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import { prepararNotificacoesLocais } from "./services/localNotifications";
import { atividadeNativaAutorizada, limparAtividadeNativa } from "./services/atividadeNativa";
import {
    getSession,
    subscribeToSessionInvalidation,
} from "./services/usuario/usuarioStorage";

// Importa todas as telas do aplicativo para compor a árvore de rotas.
import Dashboard from "./screens/Dashboard";
import DashboardFisioterapeuta from "./screens/DashboardFisioterapeuta";
import DashboardAdministrador from "./screens/DashboardAdministrador";
import AlterarSenha from "./screens/AlterarSenha";
import AjudaSuporte from "./screens/AjudaSuporte";
import EditarPerfil from "./screens/EditarPerfil";
import EditarPaciente from "./screens/EditarPaciente";
import CadastrarPaciente from "./screens/CadastrarPaciente";
import Exercicios from "./screens/Exercicios";
import ExecutarExercicio from "./screens/ExecutarExercicio";
import ExecutarExercicioManual from "./screens/ExecutarExercicioManual";
import ResultadoExercicio from "./screens/ResultadoExercicio";
import ExerciciosFisioterapeuta from "./screens/ExerciciosFisioterapeuta";
import CadastrarExercicio from "./screens/CadastrarExercicio";
import EditarExercicio from "./screens/EditarExercicio";
import Sessoes from "./screens/Sessoes";
import NovaSessao from "./screens/NovaSessao";
import AdicionarExercicios from "./screens/AdicionarExercicios";
import Home from "./screens/Home";
import Login from "./screens/Login";
import NovaSenha from "./screens/NovaSenha";
import Notificacoes from "./screens/Notificacoes";
import Perfil from "./screens/Perfil";
import Pacientes from "./screens/Pacientes";
import RedefinirSenha from "./screens/RedefinirSenha";
import VerificarEmail from "./screens/VerificarEmail";
import Financeiro from "./screens/Financeiro";
import Seguranca from "./screens/Seguranca";
import EditarPlanoPaciente from "./screens/EditarPlanoPaciente";
import EquipePaciente from "./screens/EquipePaciente";
import MinhaAgenda from "./screens/MinhaAgenda";
import MinhaEvolucao from "./screens/MinhaEvolucao";
import EvolucaoPaciente from "./screens/EvolucaoPaciente";
import Chat from "./screens/Chat";
import Acessibilidade from "./screens/Acessibilidade";
import AdminFisioterapeutas from "./screens/AdminFisioterapeutas";
import CadastrarFisioterapeuta from "./screens/CadastrarFisioterapeuta";
import EditarFisioterapeuta from "./screens/EditarFisioterapeuta";
import AdminUsuarios from "./screens/AdminUsuarios";
import AdminAdministradores from "./screens/AdminAdministradores";
import CadastrarAdministrador from "./screens/CadastrarAdministrador";
import EditarAdministrador from "./screens/EditarAdministrador";
import AdminAuditoria from "./screens/AdminAuditoria";


// Cria a instância do navegador em pilha (Stack Navigator).
const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

// Configura o mapeamento de todas as rotas e componentes correspondentes do app.
const screens = [
    // Tela inicial de apresentação / onboarding.
    { name: "Home", component: Home },
    // Tela de autenticação por CPF e senha com suporte a biometria.
    { name: "Login", component: Login },
    // Tela da 1ª etapa de recuperação de senha por e-mail.
    { name: "RedefinirSenha", component: RedefinirSenha },
    // Tela da 2ª etapa para validação do código de 6 dígitos recebido.
    { name: "VerificarEmail", component: VerificarEmail },
    // Tela da 3ª etapa para digitação e confirmação da nova senha.
    { name: "NovaSenha", component: NovaSenha },
    // Dashboard principal do paciente com planos de exercícios.
    { name: "Dashboard", component: Dashboard },
    // Área inicial de contas administrativas.
    { name: "DashboardAdministrador", component: DashboardAdministrador },
    // Gestão administrativa completa
    { name: "AdminFisioterapeutas", component: AdminFisioterapeutas },
    { name: "CadastrarFisioterapeuta", component: CadastrarFisioterapeuta },
    { name: "EditarFisioterapeuta", component: EditarFisioterapeuta },
    { name: "AdminUsuarios", component: AdminUsuarios },
    { name: "AdminAdministradores", component: AdminAdministradores },
    { name: "CadastrarAdministrador", component: CadastrarAdministrador },
    { name: "EditarAdministrador", component: EditarAdministrador },
    { name: "AdminAuditoria", component: AdminAuditoria },

    // Catálogo e acompanhamento de exercícios prescritos para o paciente.
    { name: "Exercicios", component: Exercicios },
    { name: "ExecutarExercicio", component: ExecutarExercicio },
    { name: "ExecutarExercicioManual", component: ExecutarExercicioManual },
    { name: "ResultadoExercicio", component: ResultadoExercicio },
    { name: "MinhaAgenda", component: MinhaAgenda },
    { name: "MinhaEvolucao", component: MinhaEvolucao },
    { name: "EvolucaoPaciente", component: EvolucaoPaciente },
    { name: "Chat", component: Chat },
    { name: "EditarPlanoPaciente", component: EditarPlanoPaciente },
    { name: "EquipePaciente", component: EquipePaciente },
    // Gestão e catálogo de exercícios sob a visão do fisioterapeuta.
    { name: "ExerciciosFisioterapeuta", component: ExerciciosFisioterapeuta },
    // Visualização geral do perfil e dados cadastrais.
    { name: "Perfil", component: Perfil },
    { name: "Acessibilidade", component: Acessibilidade },
    // Listagem e busca de pacientes atendidos pelo fisioterapeuta.
    { name: "Pacientes", component: Pacientes },
    // Formulário de edição dos dados pessoais, profissionais e foto de perfil.
    { name: "EditarPerfil", component: EditarPerfil },
    // Formulário para cadastro de novos pacientes.
    { name: "CadastrarPaciente", component: CadastrarPaciente },
    // Formulário de alteração de dados de pacientes já existentes.
    { name: "EditarPaciente", component: EditarPaciente },
    // Listagem e agenda de sessões de fisioterapia.
    { name: "Sessoes", component: Sessoes },
    // Formulário de agendamento de novas sessões de fisioterapia.
    { name: "NovaSessao", component: NovaSessao },
    // Seleção de exercícios adicionais para inclusão na sessão.
    { name: "AdicionarExercicios", component: AdicionarExercicios },
    // Cadastro de novos modelos de exercícios no catálogo.
    { name: "CadastrarExercicio", component: CadastrarExercicio },
    // Modal transparente para edição de exercícios já cadastrados.
    {
        name: "EditarExercicio",
        component: EditarExercicio,
        options: {
            animation: "fade",
            contentStyle: { backgroundColor: "transparent" },
            presentation: "transparentModal",
        },
    },
    // Modal transparente para alteração rápida da senha de acesso.
    {
        name: "AlterarSenha",
        component: AlterarSenha,
        options: {
            animation: "fade",
            contentStyle: { backgroundColor: "transparent" },
            presentation: "transparentModal",
        },
    },
    // Central de notificações e avisos do aplicativo.
    { name: "Notificacoes", component: Notificacoes },
    // Central de suporte ao usuário, canal por e-mail e perguntas frequentes (FAQ).
    { name: "AjudaSuporte", component: AjudaSuporte },
    // Dashboard consolidado para o fisioterapeuta com métricas e atalhos rápidos.
    { name: "DashboardFisioterapeuta", component: DashboardFisioterapeuta },
    // Painel de gestão financeira e integração bancária Pix via Arkhé Bank.
    { name: "Financeiro", component: Financeiro },
    // Painel de controle de segurança, biometria, 2FA, sessões e conformidade LGPD.
    { name: "Seguranca", component: Seguranca },
];

// Componente principal App que engloba toda a navegação do sistema.
export default function App() {
    const appState = useRef(AppState.currentState);
    const shouldLockOnForeground = useRef(false);

    const showLogin = () => {
        limparAtividadeNativa();
        if (navigationRef.isReady()) {
            navigationRef.resetRoot({ index: 0, routes: [{ name: "Login" }] });
        }
    };

    useEffect(() => {
        prepararNotificacoesLocais().catch((error) => {
            console.warn('[Notificações locais] Não foi possível preparar os avisos:', error.message);
        });
    }, []);

    useEffect(() => {
        const unsubscribeInvalidation = subscribeToSessionInvalidation(showLogin);
        const subscription = AppState.addEventListener('change', async (nextAppState) => {
            // Do not use "inactive" here: iOS can enter that state while its
            // own Face ID dialog is on screen. Backgrounding requires an unlock,
            // except during a short, explicit native picker/share operation.
            if (nextAppState === 'background') {
                shouldLockOnForeground.current = true;
            }

            if (appState.current === 'background' && nextAppState === 'active' && shouldLockOnForeground.current) {
                shouldLockOnForeground.current = false;
                const session = await getSession();
                if (session?.accessToken && !atividadeNativaAutorizada(session.accessToken)) {
                    showLogin();
                }
            }

            appState.current = nextAppState;
        });

        return () => {
            subscription.remove();
            unsubscribeInvalidation();
        };
    }, []);

    return (
        // Fornece o contexto de navegação para toda a árvore de componentes.
        <SafeAreaProvider>
            <KeyboardAvoidingView
                behavior={Platform.select({ android: 'height', ios: 'padding' })}
                style={styles.keyboardArea}
            >
                <AccessibilityProvider>
                    <NavigationContainer ref={navigationRef}>
                        {/* Pilha de telas sem barra de cabeçalho padrão para usar cabeçalhos customizados. */}
                        <Stack.Navigator
                            initialRouteName="Home"
                            screenOptions={{ headerShown: false }}
                        >
                            {/* Itera sobre a lista de telas registrando cada Stack.Screen dinamicamente. */}
                            {screens.map((screen) => (
                                <Stack.Screen key={screen.name} {...screen} />
                            ))}
                        </Stack.Navigator>
                    </NavigationContainer>
                </AccessibilityProvider>
            </KeyboardAvoidingView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    keyboardArea: { flex: 1 },
});
