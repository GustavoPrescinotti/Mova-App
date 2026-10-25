// Importa os módulos ou valores indicados: import { Text, TextInput } from '../AccessibleText';
import { Text, TextInput } from '../AccessibleText';
// Importa o conjunto de ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa componentes nativos para estruturar o campo de digitação de senha.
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

// Campo especializado para senhas, contendo ícone de cadeado e alternador de visibilidade (olho).
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function PasswordInput({ label, onToggleVisibility, secureTextEntry, ...inputPro
export default function PasswordInput({ label, onToggleVisibility, secureTextEntry, ...inputProps }) {
    // Devolve o resultado desta função: return (
    return (
        // Grupo que alinha o rótulo superior e a caixa de digitação.
        <View style={styles.fieldGroup}>
            {/* Rótulo superior do campo de senha (ex: "Senha atual", "Nova senha"). */}
            <Text style={styles.label}>{label}</Text>

            {/* Caixa visual estilizada com borda contendo o ícone, o texto e o botão de visualização. */}
            <View style={styles.inputBox}>
                {/* Ícone fixo de cadeado à esquerda. */}
                <Feather color="#64748B" name="lock" size={19} strokeWidth={1.7} />

                {/* Caixa nativa de entrada de texto com autocapitalização e autocorretor desativados. */}
                <TextInput
                    accessibilityLabel={label}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholderTextColor="#9AA8BC"
                    secureTextEntry={secureTextEntry}
                    style={styles.input}
                    {...inputProps}
                />

                {/* Botão de toque à direita para alternar entre ver e ocultar a senha. */}
                <Pressable
                    accessibilityLabel="Mostrar ou ocultar senha"
                    hitSlop={8}
                    onPress={onToggleVisibility}
                >
                    <Feather
                        color="#718096"
                        name={secureTextEntry ? 'eye-off' : 'eye'}
                        size={22}
                        strokeWidth={1.6}
                    />
                </Pressable>
            </View>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos específicos para inputs de senha seguros com borda definida.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: fieldGroup: {
    fieldGroup: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: inputBox: {
    inputBox: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CDD8E6',
        borderColor: '#CDD8E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 9,
        borderRadius: 9,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.2,
        borderWidth: 1.2,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: input: {
    input: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1F2937',
        color: '#1F2937',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 10,
        marginLeft: 10,
        // Continua a instrução iniciada nas linhas anteriores: padding: 0,
        padding: 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
