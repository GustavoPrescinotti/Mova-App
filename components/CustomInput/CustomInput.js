import { Text, TextInput } from '../AccessibleText';
// Importa o conjunto de ícones vetoriais Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook de estado para alternância de visibilidade de senha.
import React, { useState } from 'react';
// Importa os blocos primitivos do React Native para montagem de formulários.
import {
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

// Componente reutilizável de campo de entrada de texto com rótulo, ícone lateral e alternador de senha.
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
    // Controla se a senha digitada está visível ou ofuscada com bolinhas.
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        // Container principal do campo.
        <View style={styles.container}>
            {/* Renderiza o rótulo descritivo superior se informado. */}
            {label && <Text style={styles.label}>{label}</Text>}

            {/* Caixa visual da entrada contendo o ícone e o campo de digitação. */}
            <View style={styles.inputContainer}>
                {/* Ícone contextual exibido à esquerda (ex: 'mail', 'lock', 'user'). */}
                {iconName && <Feather name={iconName} size={18} color="#94A3B8" style={styles.icon} />}

                {/* Componente de input (suporta TextInput nativo ou MaskInput para CPF/Telefone). */}
                <InputComponent
                    {...inputProps}
                    autoCapitalize={autoCapitalize}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#94A3B8"
                    // Oculta os caracteres se for campo de senha e a visibilidade estiver desligada.
                    secureTextEntry={isPassword && !isPasswordVisible}
                    style={styles.input}
                    value={value}
                />

                {/* Botão de olho para revelar ou ocultar a senha quando isPassword for verdadeiro. */}
                {isPassword && (
                    <TouchableOpacity
                        accessibilityLabel={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}
                        onPress={() => setIsPasswordVisible((currentValue) => !currentValue)}
                    >
                        <Feather name={isPasswordVisible ? 'eye' : 'eye-off'} size={18} color="#94A3B8" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

// Estilos de design system para caixas de texto com bordas suaves e foco limpo.
const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        width: '100%',
    },
    label: {
        color: '#0D172A',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 6,
    },
    inputContainer: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        height: 50,
        paddingHorizontal: 14,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        color: '#0D172A',
        flex: 1,
        fontSize: 14,
    },
});
