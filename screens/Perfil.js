import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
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
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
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
        name: route?.params?.nome || 'Dr. Fisioterapeuta',
        email: route?.params?.email || 'usuario@mova.com',
        photo: null,
    });
    const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    const [crefito, setCrefito] = useState('');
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
                    if (session.user.profileType === 1) {
                        setIsTherapist(true);
                    }
                }

                const profile = await getUserProfile();

                if (isMounted && profile) {
                    setUser((currentUser) => ({
                        ...currentUser,
                        name: profile.nome || currentUser.name,
                        email: profile.email || currentUser.email,
                        photo: profile.foto_perfil || null,
                    }));
                    if (profile.crefito) {
                        setCrefito(profile.crefito);
                        setIsTherapist(true);
                    }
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

    const options = useMemo(() => {
        if (isTherapist) {
            return [
                { id: 'personal', label: 'Dados profissionais e pessoais', icon: 'user' },
                { id: 'notifications', label: 'Notificações', icon: 'bell' },
                { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
            ];
        }
        return PROFILE_OPTIONS;
    }, [isTherapist]);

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
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />

            <View style={styles.topHeader}>
                {navigation?.canGoBack?.() ? (
                    <Pressable
                        accessibilityLabel="Voltar"
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Feather color="#0058BC" name="arrow-left" size={22} />
                    </Pressable>
                ) : (
                    <View style={styles.headerSpacer} />
                )}
                <Text style={styles.headerTitle}>Meu perfil</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.profileSummary}>
                    <Pressable
                        accessibilityLabel="Alterar foto de perfil"
                        accessibilityRole="button"
                        onPress={() =>
                            navigation?.navigate('EditarPerfil', {
                                nome: user.name,
                                email: user.email,
                                isFisioterapeuta: isTherapist,
                            })
                        }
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
                            {isTherapist && (
                                <View style={styles.therapistBadge}>
                                    <Feather color="#0058BC" name="award" size={13} />
                                    <Text style={styles.therapistBadgeText}>
                                        Fisioterapeuta{crefito ? ` • CREFITO: ${crefito}` : ''}
                                    </Text>
                                </View>
                            )}
                        </>
                    )}
                </View>

                <SettingsCard style={styles.optionCard}>
                    {options.map((option, index) => (
                        <SettingsRow
                            key={option.id}
                            icon={option.icon}
                            label={option.label}
                            onPress={() => {
                                if (option.id === 'personal') {
                                    navigation?.navigate('EditarPerfil', {
                                        nome: user.name,
                                        email: user.email,
                                        isFisioterapeuta: isTherapist,
                                    });
                                    return;
                                }

                                if (option.id === 'notifications') {
                                    navigation?.navigate('Notificacoes');
                                    return;
                                }

                                if (option.id === 'privacy') {
                                    navigation?.navigate('Seguranca', {
                                        isFisioterapeuta: isTherapist,
                                    });
                                    return;
                                }

                                showUnavailableMessage(option.label);
                            }}
                            showDivider={index < options.length - 1}
                        />
                    ))}
                </SettingsCard>

                <SettingsCard style={styles.optionCard}>
                    <SettingsRow
                        icon="help-circle"
                        label="Ajuda e suporte"
                        onPress={() => navigation?.navigate('AjudaSuporte')}
                    />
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

            {isTherapist ? (
                <MenuFisioterapeuta activeTab="" navigation={navigation} />
            ) : (
                <MenuUsuario activeTab="Profile" navigation={navigation} />
            )}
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
    topHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 52,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    backButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    headerSpacer: {
        width: 40,
    },
    headerTitle: {
        color: '#0B1B3B',
        fontSize: 20,
        fontWeight: '800',
        textAlign: 'center',
    },
    therapistBadge: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 12,
        flexDirection: 'row',
        gap: 5,
        marginTop: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    therapistBadgeText: {
        color: '#0058BC',
        fontSize: 12,
        fontWeight: '700',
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
