// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa o conjunto de ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa elementos do React Native para botão de toque, estilos e texto.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';

// Cabeçalho de navegação padrão utilizado em telas internas com botão de voltar e título centralizado.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function ScreenHeader({ navigation, title }) {
export default function ScreenHeader({ navigation, title }) {
    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos de alinhamento e dimensões do cabeçalho de tela.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 58,
        height: 58,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: backButton: {
    backButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 8,
        paddingHorizontal: 8,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: spacer: {
    spacer: {
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
