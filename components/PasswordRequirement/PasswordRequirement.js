import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function PasswordRequirement({ label, isValid }) {
    return (
        <View style={styles.row}>
            <View style={[styles.circle, isValid && styles.circleActive]} />
            <Text style={styles.text}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { alignItems: 'center', flexDirection: 'row', marginBottom: 10 },
    circle: { borderColor: '#CBD5E1', borderRadius: 8, borderWidth: 1.5, height: 16, marginRight: 10, width: 16 },
    circleActive: { backgroundColor: '#1363DF', borderColor: '#1363DF' },
    text: { color: '#64748B', fontSize: 13 },
});
