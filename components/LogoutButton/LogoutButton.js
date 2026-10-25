// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa os ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook useState para gerenciar o carregamento do logout.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
// Importa componentes visuais nativos para diálogo de confirmação e botão.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa a função de logout do serviço de usuário.
// Importa os módulos ou valores indicados: import { logout } from '../../services/usuario/logout';
import { logout } from '../../services/usuario/logout';

// Componente de botão de logout com alerta de confirmação e reset da pilha de navegação.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function LogoutButton({ navigation }) {
export default function LogoutButton({ navigation }) {
    // Controla o estado de envio para bloquear múltiplos cliques e mostrar o spinner.
    // Declara ou atualiza os dados usados por este trecho: const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Executa a saída definitiva do app limpando tokens e voltando para a tela de Login.
    // Declara ou atualiza os dados usados por este trecho: const handleLogout = async () => {
    const handleLogout = async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Ativa o estado de carregamento.
            // Continua a instrução iniciada nas linhas anteriores: setIsLoggingOut(true);
            setIsLoggingOut(true);
            // Executa o logout no backend e limpa o AsyncStorage.
            // Aguarda a conclusão da operação assíncrona: await logout();
            await logout();
            // Reseta a navegação para impedir que o usuário volte com o botão de voltar.
            // Continua a instrução iniciada nas linhas anteriores: navigation?.reset({
            navigation?.reset({
                // Continua a instrução iniciada nas linhas anteriores: index: 0,
                index: 0,
                // Continua a instrução iniciada nas linhas anteriores: routes: [{ name: 'Login' }],
                routes: [{ name: 'Login' }],
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Notifica o usuário caso a conexão falhe.
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'Não foi possível sair',
                'Não foi possível sair',
                // Continua a instrução iniciada nas linhas anteriores: error.message || 'Tente novamente em instantes.',
                error.message || 'Tente novamente em instantes.',
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Desativa o spinner.
            // Continua a instrução iniciada nas linhas anteriores: setIsLoggingOut(false);
            setIsLoggingOut(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Abre um diálogo nativo solicitando a confirmação do usuário antes de deslogar.
    // Declara ou atualiza os dados usados por este trecho: const confirmLogout = () => {
    const confirmLogout = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Sair da conta',
            'Sair da conta',
            // Continua a instrução iniciada nas linhas anteriores: 'Deseja realmente sair?',
            'Deseja realmente sair?',
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Opção de cancelar a ação.
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Opção destrutiva que dispara o processo de logout.
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Sair', style: 'destructive', onPress: handleLogout },
                { text: 'Sair', style: 'destructive', onPress: handleLogout },
            // Fecha a estrutura aberta nas linhas anteriores.
            ],
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        // Botão tocável acessível com feedback visual.
        // Insere este elemento na interface: <TouchableOpacity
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
                // Insere este elemento na interface: <ActivityIndicator color="#B42318" size="small" />
                <ActivityIndicator color="#B42318" size="small" />
            // Continua a instrução iniciada nas linhas anteriores: ) : (
            ) : (
                <>
                    <Feather color="#B42318" name="log-out" size={16} />
                    <Text style={styles.label}>Sair</Text>
                </>
            )}
        </TouchableOpacity>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do botão de saída rápida.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: button: {
    button: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 5,
        gap: 5,
        // Continua a instrução iniciada nas linhas anteriores: height: 36,
        height: 36,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: minWidth: 62,
        minWidth: 62,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: buttonDisabled: {
    buttonDisabled: {
        // Continua a instrução iniciada nas linhas anteriores: opacity: 0.65,
        opacity: 0.65,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#B42318',
        color: '#B42318',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
