// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa os módulos ou valores indicados: import { Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import { FONT_SIZES, useAccessibility } from '../context/AccessibilityContext';
import { FONT_SIZES, useAccessibility } from '../context/AccessibilityContext';

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Acessibilidade({ navigation }) {
export default function Acessibilidade({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const { fontScale, setFontScale } = useAccessibility();
    const { fontScale, setFontScale } = useAccessibility();

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />
            <View style={styles.header}>
                <Pressable accessibilityLabel="Voltar" accessibilityRole="button" onPress={() => navigation.goBack()} style={styles.back}>
                    <Feather name="arrow-left" size={24} color="#0058BC" />
                </Pressable>
                <Text style={styles.title}>Acessibilidade</Text>
            </View>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.heading}>Tamanho da letra</Text>
                <Text style={styles.description}>Escolha o tamanho que fica mais confortável para ler. A mudança aparece na hora e fica salva neste aparelho.</Text>
                <View style={styles.options} accessibilityRole="radiogroup">
                    {FONT_SIZES.map(({ label, scale }) => {
                        // Declara ou atualiza os dados usados por este trecho: const selected = scale === fontScale;
                        const selected = scale === fontScale;
                        // Devolve o resultado desta função: return (
                        return (
                            // Insere este elemento na interface: <Pressable
                            <Pressable
                                key={label}
                                accessibilityRole="radio"
                                accessibilityLabel={label}
                                accessibilityState={{ selected, checked: selected }}
                                onPress={() => setFontScale(scale)}
                                style={({ pressed }) => [styles.option, selected && styles.selected, pressed && styles.pressed]}
                            >
                                <Text style={styles.optionLabel}>{label}</Text>
                                <Feather name={selected ? 'check-circle' : 'circle'} size={24} color={selected ? '#075FC5' : '#64748B'} />
                            </Pressable>
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    })}
                </View>
                <View style={styles.preview}>
                    <Text style={styles.previewHeading}>Prévia da leitura</Text>
                    <Text style={styles.previewText}>Veja como ficará o texto das orientações e dos exercícios.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: { flex: 1, backgroundColor: '#F6F9FD' },
    container: { flex: 1, backgroundColor: '#F6F9FD' },
    // Continua a instrução iniciada nas linhas anteriores: header: { minHeight: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
    header: { minHeight: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
    // Continua a instrução iniciada nas linhas anteriores: back: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
    back: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: title: { color: '#0B1B3B', fontSize: 20, fontWeight: '800', marginLeft: 8 },
    title: { color: '#0B1B3B', fontSize: 20, fontWeight: '800', marginLeft: 8 },
    // Continua a instrução iniciada nas linhas anteriores: content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 48 },
    content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 48 },
    // Continua a instrução iniciada nas linhas anteriores: heading: { color: '#0B1B3B', fontSize: 21, fontWeight: '800' },
    heading: { color: '#0B1B3B', fontSize: 21, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: description: { color: '#35445C', fontSize: 16, lineHeight: 24, marginTop: 12, marginBottom: 22 },
    description: { color: '#35445C', fontSize: 16, lineHeight: 24, marginTop: 12, marginBottom: 22 },
    // Continua a instrução iniciada nas linhas anteriores: options: { gap: 12 },
    options: { gap: 12 },
    // Continua a instrução iniciada nas linhas anteriores: option: { backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderWidth: 2, borderRadius: 14, minHeight: 68,
    option: { backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderWidth: 2, borderRadius: 14, minHeight: 68, paddingHorizontal: 20, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: selected: { borderColor: '#075FC5', backgroundColor: '#EDF5FF' },
    selected: { borderColor: '#075FC5', backgroundColor: '#EDF5FF' },
    // Continua a instrução iniciada nas linhas anteriores: pressed: { opacity: 0.75 },
    pressed: { opacity: 0.75 },
    // Continua a instrução iniciada nas linhas anteriores: optionLabel: { color: '#10264A', fontSize: 17, fontWeight: '700', flexShrink: 1 },
    optionLabel: { color: '#10264A', fontSize: 17, fontWeight: '700', flexShrink: 1 },
    // Continua a instrução iniciada nas linhas anteriores: preview: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, marginTop: 28, borderWidth: 1, borderCol
    preview: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, marginTop: 28, borderWidth: 1, borderColor: '#DCE5F0' },
    // Continua a instrução iniciada nas linhas anteriores: previewHeading: { color: '#10264A', fontSize: 18, fontWeight: '700' },
    previewHeading: { color: '#10264A', fontSize: 18, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: previewText: { color: '#35445C', fontSize: 16, lineHeight: 24, marginTop: 10 },
    previewText: { color: '#35445C', fontSize: 16, lineHeight: 24, marginTop: 10 },
// Fecha a estrutura aberta nas linhas anteriores.
});
