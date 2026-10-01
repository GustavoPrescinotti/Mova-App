import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Dashboard from "./screens/Dashboard";
import DashboardFisioterapeuta from "./screens/DashboardFisioterapeuta";
import AlterarSenha from "./screens/AlterarSenha";
import AjudaSuporte from "./screens/AjudaSuporte";
import EditarPerfil from "./screens/EditarPerfil";
import EditarPaciente from "./screens/EditarPaciente";
import CadastrarPaciente from "./screens/CadastrarPaciente";
import Exercicios from "./screens/Exercicios";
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

const Stack = createNativeStackNavigator();
const screens = [
    { name: "Home", component: Home },
    { name: "Login", component: Login },
    { name: "RedefinirSenha", component: RedefinirSenha },
    { name: "VerificarEmail", component: VerificarEmail },
    { name: "NovaSenha", component: NovaSenha },
    { name: "Dashboard", component: Dashboard },
    { name: "Exercicios", component: Exercicios },
    { name: "ExerciciosFisioterapeuta", component: ExerciciosFisioterapeuta },
    { name: "Perfil", component: Perfil },
    { name: "Pacientes", component: Pacientes },
    { name: "EditarPerfil", component: EditarPerfil },
    { name: "CadastrarPaciente", component: CadastrarPaciente },
    { name: "EditarPaciente", component: EditarPaciente },
    { name: "Sessoes", component: Sessoes },
    { name: "NovaSessao", component: NovaSessao },
    { name: "AdicionarExercicios", component: AdicionarExercicios },
    { name: "CadastrarExercicio", component: CadastrarExercicio },
    {
        name: "EditarExercicio",
        component: EditarExercicio,
        options: {
            animation: "fade",
            contentStyle: { backgroundColor: "transparent" },
            presentation: "transparentModal",
        },
    },
    {
        name: "AlterarSenha",
        component: AlterarSenha,
        options: {
            animation: "fade",
            contentStyle: { backgroundColor: "transparent" },
            presentation: "transparentModal",
        },
    },
    { name: "Notificacoes", component: Notificacoes },
    { name: "AjudaSuporte", component: AjudaSuporte },
    { name: "DashboardFisioterapeuta", component: DashboardFisioterapeuta },
    { name: "Financeiro", component: Financeiro },
    { name: "Seguranca", component: Seguranca },
];

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{ headerShown: false }}
            >
                {screens.map((screen) => (
                    <Stack.Screen key={screen.name} {...screen} />
                ))}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
