import { requireNativeModule, requireNativeViewManager } from 'expo-modules-core';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

let NativeView;

export async function deleteRecording(uri) {
    if (Platform.OS !== 'android' || !uri) return false;
    return requireNativeModule('MovaPoseCamera').deleteRecording(uri);
}

export default function MovaPoseCamera(props) {
    const { onStatus } = props;
    let unavailable = false;
    if (Platform.OS === 'android') {
        try {
            NativeView ||= requireNativeViewManager('MovaPoseCamera');
        } catch {
            unavailable = true;
        }
    }

    useEffect(() => {
        if (unavailable) {
            onStatus?.({
                nativeEvent: {
                    state: 'unavailable',
                    pointCount: 0,
                    message: 'Esta instalação não contém a câmera de visão computacional. Instale o novo APK do Mova.',
                },
            });
        }
    }, [onStatus, unavailable]);

    if (Platform.OS !== 'android') return null;
    if (unavailable) {
        return (
            <View style={[styles.unavailable, props.style]}>
                <Text style={styles.unavailableText}>
                    Instale o novo APK do Mova para ativar a visão computacional.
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
