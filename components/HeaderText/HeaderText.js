// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa a biblioteca base React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa os elementos de estilização, texto e contêiner do React Native.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';

// Componente para padronizar cabeçalhos de tela com título em destaque e subtítulo explicativo.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function HeaderText({ title, subtitle, align = 'left' }) {
export default function HeaderText({ title, subtitle, align = 'left' }) {
    // Identifica se o alinhamento solicitado é centralizado.
    // Declara ou atualiza os dados usados por este trecho: const isCentered = align === 'center';
    const isCentered = align === 'center';

    // Devolve o resultado desta função: return (
    return (
        // Contêiner com suporte a alinhamento à esquerda ou centralizado.
        <View style={[styles.container, isCentered && styles.centered]}>
            {/* Título principal da tela em tipografia forte. */}
            <Text style={[styles.title, { textAlign: align }]}>{title}</Text>
            {/* Subtítulo complementar opcional em tom suave. */}
            {subtitle && <Text style={[styles.subtitle, { textAlign: align }]}>{subtitle}</Text>}
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos de tipografia e espaçamentos do cabeçalho de introdução.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-start',
        alignItems: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 24,
        marginBottom: 24,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: centered: {
    centered: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0D172A',
        color: '#0D172A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 24,
        fontSize: 24,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: {
    subtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
        lineHeight: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
