import { requireNativeViewManager } from 'expo-modules-core';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

let NativeView;

export default function MovaPoseCamera(props) {
    if (Platform.OS !== 'android') return null;

    try {
        NativeView ||= requireNativeViewManager('MovaPoseCamera');
    } catch {
        return (
            <View style={styles.unavailable}>
                <Text style={styles.unavailableText}>
                    Recompile o aplicativo Android para ativar a visão computacional.
                </Text>
            </View>
        );
    }

    return <NativeView {...props} />;
}

const styles = StyleSheet.create({
    unavailable: {
        alignItems: 'center',
        backgroundColor: '#07111F',
        flex: 1,
        justifyContent: 'center',
        padding: 28,
    },
    unavailableText: {
        color: '#FFFFFF',
        fontSize: 16,
        textAlign: 'center',
    },
});
