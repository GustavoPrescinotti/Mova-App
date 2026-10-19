import { Text } from '../AccessibleText';
// Importa a coleção de ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React.
import React from 'react';
// Importa os blocos de construção de layout e toque do React Native.
import {
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa o hook para respeitar as margens seguras inferiores do sistema.
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Definição das cinco abas principais de navegação para a visão do Fisioterapeuta.
const tabs = [
    {
        id: 'Home',
        label: 'Home',
        screen: 'DashboardFisioterapeuta',
        icon: 'home',
    },
    {
        id: 'Pacientes',
        label: 'Pacientes',
        screen: 'Pacientes',
        icon: 'users',
    },
    {
        id: 'Sessoes',
        label: 'Sessões',
        screen: 'Sessoes',
        icon: 'calendar',
    },
    {
        id: 'Exercicios',
        label: 'Exercícios',
        screen: 'ExerciciosFisioterapeuta',
        icon: 'activity',
    },
    {
        id: 'Financeiro',
        label: 'Financeiro',
        screen: 'Financeiro',
        icon: 'credit-card',
    },
    {
        id: 'Chat',
        label: 'Chats',
        screen: 'Chat',
        icon: 'message-circle',
    },
];

// Barra de navegação inferior completa para a área de trabalho do Fisioterapeuta.
export default function MenuFisioterapeuta({ navigation, activeTab = 'Home' }) {
    // Lê as margens de área segura do dispositivo.
    const insets = useSafeAreaInsets();

    // Navega para a tela vinculada à aba quando tocada, se for diferente da aba atual.
    const handlePress = (tab) => {
        if (tab.id !== activeTab && navigation?.navigate) {
            navigation.navigate(tab.screen);
        }
    };

    return (
        // Contêiner com altura flexível e compensação da barra de navegação virtual do sistema.
        <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 6) }]}>
            {/* Itera sobre as abas renderizando cada botão com seu respectivo ícone e texto. */}
            {tabs.map((tab) => {
                // Checa se esta é a aba atualmente aberta pelo usuário.
                const isActive = activeTab === tab.id;

                return (
                    <TouchableOpacity
                        key={tab.id}
                        accessibilityLabel={tab.label}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: isActive }}
                        activeOpacity={0.8}
                        onPress={() => handlePress(tab)}
                        style={styles.tab}
                    >
                        {/* Pílula de destaque visual: fundo azul Mova `#0058BC` quando ativa. */}
                        <View style={[styles.content, isActive && styles.activeContent]}>
                            {/* Ícone Feather dimensionado para acomodar 5 abas confortavelmente. */}
                            <Feather
                                color={isActive ? '#FFFFFF' : '#2E3742'}
                                name={tab.icon}
                                size={18}
                            />
                            {/* Legenda com redução automática de fonte caso a tela seja estreita. */}
                            <Text
                                adjustsFontSizeToFit
                                minimumFontScale={0.8}
                                numberOfLines={1}
                                style={[styles.label, isActive && styles.activeLabel]}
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

// Estilos visuais da barra inferior com 5 colunas distribuídas igualmente.
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderTopColor: '#E9EEF5',
        borderTopWidth: StyleSheet.hairlineWidth,
        flexDirection: 'row',
        minHeight: 64,
        paddingHorizontal: 4,
        paddingTop: 6,
    },
    tab: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        borderRadius: 22,
        height: 48,
        justifyContent: 'center',
        maxWidth: 72,
        paddingHorizontal: 4,
        width: '100%',
    },
    activeContent: {
        backgroundColor: '#0058BC',
    },
    label: {
        color: '#303945',
        fontSize: 10,
        fontWeight: '500',
        marginTop: 2,
        textAlign: 'center',
    },
    activeLabel: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
