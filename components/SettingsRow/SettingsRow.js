// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa os ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa os componentes nativos de toque com feedback e estilização.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';

// Linha de opção de menu interativa para telas de perfil e configurações.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function SettingsRow({ icon, label, onPress, showDivider = false }) {
export default function SettingsRow({ icon, label, onPress, showDivider = false }) {
    // Devolve o resultado desta função: return (
    return (
        // Componente tocável com acessibilidade e feedback suave ao pressionar.
        // Insere este elemento na interface: <Pressable
        <Pressable
            accessibilityLabel={label}
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [styles.row, showDivider && styles.divider, pressed && styles.pressed]}
        >
            {/* Ícone representativo da opção (ex: 'user', 'bell', 'shield'). */}
            <Feather color="#35445C" name={icon} size={24} strokeWidth={1.7} />
            {/* Texto descritivo da opção de menu. */}
            <Text style={styles.label}>{label}</Text>
            {/* Seta indicativa de navegação à direita. */}
            <Feather color="#64748B" name="chevron-right" size={23} strokeWidth={1.8} />
        </Pressable>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Card contenedor com bordas e cantos arredondados para agrupar múltiplas linhas de configuração.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function SettingsCard({ children, style }) {
export function SettingsCard({ children, style }) {
    {/* Devolve o resultado desta função: return <View style={[styles.card, style]}>{children}</View>; */}
    return <View style={[styles.card, style]}>{children}</View>;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do cartão e das linhas com divisores suaves.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: card: {
    card: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DCE5F0',
        borderColor: '#DCE5F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: row: {
    row: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 59,
        minHeight: 59,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 17,
        paddingHorizontal: 17,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: divider: {
    divider: {
        // Continua a instrução iniciada nas linhas anteriores: borderBottomColor: '#E5EAF1',
        borderBottomColor: '#E5EAF1',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomWidth: 1,
        borderBottomWidth: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: pressed: {
    pressed: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F5F9FF',
        backgroundColor: '#F5F9FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#35445C',
        color: '#35445C',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15.5,
        fontSize: 15.5,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 20,
        marginLeft: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
