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
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    circle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: '#CBD5E1',
        marginRight: 10,
    },
    circleActive: {
        backgroundColor: '#1363DF',
        borderColor: '#1363DF',
    },
    text: {
        fontSize: 13,
        color: '#64748B',
    },
});