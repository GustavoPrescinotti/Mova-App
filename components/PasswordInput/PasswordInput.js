import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function PasswordInput({ label, onToggleVisibility, secureTextEntry, ...inputProps }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputBox}>
                <Feather color="#64748B" name="lock" size={19} strokeWidth={1.7} />
                <TextInput
                    accessibilityLabel={label}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholderTextColor="#9AA8BC"
                    secureTextEntry={secureTextEntry}
                    style={styles.input}
                    {...inputProps}
                />
                <Pressable accessibilityLabel="Mostrar ou ocultar senha" hitSlop={8} onPress={onToggleVisibility}>
                    <Feather color="#718096" name={secureTextEntry ? 'eye-off' : 'eye'} size={22} strokeWidth={1.6} />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    fieldGroup: {
        marginBottom: 16,
    },
    label: {
        color: '#0B1B3B',
        fontSize: 12,
        fontWeight: '800',
        marginBottom: 6,
    },
    inputBox: {
        alignItems: 'center',
        borderColor: '#CDD8E6',
        borderRadius: 9,
        borderWidth: 1.2,
        flexDirection: 'row',
        height: 50,
        paddingHorizontal: 12,
    },
    input: {
        color: '#1F2937',
        flex: 1,
        fontSize: 13,
        height: '100%',
        marginLeft: 10,
        padding: 0,
    },
});
