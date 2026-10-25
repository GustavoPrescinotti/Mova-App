// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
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
// Importa os módulos ou valores indicados: import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Definição das abas de navegação da área administrativa.
// Declara ou atualiza os dados usados por este trecho: const tabs = [
const tabs = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Home',
        id: 'Home',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Home',
        label: 'Home',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'DashboardAdministrador',
        screen: 'DashboardAdministrador',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'home',
        icon: 'home',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Fisioterapeutas',
        id: 'Fisioterapeutas',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Fisioterapeutas',
        label: 'Fisioterapeutas',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'AdminFisioterapeutas',
        screen: 'AdminFisioterapeutas',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'user-check',
        icon: 'user-check',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Usuarios',
        id: 'Usuarios',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Usuários',
        label: 'Usuários',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'AdminUsuarios',
        screen: 'AdminUsuarios',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'users',
        icon: 'users',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Administradores',
        id: 'Administradores',
        // Continua a instrução iniciada nas linhas anteriores: label: 'ADMs',
        label: 'ADMs',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'AdminAdministradores',
        screen: 'AdminAdministradores',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'shield',
        icon: 'shield',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'Auditoria',
        id: 'Auditoria',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Auditoria',
        label: 'Auditoria',
        // Continua a instrução iniciada nas linhas anteriores: screen: 'AdminAuditoria',
        screen: 'AdminAuditoria',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'file-text',
        icon: 'file-text',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function MenuAdministrador({ navigation, activeTab = 'Home' }) {
export default function MenuAdministrador({ navigation, activeTab = 'Home' }) {
    // Declara ou atualiza os dados usados por este trecho: const insets = useSafeAreaInsets();
    const insets = useSafeAreaInsets();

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
        <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 6) }]}>
            {tabs.map((tab) => {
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
                        <View style={[styles.content, isActive && styles.activeContent]}>
                            <Feather
                                color={isActive ? '#FFFFFF' : '#2E3742'}
                                name={tab.icon}
                                size={19}
                            />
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
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 8,
        paddingHorizontal: 8,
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
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 82,
        maxWidth: 82,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 6,
        paddingHorizontal: 6,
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
