import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function CustomButton({ title, onPress, style, disabled = false, loading = false }) {
    const isDisabled = disabled || loading;

    return (
        <TouchableOpacity
            accessibilityRole="button"
            activeOpacity={0.8}
            disabled={isDisabled}
            onPress={onPress}
            style={[styles.button, isDisabled && styles.disabled, style]}
        >
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.text}>{title}</Text>}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: { alignItems: 'center', backgroundColor: '#1363DF', borderRadius: 12, height: 50, justifyContent: 'center', width: '100%' },
    text: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
    disabled: { opacity: 0.7 },
});
