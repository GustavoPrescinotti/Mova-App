import React, { forwardRef } from 'react';
import { StyleSheet, Text as NativeText, TextInput as NativeTextInput } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';

function useScaledStyle(style) {
    const { fontScale } = useAccessibility();
    if (fontScale === 1) return style;

    const flattened = StyleSheet.flatten(style) || {};
    const baseFontSize = typeof flattened.fontSize === 'number' ? flattened.fontSize : 14;
    // Títulos e números grandes crescem menos para caber nos cartões e botões.
    const scaledFontSize = Math.min(baseFontSize * fontScale, baseFontSize + 4);
    const ratio = scaledFontSize / baseFontSize;
    return [style, {
        fontSize: scaledFontSize,
        ...(typeof flattened.lineHeight === 'number'
            ? { lineHeight: Math.max(scaledFontSize, flattened.lineHeight * ratio) }
            : {}),
    }];
}

export const Text = forwardRef(function Text({ style, ...props }, ref) {
    return <NativeText ref={ref} style={useScaledStyle(style)} {...props} />;
});

export const TextInput = forwardRef(function TextInput({ style, ...props }, ref) {
    return <NativeTextInput ref={ref} style={useScaledStyle(style)} {...props} />;
});
