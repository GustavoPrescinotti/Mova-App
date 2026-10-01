import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
    {
        id: 'Home',
        label: 'Home',
        screen: 'DashboardFisioterapeuta',
        icon: 'home',
    },
    {
        id: 'Pacientes',
        label: 'Pacientes',
        screen: 'Pacientes',
        icon: 'users',
    },
    {
        id: 'Sessoes',
        label: 'Sessões',
        screen: 'Sessoes',
        icon: 'calendar',
    },
    {
        id: 'Exercicios',
        label: 'Exercícios',
        screen: 'ExerciciosFisioterapeuta',
        icon: 'activity',
    },
    {
        id: 'Financeiro',
        label: 'Financeiro',
        screen: 'Financeiro',
        icon: 'credit-card',
    },
];

export default function MenuFisioterapeuta({ navigation, activeTab = 'Home' }) {
    const insets = useSafeAreaInsets();

    const handlePress = (tab) => {
        if (tab.id !== activeTab && navigation?.navigate) {
            navigation.navigate(tab.screen);
        }
    };

    return (
        <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 6) }]}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                    <TouchableOpacity
                        key={tab.id}
                        accessibilityLabel={tab.label}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: isActive }}
                        activeOpacity={0.8}
                        onPress={() => handlePress(tab)}
                        style={styles.tab}
                    >
                        <View style={[styles.content, isActive && styles.activeContent]}>
                            <Feather
                                color={isActive ? '#FFFFFF' : '#2E3742'}
                                name={tab.icon}
                                size={18}
                            />
                            <Text
                                adjustsFontSizeToFit
                                minimumFontScale={0.8}
                                numberOfLines={1}
                                style={[styles.label, isActive && styles.activeLabel]}
                            >
                                {tab.label}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderTopColor: '#E9EEF5',
        borderTopWidth: StyleSheet.hairlineWidth,
        flexDirection: 'row',
        minHeight: 64,
        paddingHorizontal: 4,
        paddingTop: 6,
    },
    tab: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        borderRadius: 22,
        height: 48,
        justifyContent: 'center',
        maxWidth: 72,
        paddingHorizontal: 4,
        width: '100%',
    },
    activeContent: {
        backgroundColor: '#0058BC',
    },
    label: {
        color: '#303945',
        fontSize: 10,
        fontWeight: '500',
        marginTop: 2,
        textAlign: 'center',
    },
    activeLabel: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
