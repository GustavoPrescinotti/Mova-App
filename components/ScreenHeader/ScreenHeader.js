import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ScreenHeader({ navigation, title }) {
    return (
        <View style={styles.header}>
            <Pressable
                accessibilityLabel="Voltar"
                accessibilityRole="button"
                hitSlop={10}
                onPress={() => navigation?.goBack()}
                style={styles.backButton}
            >
                <Feather color="#146BE8" name="arrow-left" size={26} strokeWidth={2} />
            </Pressable>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.spacer} />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 58,
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    backButton: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    title: {
        color: '#0B1B3B',
        fontSize: 20,
        fontWeight: '800',
    },
    spacer: {
        width: 44,
    },
});
