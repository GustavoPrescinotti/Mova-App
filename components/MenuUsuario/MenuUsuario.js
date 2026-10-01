import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
    {
        id: 'Home',
        label: 'Home',
        screen: 'Dashboard',
        activeIcon: require('../../assets/CasaBranca.png'),
        inactiveIcon: require('../../assets/CasaPreta.png'),
    },
    {
        id: 'Exercises',
        label: 'Exercícios',
        screen: 'Exercicios',
        activeIcon: require('../../assets/ExercicioBranco.png'),
        inactiveIcon: require('../../assets/ExercicioPreto.png'),
    },
    {
        id: 'Profile',
        label: 'Perfil',
        screen: 'Perfil',
        activeIcon: require('../../assets/PerfilBranco.png'),
        inactiveIcon: require('../../assets/PerfilPreto.png'),
    },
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
                            <View style={styles.iconSlot}>
                                <Image
                                    resizeMode="contain"
                                    source={isActive ? tab.activeIcon : tab.inactiveIcon}
                                    style={styles.tabIcon}
                                />
                            </View>
                            <Text
                                numberOfLines={1}
                                style={[styles.tabLabel, isActive && styles.tabLabelActive]}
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
    bottomBar: {
        flexDirection: 'row',
        minHeight: 72,
        backgroundColor: '#FFFFFF',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#E8EDF4',
        paddingHorizontal: 0,
        paddingTop: 6,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#94A3B8',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 8,
    },
    tabItem: {
        alignItems: 'center',
        flexBasis: '33.3333%',
        flexGrow: 0,
        flexShrink: 0,
        height: 58,
        justifyContent: 'center',
    },
    tabContent: {
        alignItems: 'center',
        borderRadius: 27,
        height: 54,
        justifyContent: 'center',
        width: 94,
    },
    tabContentActive: {
        backgroundColor: '#1976E9',
    },
    iconSlot: {
        alignItems: 'center',
        height: 24,
        justifyContent: 'center',
        width: 24,
    },
    tabIcon: {
        height: 21,
        width: 21,
    },
    tabLabel: {
        color: '#4B5563',
        fontSize: 11,
        fontWeight: '600',
        lineHeight: 14,
        marginTop: 2,
        textAlign: 'center',
        width: '100%',
    },
    tabLabelActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
