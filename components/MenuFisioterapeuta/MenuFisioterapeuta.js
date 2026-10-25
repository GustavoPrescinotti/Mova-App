// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa a coleção de ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa os blocos de construção de layout e toque do React Native.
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
// Importa o hook para respeitar as margens seguras inferiores do sistema.
// Importa os módulos ou valores indicados: import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Definição das cinco abas principais de navegação para a visão do Fisioterapeuta.
// Declara ou atualiza os dados usados por este trecho: const tabs = [
const tabs = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Home',
        id: 'Home',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Home',
        label: 'Home',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'DashboardFisioterapeuta',
        screen: 'DashboardFisioterapeuta',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'home',
        icon: 'home',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Pacientes',
        id: 'Pacientes',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Pacientes',
        label: 'Pacientes',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Pacientes',
        screen: 'Pacientes',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'users',
        icon: 'users',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Sessoes',
        id: 'Sessoes',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Sessões',
        label: 'Sessões',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Sessoes',
        screen: 'Sessoes',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'calendar',
        icon: 'calendar',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Exercicios',
        id: 'Exercicios',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Exercícios',
        label: 'Exercícios',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'ExerciciosFisioterapeuta',
        screen: 'ExerciciosFisioterapeuta',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'activity',
        icon: 'activity',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Financeiro',
        id: 'Financeiro',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Financeiro',
        label: 'Financeiro',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'Financeiro',
        screen: 'Financeiro',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'credit-card',
        icon: 'credit-card',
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
        // Continua a instrução iniciada nas linhas anteriores: icon: 'message-circle',
        icon: 'message-circle',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Barra de navegação inferior completa para a área de trabalho do Fisioterapeuta.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function MenuFisioterapeuta({ navigation, activeTab = 'Home' }) {
export default function MenuFisioterapeuta({ navigation, activeTab = 'Home' }) {
    // Lê as margens de área segura do dispositivo.
    // Declara ou atualiza os dados usados por este trecho: const insets = useSafeAreaInsets();
    const insets = useSafeAreaInsets();

    // Navega para a tela vinculada à aba quando tocada, se for diferente da aba atual.
    // Declara ou atualiza os dados usados por este trecho: const handlePress = (tab) => {
    const handlePress = (tab) => {
        // Controla este caminho condicional: if (tab.id !== activeTab && navigation?.navigate) {
        if (tab.id !== activeTab && navigation?.navigate) {
            // Continua a instrução iniciada nas linhas anteriores: navigation.navigate(tab.screen);
            navigation.navigate(tab.screen);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        // Contêiner com altura flexível e compensação da barra de navegação virtual do sistema.
        <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 6) }]}>
            {/* Itera sobre as abas renderizando cada botão com seu respectivo ícone e texto. */}
            {tabs.map((tab) => {
                // Checa se esta é a aba atualmente aberta pelo usuário.
                // Declara ou atualiza os dados usados por este trecho: const isActive = activeTab === tab.id;
                const isActive = activeTab === tab.id;

                // Devolve o resultado desta função: return (
                return (
                    // Insere este elemento na interface: <TouchableOpacity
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
                // Fecha a estrutura aberta nas linhas anteriores.
                );
            })}
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais da barra inferior com 5 colunas distribuídas igualmente.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderTopColor: '#E9EEF5',
        borderTopColor: '#E9EEF5',
        // Continua a instrução iniciada nas linhas anteriores: borderTopWidth: StyleSheet.hairlineWidth,
        borderTopWidth: StyleSheet.hairlineWidth,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 64,
        minHeight: 64,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 4,
        paddingHorizontal: 4,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 6,
        paddingTop: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tab: {
    tab: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 22,
        borderRadius: 22,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 72,
        maxWidth: 72,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 4,
        paddingHorizontal: 4,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: activeContent: {
    activeContent: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#303945',
        color: '#303945',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '500',
        fontWeight: '500',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: activeLabel: {
    activeLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
