import { Text } from '../AccessibleText';
// Importa a biblioteca base React.
import React from 'react';
// Importa os elementos de estilização, texto e contêiner do React Native.
import {
    StyleSheet,
    View,
} from 'react-native';

// Componente para padronizar cabeçalhos de tela com título em destaque e subtítulo explicativo.
export default function HeaderText({ title, subtitle, align = 'left' }) {
    // Identifica se o alinhamento solicitado é centralizado.
    const isCentered = align === 'center';

    return (
        // Contêiner com suporte a alinhamento à esquerda ou centralizado.
        <View style={[styles.container, isCentered && styles.centered]}>
            {/* Título principal da tela em tipografia forte. */}
            <Text style={[styles.title, { textAlign: align }]}>{title}</Text>
            {/* Subtítulo complementar opcional em tom suave. */}
            {subtitle && <Text style={[styles.subtitle, { textAlign: align }]}>{subtitle}</Text>}
        </View>
    );
}

// Estilos de tipografia e espaçamentos do cabeçalho de introdução.
const styles = StyleSheet.create({
    container: {
        alignItems: 'flex-start',
        marginBottom: 24,
        width: '100%',
    },
    centered: {
        alignItems: 'center',
    },
    title: {
        color: '#0D172A',
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 8,
    },
    subtitle: {
        color: '#64748B',
        fontSize: 14,
        lineHeight: 20,
    },
});
