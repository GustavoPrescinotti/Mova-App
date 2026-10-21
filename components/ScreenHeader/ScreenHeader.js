import { Text } from '../AccessibleText';
// Importa o conjunto de ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React.
import React from 'react';
// Importa elementos do React Native para botão de toque, estilos e texto.
import {
    Pressable,
    StyleSheet,
    View,
} from 'react-native';

// Cabeçalho de navegação padrão utilizado em telas internas com botão de voltar e título centralizado.
export default function ScreenHeader({ navigation, title }) {
    return (
        // Barra horizontal alinhada com distribuição justificada entre as extremidades.
        <View style={styles.header}>
            {/* Botão de voltar que chama a ação nativa goBack() do React Navigation. */}
            <Pressable
                accessibilityLabel="Voltar"
                accessibilityRole="button"
                hitSlop={10}
                onPress={() => navigation?.goBack()}
                style={styles.backButton}
            >
                {/* Ícone de seta apontando para a esquerda em azul Mova. */}
                <Feather color="#146BE8" name="arrow-left" size={26} strokeWidth={2} />
            </Pressable>

            {/* Título da tela centralizado em destaque. */}
            <Text numberOfLines={1} style={styles.title}>{title}</Text>

            {/* Espaçador invisível à direita com a mesma largura do botão de voltar para balancear o título. */}
            <View style={styles.spacer} />
        </View>
    );
}

// Estilos de alinhamento e dimensões do cabeçalho de tela.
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
        flex: 1,
        fontSize: 20,
        fontWeight: '800',
        paddingHorizontal: 8,
        textAlign: 'center',
    },
    spacer: {
        width: 44,
    },
});
