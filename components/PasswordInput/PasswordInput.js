import { Text, TextInput } from '../AccessibleText';
// Importa o conjunto de ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React.
import React from 'react';
// Importa componentes nativos para estruturar o campo de digitação de senha.
import {
    Pressable,
    StyleSheet,
    View,
} from 'react-native';

// Campo especializado para senhas, contendo ícone de cadeado e alternador de visibilidade (olho).
export default function PasswordInput({ label, onToggleVisibility, secureTextEntry, ...inputProps }) {
    return (
        // Grupo que alinha o rótulo superior e a caixa de digitação.
        <View style={styles.fieldGroup}>
            {/* Rótulo superior do campo de senha (ex: "Senha atual", "Nova senha"). */}
            <Text style={styles.label}>{label}</Text>

            {/* Caixa visual estilizada com borda contendo o ícone, o texto e o botão de visualização. */}
            <View style={styles.inputBox}>
                {/* Ícone fixo de cadeado à esquerda. */}
                <Feather color="#64748B" name="lock" size={19} strokeWidth={1.7} />

                {/* Caixa nativa de entrada de texto com autocapitalização e autocorretor desativados. */}
                <TextInput
                    accessibilityLabel={label}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholderTextColor="#9AA8BC"
                    secureTextEntry={secureTextEntry}
                    style={styles.input}
                    {...inputProps}
                />

                {/* Botão de toque à direita para alternar entre ver e ocultar a senha. */}
                <Pressable
                    accessibilityLabel="Mostrar ou ocultar senha"
                    hitSlop={8}
                    onPress={onToggleVisibility}
                >
                    <Feather
                        color="#718096"
                        name={secureTextEntry ? 'eye-off' : 'eye'}
                        size={22}
                        strokeWidth={1.6}
                    />
                </Pressable>
            </View>
        </View>
    );
}

// Estilos específicos para inputs de senha seguros com borda definida.
const styles = StyleSheet.create({
    fieldGroup: {
        marginBottom: 16,
    },
    label: {
        color: '#0B1B3B',
        fontSize: 12,
        fontWeight: '800',
        marginBottom: 6,
    },
    inputBox: {
        alignItems: 'center',
        borderColor: '#CDD8E6',
        borderRadius: 9,
        borderWidth: 1.2,
        flexDirection: 'row',
        height: 50,
        paddingHorizontal: 12,
    },
    input: {
        color: '#1F2937',
        flex: 1,
        fontSize: 13,
        height: '100%',
        marginLeft: 10,
        padding: 0,
    },
});
