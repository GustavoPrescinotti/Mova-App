// Importa os módulos ou valores indicados: import { Text, TextInput } from '../AccessibleText';
import { Text, TextInput } from '../AccessibleText';
// Importa o conjunto de ícones vetoriais Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook de estado para alternância de visibilidade de senha.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
// Importa os blocos primitivos do React Native para montagem de formulários.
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

// Componente reutilizável de campo de entrada de texto com rótulo, ícone lateral e alternador de senha.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function CustomInput({
export default function CustomInput({
    // Continua a instrução iniciada nas linhas anteriores: label,
    label,
    // Continua a instrução iniciada nas linhas anteriores: iconName,
    iconName,
    // Continua a instrução iniciada nas linhas anteriores: placeholder,
    placeholder,
    // Continua a instrução iniciada nas linhas anteriores: value,
    value,
    // Continua a instrução iniciada nas linhas anteriores: onChangeText,
    onChangeText,
    // Atribui o valor calculado a partir desta expressão: isPassword = false,
    isPassword = false,
    // Atribui o valor calculado a partir desta expressão: keyboardType = 'default',
    keyboardType = 'default',
    // Atribui o valor calculado a partir desta expressão: autoCapitalize = 'sentences',
    autoCapitalize = 'sentences',
    // Continua a instrução iniciada nas linhas anteriores: maxLength,
    maxLength,
    // Atribui o valor calculado a partir desta expressão: InputComponent = TextInput,
    InputComponent = TextInput,
    // Continua a instrução iniciada nas linhas anteriores: ...inputProps
    ...inputProps
// Continua a instrução iniciada nas linhas anteriores: }) {
}) {
    // Controla se a senha digitada está visível ou ofuscada com bolinhas.
    // Declara ou atualiza os dados usados por este trecho: const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    // Devolve o resultado desta função: return (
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
                    // Insere este elemento na interface: <TouchableOpacity
                    <TouchableOpacity
                        accessibilityLabel={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}
                        onPress={() => setIsPasswordVisible((currentValue) => !currentValue)}
                    >
                        <Feather name={isPasswordVisible ? 'eye' : 'eye-off'} size={18} color="#94A3B8" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos de design system para caixas de texto com bordas suaves e foco limpo.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: inputContainer: {
    inputContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: icon: {
    icon: {
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 10,
        marginRight: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: input: {
    input: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
