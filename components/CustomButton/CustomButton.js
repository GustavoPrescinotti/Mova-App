// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa a biblioteca React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa os componentes nativos de indicador de atividade (spinner), estilização, texto e botão tocável.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';

// Botão primário padronizado do Mova com suporte a estado desabilitado e animação de carregamento.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function CustomButton({ title, onPress, style, disabled = false, loading = false
export default function CustomButton({ title, onPress, style, disabled = false, loading = false }) {
    // Bloqueia cliques se o botão estiver explicitamente desabilitado ou se estiver executando uma requisição.
    // Declara ou atualiza os dados usados por este trecho: const isDisabled = disabled || loading;
    const isDisabled = disabled || loading;

    // Devolve o resultado desta função: return (
    return (
        // Componente de toque com feedback visual de opacidade.
        // Insere este elemento na interface: <TouchableOpacity
        <TouchableOpacity
            accessibilityRole="button"
            activeOpacity={0.8}
            disabled={isDisabled}
            onPress={onPress}
            style={[styles.button, isDisabled && styles.disabled, style]}
        >
            {/* Exibe o indicador giratório durante o loading ou o título do botão quando ocioso. */}
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.text}>{title}</Text>}
        </TouchableOpacity>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do botão principal (fundo azul Mova, cantos arredondados e texto branco centralizado).
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: button: {
    button: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1363DF',
        backgroundColor: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: text: {
    text: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: disabled: {
    disabled: {
        // Continua a instrução iniciada nas linhas anteriores: opacity: 0.7,
        opacity: 0.7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
