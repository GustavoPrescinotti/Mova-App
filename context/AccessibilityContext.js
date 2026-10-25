// Importa os módulos ou valores indicados: import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Importa os módulos ou valores indicados: import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

// Declara ou atualiza os dados usados por este trecho: const STORAGE_KEY = '@mova/font-scale';
const STORAGE_KEY = '@mova/font-scale';
// Exporta a declaração ou valor indicado para uso em outros módulos: export const FONT_SIZES = [
export const FONT_SIZES = [
    // Abre ou continua uma estrutura de dados ou chamada: { label: 'Padrão', scale: 1 },
    { label: 'Padrão', scale: 1 },
    // Abre ou continua uma estrutura de dados ou chamada: { label: 'Grande', scale: 1.15 },
    { label: 'Grande', scale: 1.15 },
    // Abre ou continua uma estrutura de dados ou chamada: { label: 'Muito grande', scale: 1.3 },
    { label: 'Muito grande', scale: 1.3 },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Declara ou atualiza os dados usados por este trecho: const AccessibilityContext = createContext({ fontScale: 1, setFontScale: () => {} });
const AccessibilityContext = createContext({ fontScale: 1, setFontScale: () => {} });

// Exporta a declaração ou valor indicado para uso em outros módulos: export function AccessibilityProvider({ children }) {
export function AccessibilityProvider({ children }) {
    // Declara ou atualiza os dados usados por este trecho: const [fontScale, updateFontScale] = useState(1);
    const [fontScale, updateFontScale] = useState(1);
    // Declara ou atualiza os dados usados por este trecho: const changedByUser = useRef(false);
    const changedByUser = useRef(false);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let active = true;
        let active = true;
        // Continua a instrução iniciada nas linhas anteriores: AsyncStorage.getItem(STORAGE_KEY)
        AsyncStorage.getItem(STORAGE_KEY)
            // Continua a instrução iniciada nas linhas anteriores: .then((saved) => {
            .then((saved) => {
                // Converte as opções salvas antes do ajuste para tamanhos mais seguros.
                // Declara ou atualiza os dados usados por este trecho: const migrated = { '1.2': 1.15, '1.4': 1.3 }[saved];
                const migrated = { '1.2': 1.15, '1.4': 1.3 }[saved];
                // Declara ou atualiza os dados usados por este trecho: const selected = FONT_SIZES.find(({ scale }) => scale === migrated || String(scale) === saved);
                const selected = FONT_SIZES.find(({ scale }) => scale === migrated || String(scale) === saved);
                // Controla este caminho condicional: if (active && !changedByUser.current && selected) updateFontScale(selected.scale);
                if (active && !changedByUser.current && selected) updateFontScale(selected.scale);
            // Fecha a estrutura aberta nas linhas anteriores.
            })
            // Continua a instrução iniciada nas linhas anteriores: .catch(() => {});
            .catch(() => {});
        // Devolve o resultado desta função: return () => { active = false; };
        return () => { active = false; };
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const setFontScale = async (scale) => {
    const setFontScale = async (scale) => {
        // Controla este caminho condicional: if (!FONT_SIZES.some((option) => option.scale === scale)) return;
        if (!FONT_SIZES.some((option) => option.scale === scale)) return;
        // Atribui o valor calculado a partir desta expressão: changedByUser.current = true;
        changedByUser.current = true;
        // Continua a instrução iniciada nas linhas anteriores: updateFontScale(scale);
        updateFontScale(scale);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Aguarda a conclusão da operação assíncrona: await AsyncStorage.setItem(STORAGE_KEY, String(scale));
            await AsyncStorage.setItem(STORAGE_KEY, String(scale));
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: console.warn('Não foi possível salvar o tamanho da letra:', error);
            console.warn('Não foi possível salvar o tamanho da letra:', error);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <AccessibilityContext.Provider value={{ fontScale, setFontScale }}>
            {children}
        </AccessibilityContext.Provider>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function useAccessibility() {
export function useAccessibility() {
    // Devolve o resultado desta função: return useContext(AccessibilityContext);
    return useContext(AccessibilityContext);
// Fecha a estrutura aberta nas linhas anteriores.
}
