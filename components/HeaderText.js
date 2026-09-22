import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HeaderText({ title, subtitle, align = 'left' }) {
    return (
        <View style={[styles.container, { alignItems: align === 'center' ? 'center' : 'flex-start' }]}>
            <Text style={[styles.title, { textAlign: align }]}>{title}</Text>
            {subtitle && <Text style={[styles.subtitle, { textAlign: align }]}>{subtitle}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
    },
});