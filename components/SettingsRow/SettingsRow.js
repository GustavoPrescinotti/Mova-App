import { Text } from '../AccessibleText';
// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React.
import React from 'react';
// Importa os componentes nativos de toque com feedback e estilização.
import {
    Pressable,
    StyleSheet,
    View,
} from 'react-native';

// Linha de opção de menu interativa para telas de perfil e configurações.
export default function SettingsRow({ icon, label, onPress, showDivider = false }) {
    return (
        // Componente tocável com acessibilidade e feedback suave ao pressionar.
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
    );
}

// Card contenedor com bordas e cantos arredondados para agrupar múltiplas linhas de configuração.
export function SettingsCard({ children, style }) {
    return <View style={[styles.card, style]}>{children}</View>;
}

// Estilos visuais do cartão e das linhas com divisores suaves.
const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DCE5F0',
        borderRadius: 12,
        borderWidth: 1,
        overflow: 'hidden',
    },
    row: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: 59,
        paddingHorizontal: 17,
    },
    divider: {
        borderBottomColor: '#E5EAF1',
        borderBottomWidth: 1,
    },
    pressed: {
        backgroundColor: '#F5F9FF',
    },
    label: {
        color: '#35445C',
        flex: 1,
        fontSize: 15.5,
        marginLeft: 20,
    },
});
