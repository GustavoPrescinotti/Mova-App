import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./screens/Home";
import Login from "./screens/Login";
import RedefinirSenha from "./screens/RedefinirSenha";
import VerificarEmail from "./screens/VerificarEmail";
import NovaSenha from "./screens/NovaSenha";
import Dashboard from "./screens/Dashboard";
import DashboardFisioterapeuta from "./screens/DashboardFisioterapeuta";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerBackTitleVisible: false,
                    headerTintColor: "#1E50A2",
                    headerStyle: { backgroundColor: "#FFFFFF" },
                    headerTitleStyle: { fontWeight: "bold" },
                }}
            >
                <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
                <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
                <Stack.Screen name="RedefinirSenha" component={RedefinirSenha} options={{ headerShown: false }} />
                <Stack.Screen name="VerificarEmail" component={VerificarEmail} options={{ headerShown: false }} />
                <Stack.Screen name="NovaSenha" component={NovaSenha} options={{ headerShown: false }} />
                <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
                <Stack.Screen
                    name="DashboardFisioterapeuta"
                    component={DashboardFisioterapeuta}
                    options={{ headerShown: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
