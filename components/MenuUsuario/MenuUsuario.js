import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

export default function MenuUsuario({ activeTab, setActiveTab, navigation }) {
    const tabs = [
        {
            id: 'Home',
            label: 'Home',
            screen: 'Dashboard',
            iconActive: require('../../assets/CasaBranca.png'),
            iconInactive: require('../../assets/CasaPreta.png'),
        },
        {
            id: 'Exercises',
            label: 'Exercícios',
            screen: 'Exercicios',
            iconActive: require('../../assets/ExercicioBranco.png'),
            iconInactive: require('../../assets/ExercicioPreto.png'),
        },
        {
            id: 'Profile',
            label: 'Perfil',
            screen: 'Perfil',
            iconActive: require('../../assets/PerfilBranco.png'),
            iconInactive: require('../../assets/PerfilPreto.png'),
        },
    ];

    const handlePress = (tab) => {
        if (setActiveTab) {
            setActiveTab(tab.id);
        }
        const availableRoutes = navigation?.getState?.()?.routeNames || [];
        if (navigation?.navigate && availableRoutes.includes(tab.screen) && activeTab !== tab.id) {
            navigation.navigate(tab.screen);
        }
    };

    return (
        <View style={styles.bottomBar}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                    <TouchableOpacity
                        key={tab.id}
                        style={styles.tabItem}
                        activeOpacity={0.8}
                        onPress={() => handlePress(tab)}
                    >
                        {/* Círculo apenas ao redor do ícone */}
                        <View style={[styles.iconCircle, isActive && styles.iconCircleActive]}>
                            <Image
                                source={isActive ? tab.iconActive : tab.iconInactive}
                                style={styles.tabIconImage}
                                resizeMode="contain"
                            />
                        </View>

                        {/* Texto fora do círculo */}
                        <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    bottomBar: {
        flexDirection: 'row',
        height: 80,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22, // Cria o círculo perfeito
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 2,
    },
    iconCircleActive: {
        backgroundColor: '#1363DF', // Fundo azul só no ícone ativo
    },
    tabIconImage: {
        width: 22,
        height: 22,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: '#64748B',
    },
    tabLabelActive: {
        color: '#1363DF',
        fontWeight: '700',
    },
});
