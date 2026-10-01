import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function PasswordInput({ label, onToggleVisibility, secureTextEntry, ...inputProps }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputBox}>
                <Feather color="#64748B" name="lock" size={21} strokeWidth={1.6} />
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
                    <Feather color="#718096" name={secureTextEntry ? 'eye-off' : 'eye'} size={25} strokeWidth={1.5} />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    fieldGroup: {
        marginBottom: 20,
    },
    label: {
        color: '#0B1B3B',
        fontSize: 12,
        fontWeight: '800',
        marginBottom: 8,
    },
    inputBox: {
        alignItems: 'center',
        borderColor: '#CDD8E6',
        borderRadius: 10,
        borderWidth: 1.4,
        flexDirection: 'row',
        height: 54,
        paddingHorizontal: 13,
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
