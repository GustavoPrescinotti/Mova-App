import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HeaderText({ title, subtitle, align = 'left' }) {
    const isCentered = align === 'center';

    return (
        <View style={[styles.container, isCentered && styles.centered]}>
            <Text style={[styles.title, { textAlign: align }]}>{title}</Text>
            {subtitle && <Text style={[styles.subtitle, { textAlign: align }]}>{subtitle}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { alignItems: 'flex-start', marginBottom: 24, width: '100%' },
    centered: { alignItems: 'center' },
    title: { color: '#0D172A', fontSize: 24, fontWeight: '800', marginBottom: 8 },
    subtitle: { color: '#64748B', fontSize: 14, lineHeight: 20 },
});
