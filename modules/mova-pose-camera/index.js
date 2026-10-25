// Importa os módulos ou valores indicados: import { requireNativeModule, requireNativeViewManager } from 'expo-modules-core';
import { requireNativeModule, requireNativeViewManager } from 'expo-modules-core';
// Importa os módulos ou valores indicados: import React, { useEffect } from 'react';
import React, { useEffect } from 'react';
// Importa os módulos ou valores indicados: import { Platform, StyleSheet, Text, View } from 'react-native';
import { Platform, StyleSheet, Text, View } from 'react-native';

// Declara ou atualiza os dados usados por este trecho: let NativeView;
let NativeView;

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function deleteRecording(uri) {
export async function deleteRecording(uri) {
    // Controla este caminho condicional: if (Platform.OS !== 'android' || !uri) return false;
    if (Platform.OS !== 'android' || !uri) return false;
    // Devolve o resultado desta função: return requireNativeModule('MovaPoseCamera').deleteRecording(uri);
    return requireNativeModule('MovaPoseCamera').deleteRecording(uri);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function MovaPoseCamera(props) {
export default function MovaPoseCamera(props) {
    // Declara ou atualiza os dados usados por este trecho: const { onStatus } = props;
    const { onStatus } = props;
    // Declara ou atualiza os dados usados por este trecho: let unavailable = false;
    let unavailable = false;
    // Controla este caminho condicional: if (Platform.OS === 'android') {
    if (Platform.OS === 'android') {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Atribui o valor calculado a partir desta expressão: NativeView ||= requireNativeViewManager('MovaPoseCamera');
            NativeView ||= requireNativeViewManager('MovaPoseCamera');
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Atribui o valor calculado a partir desta expressão: unavailable = true;
            unavailable = true;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (unavailable) {
        if (unavailable) {
            // Continua a instrução iniciada nas linhas anteriores: onStatus?.({
            onStatus?.({
                // Continua a instrução iniciada nas linhas anteriores: nativeEvent: {
                nativeEvent: {
                    // Continua a instrução iniciada nas linhas anteriores: state: 'unavailable',
                    state: 'unavailable',
                    // Continua a instrução iniciada nas linhas anteriores: pointCount: 0,
                    pointCount: 0,
                    // Continua a instrução iniciada nas linhas anteriores: message: 'Esta instalação não contém a câmera de visão computacional. Instale o novo APK do Mova.',
                    message: 'Esta instalação não contém a câmera de visão computacional. Instale o novo APK do Mova.',
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [onStatus, unavailable]);
    }, [onStatus, unavailable]);

    // Controla este caminho condicional: if (Platform.OS !== 'android') return null;
    if (Platform.OS !== 'android') return null;
    // Controla este caminho condicional: if (unavailable) {
    if (unavailable) {
        // Devolve o resultado desta função: return (
        return (
            <View style={[styles.unavailable, props.style]}>
                <Text style={styles.unavailableText}>
                    Instale o novo APK do Mova para ativar a visão computacional.
                </Text>
            </View>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return <NativeView {...props} />;
    return <NativeView {...props} />;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: unavailable: {
    unavailable: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#07111F',
        backgroundColor: '#07111F',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: padding: 28,
        padding: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: unavailableText: {
    unavailableText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
