import { Text } from '../AccessibleText';
// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook useState para gerenciar o carregamento do logout.
import React, { useState } from 'react';
// Importa componentes visuais nativos para diálogo de confirmação e botão.
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
// Importa a função de logout do serviço de usuário.
import { logout } from '../../services/usuario/logout';

// Componente de botão de logout com alerta de confirmação e reset da pilha de navegação.
export default function LogoutButton({ navigation }) {
    // Controla o estado de envio para bloquear múltiplos cliques e mostrar o spinner.
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Executa a saída definitiva do app limpando tokens e voltando para a tela de Login.
    const handleLogout = async () => {
        try {
            // Ativa o estado de carregamento.
            setIsLoggingOut(true);
            // Executa o logout no backend e limpa o AsyncStorage.
            await logout();
            // Reseta a navegação para impedir que o usuário volte com o botão de voltar.
            navigation?.reset({
                index: 0,
                routes: [{ name: 'Login' }],
            });
        } catch (error) {
            // Notifica o usuário caso a conexão falhe.
            Alert.alert(
                'Não foi possível sair',
                error.message || 'Tente novamente em instantes.',
            );
        } finally {
            // Desativa o spinner.
            setIsLoggingOut(false);
        }
    };

    // Abre um diálogo nativo solicitando a confirmação do usuário antes de deslogar.
    const confirmLogout = () => {
        Alert.alert(
            'Sair da conta',
            'Deseja realmente sair?',
            [
                // Opção de cancelar a ação.
                { text: 'Cancelar', style: 'cancel' },
                // Opção destrutiva que dispara o processo de logout.
                { text: 'Sair', style: 'destructive', onPress: handleLogout },
            ],
        );
    };

    return (
        // Botão tocável acessível com feedback visual.
        <TouchableOpacity
            accessibilityLabel="Sair da conta"
            accessibilityRole="button"
            activeOpacity={0.75}
            disabled={isLoggingOut}
            onPress={confirmLogout}
            style={[styles.button, isLoggingOut && styles.buttonDisabled]}
        >
            {/* Exibe spinner em vermelho durante o processo ou o ícone com a legenda Sair. */}
            {isLoggingOut ? (
                <ActivityIndicator color="#B42318" size="small" />
            ) : (
                <>
                    <Feather color="#B42318" name="log-out" size={16} />
                    <Text style={styles.label}>Sair</Text>
                </>
            )}
        </TouchableOpacity>
    );
}

// Estilos visuais do botão de saída rápida.
const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 5,
        height: 36,
        justifyContent: 'center',
        minWidth: 62,
    },
    buttonDisabled: {
        opacity: 0.65,
    },
    label: {
        color: '#B42318',
        fontSize: 12,
        fontWeight: '700',
    },
});
