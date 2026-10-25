// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa o React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa componentes visuais do React Native.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';

// Indicador visual de regra de segurança de senha (ex: "Mínimo 8 caracteres", "Uma letra maiúscula").
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function PasswordRequirement({ label, isValid }) {
export default function PasswordRequirement({ label, isValid }) {
    // Devolve o resultado desta função: return (
    return (
        // Linha com alinhamento horizontal contendo o círculo indicador e o texto da regra.
        <View style={styles.row}>
            {/* Círculo que se preenche com a cor azul quando a regra é atendida (isValid = true). */}
            <View style={[styles.circle, isValid && styles.circleActive]} />
            {/* Texto explicativo da regra de validação. */}
            <Text style={styles.text}>{label}</Text>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do checklist de validação de requisitos de senha.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: row: {
    row: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: circle: {
    circle: {
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.5,
        borderWidth: 1.5,
        // Continua a instrução iniciada nas linhas anteriores: height: 16,
        height: 16,
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 10,
        marginRight: 10,
        // Continua a instrução iniciada nas linhas anteriores: width: 16,
        width: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: circleActive: {
    circleActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1363DF',
        backgroundColor: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#1363DF',
        borderColor: '#1363DF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: text: {
    text: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
