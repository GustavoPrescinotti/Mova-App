import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function CustomInput({
                                        label,
                                        iconName,
                                        placeholder,
                                        value,
                                        onChangeText,
                                        isPassword = false,
                                        keyboardType = 'default',
                                        autoCapitalize = 'sentences',
                                    }) {
    const [mostrarSenha, setMostrarSenha] = useState(false);

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={styles.inputContainer}>
                {iconName && (
                    <Feather name={iconName} size={18} color="#94A3B8" style={styles.icon} />
                )}
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#94A3B8"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={isPassword && !mostrarSenha}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                />
                {isPassword && (
                    <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
                        <Feather
                            name={mostrarSenha ? 'eye' : 'eye-off'}
                            size={18}
                            color="#94A3B8"
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 16,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#0D172A',
        marginBottom: 6,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        height: 50,
        paddingHorizontal: 14,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#0D172A',
    },
});