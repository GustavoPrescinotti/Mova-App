import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = '@mova/font-scale';
export const FONT_SIZES = [
    { label: 'Padrão', scale: 1 },
    { label: 'Grande', scale: 1.15 },
    { label: 'Muito grande', scale: 1.3 },
];

const AccessibilityContext = createContext({ fontScale: 1, setFontScale: () => {} });

export function AccessibilityProvider({ children }) {
    const [fontScale, updateFontScale] = useState(1);
    const changedByUser = useRef(false);

    useEffect(() => {
        let active = true;
        AsyncStorage.getItem(STORAGE_KEY)
            .then((saved) => {
                // Converte as opções salvas antes do ajuste para tamanhos mais seguros.
                const migrated = { '1.2': 1.15, '1.4': 1.3 }[saved];
                const selected = FONT_SIZES.find(({ scale }) => scale === migrated || String(scale) === saved);
                if (active && !changedByUser.current && selected) updateFontScale(selected.scale);
            })
            .catch(() => {});
        return () => { active = false; };
    }, []);

    const setFontScale = async (scale) => {
        if (!FONT_SIZES.some((option) => option.scale === scale)) return;
        changedByUser.current = true;
        updateFontScale(scale);
        try {
            await AsyncStorage.setItem(STORAGE_KEY, String(scale));
        } catch (error) {
            console.warn('Não foi possível salvar o tamanho da letra:', error);
        }
    };

    return (
        <AccessibilityContext.Provider value={{ fontScale, setFontScale }}>
            {children}
        </AccessibilityContext.Provider>
    );
}

export function useAccessibility() {
    return useContext(AccessibilityContext);
}
