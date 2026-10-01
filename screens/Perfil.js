import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import SettingsRow, { SettingsCard } from '../components/SettingsRow/SettingsRow';
import { logout } from '../services/usuario/logout';
import { getUserProfile } from '../services/usuario/perfil';
import { getSession } from '../services/usuario/usuarioStorage';

const PROFILE_OPTIONS = [
    { id: 'personal', label: 'Dados pessoais', icon: 'user' },
    { id: 'treatment', label: 'Meu tratamento', icon: 'clipboard' },
    { id: 'notifications', label: 'Notificações', icon: 'bell' },
    { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
];

export default function Perfil({ navigation, route }) {
    const [user, setUser] = useState({
        name: route?.params?.nome || 'João da Silva',
        email: route?.params?.email || 'joao@exemplo.com',
        photo: null,
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useFocusEffect(useCallback(() => {
        let isMounted = true;

        async function loadUser() {
            try {
                const session = await getSession();

                if (isMounted && session?.user) {
                    setUser((currentUser) => ({
                        ...currentUser,
                        name: session.user.name || currentUser.name,
                        email: session.user.email || currentUser.email,
                    }));
                }

                const profile = await getUserProfile();

                if (isMounted) {
                    setUser((currentUser) => ({
                        ...currentUser,
                        name: profile.nome || currentUser.name,
                        email: profile.email || currentUser.email,
                        photo: profile.foto_perfil || null,
                    }));
                }
            } catch {
                // Mantém os dados locais caso a API esteja temporariamente indisponível.
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadUser();

        return () => {
            isMounted = false;
        };
    }, []));

    const showUnavailableMessage = (label) => {
        Alert.alert(label, 'Esta área será disponibilizada em breve.');
    };

    const handleLogout = () => {
        Alert.alert('Sair da conta', 'Deseja realmente sair?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Sair',
                style: 'destructive',
                onPress: async () => {
                    try {
                        setIsLoggingOut(true);
                        await logout();
                        navigation?.reset({ index: 0, routes: [{ name: 'Login' }] });
                    } catch (error) {
                        Alert.alert('Não foi possível sair', error.message || 'Tente novamente em instantes.');
                    } finally {
                        setIsLoggingOut(false);
                    }
                },
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Meu perfil</Text>

                <View style={styles.profileSummary}>
                    <Pressable
                        accessibilityLabel="Alterar foto de perfil"
                        accessibilityRole="button"
                        onPress={() => navigation?.navigate('EditarPerfil', { nome: user.name, email: user.email })}
                        style={styles.avatarWrapper}
                    >
                        <View style={styles.avatar}>
                            {user.photo ? (
                                <Image source={{ uri: user.photo }} style={styles.avatarImage} />
                            ) : (
                                <Feather color="#146BE8" name="user" size={52} strokeWidth={2.2} />
                            )}
                        </View>
                        <View style={styles.cameraBadge}>
                            <Feather color="#FFFFFF" name="camera" size={17} strokeWidth={2.5} />
                        </View>
                    </Pressable>

                    {isLoading ? (
                        <ActivityIndicator color="#146BE8" style={styles.userLoader} />
                    ) : (
                        <>
                            <Text style={styles.userName}>{user.name}</Text>
                            <Text style={styles.email}>{user.email}</Text>
                        </>
                    )}
                </View>

                <SettingsCard style={styles.optionCard}>
                    {PROFILE_OPTIONS.map((option, index) => (
                        <SettingsRow
                            key={option.id}
                            icon={option.icon}
                            label={option.label}
                            onPress={() => {
                                if (option.id === 'personal') {
                                    navigation?.navigate('EditarPerfil', { nome: user.name, email: user.email });
                                    return;
                                }

                                if (option.id === 'notifications') {
                                    navigation?.navigate('Notificacoes');
                                    return;
                                }

                                showUnavailableMessage(option.label);
                            }}
                            showDivider={index < PROFILE_OPTIONS.length - 1}
                        />
                    ))}
                </SettingsCard>

                <SettingsCard style={styles.optionCard}>
                    <SettingsRow icon="help-circle" label="Ajuda e suporte" onPress={() => navigation?.navigate('AjudaSuporte')} />
                </SettingsCard>

                <Pressable
                    accessibilityRole="button"
                    disabled={isLoggingOut}
                    onPress={handleLogout}
                    style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutPressed]}
                >
                    {isLoggingOut ? (
                        <ActivityIndicator color="#FF3B3F" />
                    ) : (
                        <>
                            <Feather color="#FF3B3F" name="log-out" size={25} strokeWidth={2} />
                            <Text style={styles.logoutText}>Sair da conta</Text>
                        </>
                    )}
                </Pressable>
            </ScrollView>

            <MenuUsuario activeTab="Profile" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F9FD',
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 27,
        paddingBottom: 30,
    },
    title: {
        color: '#0B1B3B',
        fontSize: 23,
        fontWeight: '800',
        lineHeight: 29,
        textAlign: 'center',
    },
    profileSummary: {
        alignItems: 'center',
        marginTop: 9,
        marginBottom: 27,
        minHeight: 164,
    },
    avatarWrapper: {
        height: 116,
        marginBottom: 5,
        position: 'relative',
        width: 116,
    },
    avatar: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderColor: '#C4D4E9',
        borderRadius: 58,
        borderWidth: 1.5,
        height: 110,
        justifyContent: 'center',
        overflow: 'hidden',
        width: 110,
    },
    avatarImage: {
        height: '100%',
        width: '100%',
    },
    cameraBadge: {
        alignItems: 'center',
        backgroundColor: '#146BE8',
        borderColor: '#F6F9FD',
        borderRadius: 19,
        borderWidth: 2,
        bottom: 0,
        height: 39,
        justifyContent: 'center',
        position: 'absolute',
        right: 0,
        width: 39,
    },
    userLoader: {
        marginTop: 19,
    },
    userName: {
        color: '#0B1B3B',
        fontSize: 23,
        fontWeight: '800',
        lineHeight: 29,
    },
    email: {
        color: '#718096',
        fontSize: 15,
        lineHeight: 21,
        marginTop: 2,
    },
    optionCard: {
        marginBottom: 20,
    },
    logoutButton: {
        alignItems: 'center',
        borderColor: '#FF3B3F',
        borderRadius: 11,
        borderWidth: 1.5,
        flexDirection: 'row',
        height: 63,
        justifyContent: 'center',
        marginTop: 5,
    },
    logoutPressed: {
        backgroundColor: '#FFF5F5',
    },
    logoutText: {
        color: '#FF3B3F',
        fontSize: 15.5,
        fontWeight: '800',
        marginLeft: 24,
    },
});
