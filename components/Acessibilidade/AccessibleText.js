// Importa os módulos ou valores indicados: import React, { forwardRef } from 'react';
import React, { forwardRef } from 'react';
// Importa os módulos ou valores indicados: import { StyleSheet, Text as NativeText, TextInput as NativeTextInput } from 'react-native';
import { StyleSheet, Text as NativeText, TextInput as NativeTextInput } from 'react-native';
// Importa os módulos ou valores indicados: import { useAccessibility } from '../../context/AccessibilityContext';
import { useAccessibility } from '../../context/AccessibilityContext';

// Define uma função para agrupar este comportamento: function useScaledStyle(style) {
function useScaledStyle(style) {
    // Declara ou atualiza os dados usados por este trecho: const { fontScale } = useAccessibility();
    const { fontScale } = useAccessibility();
    // Controla este caminho condicional: if (fontScale === 1) return style;
    if (fontScale === 1) return style;

    // Declara ou atualiza os dados usados por este trecho: const flattened = StyleSheet.flatten(style) || {};
    const flattened = StyleSheet.flatten(style) || {};
    // Declara ou atualiza os dados usados por este trecho: const baseFontSize = typeof flattened.fontSize === 'number' ? flattened.fontSize : 14;
    const baseFontSize = typeof flattened.fontSize === 'number' ? flattened.fontSize : 14;
    // Títulos e números grandes crescem menos para caber nos cartões e botões.
    // Declara ou atualiza os dados usados por este trecho: const scaledFontSize = Math.min(baseFontSize * fontScale, baseFontSize + 4);
    const scaledFontSize = Math.min(baseFontSize * fontScale, baseFontSize + 4);
    // Declara ou atualiza os dados usados por este trecho: const ratio = scaledFontSize / baseFontSize;
    const ratio = scaledFontSize / baseFontSize;
    // Devolve o resultado desta função: return [style, {
    return [style, {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: scaledFontSize,
        fontSize: scaledFontSize,
        // Continua a instrução iniciada nas linhas anteriores: ...(typeof flattened.lineHeight === 'number'
        ...(typeof flattened.lineHeight === 'number'
            // Continua a instrução iniciada nas linhas anteriores: ? { lineHeight: Math.max(scaledFontSize, flattened.lineHeight * ratio) }
            ? { lineHeight: Math.max(scaledFontSize, flattened.lineHeight * ratio) }
            // Continua a instrução iniciada nas linhas anteriores: : {}),
            : {}),
    // Fecha a estrutura aberta nas linhas anteriores.
    }];
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export const Text = forwardRef(function Text({ style, ...props }, ref) {
export const Text = forwardRef(function Text({ style, ...props }, ref) {
    // Devolve o resultado desta função: return <NativeText ref={ref} style={useScaledStyle(style)} {...props} />;
    return <NativeText ref={ref} style={useScaledStyle(style)} {...props} />;
// Fecha a estrutura aberta nas linhas anteriores.
});

// Exporta a declaração ou valor indicado para uso em outros módulos: export const TextInput = forwardRef(function TextInput({ style, ...props }, ref) {
export const TextInput = forwardRef(function TextInput({ style, ...props }, ref) {
    // Devolve o resultado desta função: return <NativeTextInput ref={ref} style={useScaledStyle(style)} {...props} />;
    return <NativeTextInput ref={ref} style={useScaledStyle(style)} {...props} />;
// Fecha a estrutura aberta nas linhas anteriores.
});
