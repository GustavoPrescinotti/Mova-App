import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CustomInput({
    label,
    iconName,
    placeholder,
    value,
    onChangeText,
    isPassword = false,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
    maxLength,
    InputComponent = TextInput,
    ...inputProps
}) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={styles.inputContainer}>
                {iconName && <Feather name={iconName} size={18} color="#94A3B8" style={styles.icon} />}
                <InputComponent
                    {...inputProps}
                    autoCapitalize={autoCapitalize}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={isPassword && !isPasswordVisible}
                    style={styles.input}
                    value={value}
                />
                {isPassword && (
                    <TouchableOpacity accessibilityLabel={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'} onPress={() => setIsPasswordVisible((currentValue) => !currentValue)}>
                        <Feather name={isPasswordVisible ? 'eye' : 'eye-off'} size={18} color="#94A3B8" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 16, width: '100%' },
    label: { color: '#0D172A', fontSize: 13, fontWeight: '700', marginBottom: 6 },
    inputContainer: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 12, borderWidth: 1, flexDirection: 'row', height: 50, paddingHorizontal: 14 },
    icon: { marginRight: 10 },
    input: { color: '#0D172A', flex: 1, fontSize: 14 },
});
