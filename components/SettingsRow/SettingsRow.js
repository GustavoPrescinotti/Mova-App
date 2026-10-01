import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function SettingsRow({ icon, label, onPress, showDivider = false }) {
    return (
        <Pressable
            accessibilityLabel={label}
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [styles.row, showDivider && styles.divider, pressed && styles.pressed]}
        >
            <Feather color="#35445C" name={icon} size={24} strokeWidth={1.7} />
            <Text style={styles.label}>{label}</Text>
            <Feather color="#64748B" name="chevron-right" size={23} strokeWidth={1.8} />
        </Pressable>
    );
}

export function SettingsCard({ children, style }) {
    return <View style={[styles.card, style]}>{children}</View>;
}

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
