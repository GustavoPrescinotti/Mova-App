import React, { forwardRef } from 'react';
import { StyleSheet, Text as NativeText, TextInput as NativeTextInput } from 'react-native';
import { useAccessibility } from '../context/AccessibilityContext';

function useScaledStyle(style) {
    const { fontScale } = useAccessibility();
    if (fontScale === 1) return style;

    const flattened = StyleSheet.flatten(style) || {};
    return [style, {
        fontSize: (flattened.fontSize || 14) * fontScale,
        ...(typeof flattened.lineHeight === 'number'
            ? { lineHeight: flattened.lineHeight * fontScale }
            : {}),
    }];
}

export const Text = forwardRef(function Text({ style, ...props }, ref) {
    return <NativeText ref={ref} style={useScaledStyle(style)} {...props} />;
});

export const TextInput = forwardRef(function TextInput({ style, ...props }, ref) {
    return <NativeTextInput ref={ref} style={useScaledStyle(style)} {...props} />;
});
