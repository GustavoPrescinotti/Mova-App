import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Dashboard from "./screens/Dashboard";
import DashboardFisioterapeuta from "./screens/DashboardFisioterapeuta";
import Home from "./screens/Home";
import Login from "./screens/Login";
import NovaSenha from "./screens/NovaSenha";
import RedefinirSenha from "./screens/RedefinirSenha";
import VerificarEmail from "./screens/VerificarEmail";

const Stack = createNativeStackNavigator();
const screens = [
    { name: "Home", component: Home },
    { name: "Login", component: Login },
    { name: "RedefinirSenha", component: RedefinirSenha },
    { name: "VerificarEmail", component: VerificarEmail },
    { name: "NovaSenha", component: NovaSenha },
    { name: "Dashboard", component: Dashboard },
    { name: "DashboardFisioterapeuta", component: DashboardFisioterapeuta },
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
