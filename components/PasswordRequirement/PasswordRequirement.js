import { Text } from '../AccessibleText';
// Importa o React.
import React from 'react';
// Importa componentes visuais do React Native.
import {
    StyleSheet,
    View,
} from 'react-native';

// Indicador visual de regra de segurança de senha (ex: "Mínimo 8 caracteres", "Uma letra maiúscula").
export default function PasswordRequirement({ label, isValid }) {
    return (
        // Linha com alinhamento horizontal contendo o círculo indicador e o texto da regra.
        <View style={styles.row}>
            {/* Círculo que se preenche com a cor azul quando a regra é atendida (isValid = true). */}
            <View style={[styles.circle, isValid && styles.circleActive]} />
            {/* Texto explicativo da regra de validação. */}
            <Text style={styles.text}>{label}</Text>
        </View>
    );
}

// Estilos visuais do checklist de validação de requisitos de senha.
const styles = StyleSheet.create({
    row: {
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: 10,
    },
    circle: {
        borderColor: '#CBD5E1',
        borderRadius: 8,
        borderWidth: 1.5,
        height: 16,
        marginRight: 10,
        width: 16,
    },
    circleActive: {
        backgroundColor: '#1363DF',
        borderColor: '#1363DF',
    },
    text: {
        color: '#64748B',
        fontSize: 13,
    },
});
