// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa a coleção de ícones MaterialCommunityIcons da Expo.
// Importa os módulos ou valores indicados: import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
// Importa o React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa os componentes nativos de layout e interação por toque.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa hook para respeitar a área segura inferior (evitando sobreposição com a barra de gestos).
// Importa os módulos ou valores indicados: import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Definição das abas inferiores de navegação disponíveis para o paciente.
// Declara ou atualiza os dados usados por este trecho: const tabs = [
const tabs = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Home',
        id: 'Home',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Home',
        label: 'Home',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Dashboard',
        screen: 'Dashboard',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'home-outline',
        icon: 'home-outline',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Exercises',
        id: 'Exercises',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Exercícios',
        label: 'Exercícios',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Exercicios',
        screen: 'Exercicios',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'dumbbell',
        icon: 'dumbbell',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Chat',
        id: 'Chat',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Chats',
        label: 'Chats',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Chat',
        screen: 'Chat',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'chat-outline',
        icon: 'chat-outline',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Profile',
        id: 'Profile',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Perfil',
        label: 'Perfil',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Perfil',
        screen: 'Perfil',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'account-outline',
        icon: 'account-outline',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Barra de navegação inferior (Bottom Navigation Bar) exclusiva para a visão do Paciente.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function MenuUsuario({ activeTab, setActiveTab, navigation }) {
export default function MenuUsuario({ activeTab, setActiveTab, navigation }) {
    // Lê os espaçamentos dinâmicos da área segura do sistema operacional.
    // Declara ou atualiza os dados usados por este trecho: const insets = useSafeAreaInsets();
    const insets = useSafeAreaInsets();

    // Gerencia a troca de aba e aciona a navegação entre telas.
    // Declara ou atualiza os dados usados por este trecho: const handlePress = (tab) => {
    const handlePress = (tab) => {
        // Obtém as rotas cadastradas no navegador para evitar erros de navegação inválida.
        // Declara ou atualiza os dados usados por este trecho: const availableRoutes = navigation?.getState?.()?.routeNames || [];
        const availableRoutes = navigation?.getState?.()?.routeNames || [];

        // Interrompe caso a rota solicitada não exista na pilha.
        // Controla este caminho condicional: if (!availableRoutes.includes(tab.screen)) {
        if (!availableRoutes.includes(tab.screen)) {
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Atualiza o estado da aba ativa localmente se fornecido.
        // Continua a instrução iniciada nas linhas anteriores: setActiveTab?.(tab.id);
        setActiveTab?.(tab.id);

        // Dispara a navegação caso o usuário toque em uma aba diferente da atual.
        // Controla este caminho condicional: if (tab.id !== activeTab) {
        if (tab.id !== activeTab) {
            // Continua a instrução iniciada nas linhas anteriores: navigation.navigate(tab.screen);
            navigation.navigate(tab.screen);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        // Contêiner fixo na base da tela com padding dinâmico para a barra de navegação do celular.
        <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
            {/* Itera sobre as abas renderizando os botões e ícones. */}
            {tabs.map((tab) => {
                // Identifica se a aba atual é a que está selecionada.
                // Declara ou atualiza os dados usados por este trecho: const isActive = activeTab === tab.id;
                const isActive = activeTab === tab.id;

                // Devolve o resultado desta função: return (
                return (
                    // Insere este elemento na interface: <TouchableOpacity
                    <TouchableOpacity
                        key={tab.id}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: isActive }}
                        accessibilityLabel={tab.label}
                        activeOpacity={0.78}
                        style={styles.tabItem}
                        onPress={() => handlePress(tab)}
                    >
                        {/* Pílula de destaque com fundo azul quando a aba está ativa. */}
                        <View style={[styles.tabContent, isActive && styles.tabContentActive]}>
                            {/* Caixa de alinhamento fixo para o ícone vetorial. */}
                            <View style={styles.iconSlot}>
                                <MaterialCommunityIcons
                                    color={isActive ? '#FFFFFF' : '#35445C'}
                                    name={tab.icon}
                                    size={25}
                                />
                            </View>
                            {/* Rótulo textual da aba com tipografia ajustada para estado ativo/inativo. */}
                            <Text
                                numberOfLines={1}
                                style={[styles.tabLabel, isActive && styles.tabLabelActive]}
                            >
                                {tab.label}
                            </Text>
                        </View>
                    </TouchableOpacity>
                // Fecha a estrutura aberta nas linhas anteriores.
                );
            })}
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais da barra inferior flutuante com elevação e sombra suave.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: bottomBar: {
    bottomBar: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 76,
        minHeight: 76,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderTopWidth: StyleSheet.hairlineWidth,
        borderTopWidth: StyleSheet.hairlineWidth,
        // Continua a instrução iniciada nas linhas anteriores: borderTopColor: '#E8EDF4',
        borderTopColor: '#E8EDF4',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 0,
        paddingHorizontal: 0,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 7,
        paddingTop: 7,
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#94A3B8',
        shadowColor: '#94A3B8',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: -2 },
        shadowOffset: { width: 0, height: -2 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.08,
        shadowOpacity: 0.08,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 8,
        elevation: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tabItem: {
    tabItem: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexBasis: '25%',
        flexBasis: '25%',
        // Continua a instrução iniciada nas linhas anteriores: flexGrow: 0,
        flexGrow: 0,
        // Continua a instrução iniciada nas linhas anteriores: flexShrink: 0,
        flexShrink: 0,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 66,
        minHeight: 66,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tabContent: {
    tabContent: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 28,
        borderRadius: 28,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 62,
        minHeight: 62,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 88,
        maxWidth: 88,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tabContentActive: {
    tabContentActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1976E9',
        backgroundColor: '#1976E9',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: iconSlot: {
    iconSlot: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 25,
        height: 25,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 25,
        width: 25,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tabLabel: {
    tabLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#4B5563',
        color: '#4B5563',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 14,
        lineHeight: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tabLabelActive: {
    tabLabelActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
