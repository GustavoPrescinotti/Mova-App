import { Text } from '../AccessibleText';
// Importa a coleção de ícones MaterialCommunityIcons da Expo.
import { MaterialCommunityIcons } from '@expo/vector-icons';
// Importa o React.
import React from 'react';
// Importa os componentes nativos de layout e interação por toque.
import {
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa hook para respeitar a área segura inferior (evitando sobreposição com a barra de gestos).
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Definição das abas inferiores de navegação disponíveis para o paciente.
const tabs = [
    {
        id: 'Home',
        label: 'Home',
        screen: 'Dashboard',
        icon: 'home-outline',
    },
    {
        id: 'Exercises',
        label: 'Exercícios',
        screen: 'Exercicios',
        icon: 'dumbbell',
    },
    {
        id: 'Chat',
        label: 'Chats',
        screen: 'Chat',
        icon: 'chat-outline',
    },
    {
        id: 'Profile',
        label: 'Perfil',
        screen: 'Perfil',
        icon: 'account-outline',
    },
];

// Barra de navegação inferior (Bottom Navigation Bar) exclusiva para a visão do Paciente.
export default function MenuUsuario({ activeTab, setActiveTab, navigation }) {
    // Lê os espaçamentos dinâmicos da área segura do sistema operacional.
    const insets = useSafeAreaInsets();

    // Gerencia a troca de aba e aciona a navegação entre telas.
    const handlePress = (tab) => {
        // Obtém as rotas cadastradas no navegador para evitar erros de navegação inválida.
        const availableRoutes = navigation?.getState?.()?.routeNames || [];

        // Interrompe caso a rota solicitada não exista na pilha.
        if (!availableRoutes.includes(tab.screen)) {
            return;
        }

        // Atualiza o estado da aba ativa localmente se fornecido.
        setActiveTab?.(tab.id);

        // Dispara a navegação caso o usuário toque em uma aba diferente da atual.
        if (tab.id !== activeTab) {
            navigation.navigate(tab.screen);
        }
    };

    return (
        // Contêiner fixo na base da tela com padding dinâmico para a barra de navegação do celular.
        <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
            {/* Itera sobre as abas renderizando os botões e ícones. */}
            {tabs.map((tab) => {
                // Identifica se a aba atual é a que está selecionada.
                const isActive = activeTab === tab.id;

                return (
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
                );
            })}
        </View>
    );
}

// Estilos visuais da barra inferior flutuante com elevação e sombra suave.
const styles = StyleSheet.create({
    bottomBar: {
        flexDirection: 'row',
        minHeight: 76,
        backgroundColor: '#FFFFFF',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#E8EDF4',
        paddingHorizontal: 0,
        paddingTop: 7,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#94A3B8',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 8,
    },
    tabItem: {
        alignItems: 'center',
        flexBasis: '25%',
        flexGrow: 0,
        flexShrink: 0,
        minHeight: 66,
        justifyContent: 'center',
    },
    tabContent: {
        alignItems: 'center',
        borderRadius: 28,
        minHeight: 62,
        justifyContent: 'center',
        width: '100%',
        maxWidth: 88,
    },
    tabContentActive: {
        backgroundColor: '#1976E9',
    },
    iconSlot: {
        alignItems: 'center',
        height: 25,
        justifyContent: 'center',
        width: 25,
    },
    tabLabel: {
        color: '#4B5563',
        fontSize: 11,
        fontWeight: '600',
        lineHeight: 14,
        marginTop: 3,
        textAlign: 'center',
        width: '100%',
    },
    tabLabelActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
