import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/AccessibleText';
import { FONT_SIZES, useAccessibility } from '../context/AccessibilityContext';

export default function Acessibilidade({ navigation }) {
    const { fontScale, setFontScale } = useAccessibility();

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
                        const selected = scale === fontScale;
                        return (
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
                        );
                    })}
                </View>
                <View style={styles.preview}>
                    <Text style={styles.previewHeading}>Prévia da leitura</Text>
                    <Text style={styles.previewText}>Veja como ficará o texto das orientações e dos exercícios.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F6F9FD' },
    header: { minHeight: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
    back: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
    title: { color: '#0B1B3B', fontSize: 20, fontWeight: '800', marginLeft: 8 },
    content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 48 },
    heading: { color: '#0B1B3B', fontSize: 21, fontWeight: '800' },
    description: { color: '#35445C', fontSize: 16, lineHeight: 24, marginTop: 12, marginBottom: 22 },
    options: { gap: 12 },
    option: { backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderWidth: 2, borderRadius: 14, minHeight: 68, paddingHorizontal: 20, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    selected: { borderColor: '#075FC5', backgroundColor: '#EDF5FF' },
    pressed: { opacity: 0.75 },
    optionLabel: { color: '#10264A', fontSize: 17, fontWeight: '700', flexShrink: 1 },
    preview: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, marginTop: 28, borderWidth: 1, borderColor: '#DCE5F0' },
    previewHeading: { color: '#10264A', fontSize: 18, fontWeight: '700' },
    previewText: { color: '#35445C', fontSize: 16, lineHeight: 24, marginTop: 10 },
});
