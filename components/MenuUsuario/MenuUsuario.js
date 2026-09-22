import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
    { id: 'Home', label: 'Home', screen: 'Dashboard', icon: 'home' },
    { id: 'Exercises', label: 'Exercícios', screen: 'Exercicios', icon: 'activity' },
    { id: 'Profile', label: 'Perfil', screen: 'Perfil', icon: 'user' },
];

export default function MenuUsuario({ activeTab, setActiveTab, navigation }) {
    const insets = useSafeAreaInsets();

    const handlePress = (tab) => {
        const availableRoutes = navigation?.getState?.()?.routeNames || [];

        if (!availableRoutes.includes(tab.screen)) {
            return;
        }

        setActiveTab?.(tab.id);

        if (tab.id !== activeTab) {
            navigation.navigate(tab.screen);
        }
    };

    return (
        <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                    <TouchableOpacity
                        key={tab.id}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: isActive }}
                        accessibilityLabel={tab.label}
                        activeOpacity={0.78}
                        style={styles.tabItem}
                        onPress={() => handlePress(tab)}
                    >
                        <View style={[styles.tabContent, isActive && styles.tabContentActive]}>
                            <Feather
                                name={tab.icon}
                                size={20}
                                color={isActive ? '#FFFFFF' : '#4B5563'}
                            />
                            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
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
    bottomBar: {
        flexDirection: 'row',
        minHeight: 68,
        backgroundColor: '#FFFFFF',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#E8EDF4',
        paddingHorizontal: 18,
        paddingTop: 6,
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#94A3B8',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 8,
    },
    tabItem: {
        flex: 1,
        height: 52,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabContent: {
        minWidth: 62,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        paddingHorizontal: 9,
    },
    tabContentActive: {
        backgroundColor: '#2375DC',
    },
    tabLabel: {
        color: '#4B5563',
        fontSize: 10,
        fontWeight: '600',
        lineHeight: 12,
    },
    tabLabelActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
