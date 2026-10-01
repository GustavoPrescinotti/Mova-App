import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
    const handlePress = (tab) => {
        const availableRoutes = navigation?.getState?.()?.routeNames || [];

        if (tab.id !== activeTab && availableRoutes.includes(tab.screen)) {
            navigation.navigate(tab.screen);
        }
    };

    return (
        <View style={styles.container}>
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
                                name={tab.icon}
                                size={17}
                                color={isActive ? '#FFFFFF' : '#2E3742'}
                            />
                            <Text style={[styles.label, isActive && styles.activeLabel]}>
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
        minHeight: 62,
        backgroundColor: '#FFFFFF',
        borderTopColor: '#E9EEF5',
        borderTopWidth: StyleSheet.hairlineWidth,
        flexDirection: 'row',
        paddingHorizontal: 5,
        paddingTop: 5,
    },
    tab: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        borderRadius: 22,
        height: 46,
        justifyContent: 'center',
        minWidth: 48,
        paddingHorizontal: 4,
    },
    activeContent: {
        backgroundColor: '#1976E9',
    },
    label: {
        color: '#303945',
        fontSize: 8,
        fontWeight: '500',
        marginTop: 3,
    },
    activeLabel: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
