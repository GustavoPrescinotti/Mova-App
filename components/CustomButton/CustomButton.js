import { Text } from '../AccessibleText';
// Importa a biblioteca React.
import React from 'react';
// Importa os componentes nativos de indicador de atividade (spinner), estilização, texto e botão tocável.
import {
    ActivityIndicator,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

// Botão primário padronizado do Mova com suporte a estado desabilitado e animação de carregamento.
export default function CustomButton({ title, onPress, style, disabled = false, loading = false }) {
    // Bloqueia cliques se o botão estiver explicitamente desabilitado ou se estiver executando uma requisição.
    const isDisabled = disabled || loading;

    return (
        // Componente de toque com feedback visual de opacidade.
        <TouchableOpacity
            accessibilityRole="button"
            activeOpacity={0.8}
            disabled={isDisabled}
            onPress={onPress}
            style={[styles.button, isDisabled && styles.disabled, style]}
        >
            {/* Exibe o indicador giratório durante o loading ou o título do botão quando ocioso. */}
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.text}>{title}</Text>}
        </TouchableOpacity>
    );
}

// Estilos visuais do botão principal (fundo azul Mova, cantos arredondados e texto branco centralizado).
const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        backgroundColor: '#1363DF',
        borderRadius: 12,
        height: 50,
        justifyContent: 'center',
        width: '100%',
    },
    text: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    disabled: {
        opacity: 0.7,
    },
});
