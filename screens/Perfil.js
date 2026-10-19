import { Text } from '../components/AccessibleText';
// Importa o conjunto de ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o hook para recarregar dados do perfil sempre que a tela ganhar foco.
import { useFocusEffect } from '@react-navigation/native';
// Importa o React e hooks para callbacks, valores computados e estados locais.
import React, { useCallback, useMemo, useState } from 'react';
// Importa componentes visuais do React Native para imagem, diálogo e listas.
import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o menu inferior do fisioterapeuta.
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Importa o menu inferior do paciente.
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa componentes reutilizáveis para linhas de opções de configuração.
import SettingsRow, { SettingsCard } from '../components/SettingsRow/SettingsRow';
// Importa o serviço de logout para invalidar a sessão.
import { logout } from '../services/usuario/logout';
// Importa o serviço de consulta de perfil de usuário.
import { getUserProfile } from '../services/usuario/perfil';
// Importa o utilitário de persistência de sessão.
import { getSession } from '../services/usuario/usuarioStorage';

// Opções de navegação do perfil para pacientes.
const PROFILE_OPTIONS = [
    { id: 'personal', label: 'Dados pessoais', icon: 'user' },
    { id: 'treatment', label: 'Meu tratamento', icon: 'clipboard' },
    { id: 'notifications', label: 'Notificações', icon: 'bell' },
    { id: 'accessibility', label: 'Acessibilidade', icon: 'type' },
    { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
];

// Tela principal de visualização de perfil com avatar, crachá profissional e menu de configurações.
export default function Perfil({ navigation, route }) {
    // Guarda o nome, e-mail e foto do usuário logado.
    const [user, setUser] = useState({
        name: route?.params?.nome || 'Usuário',
        email: route?.params?.email || 'usuario@mova.com',
        photo: null,
    });
    // Identifica se o usuário atual é fisioterapeuta.
    const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    // Registro profissional CREFITO do fisioterapeuta.
    const [crefito, setCrefito] = useState('');
    // Controla o carregamento inicial dos dados de perfil.
    const [isLoading, setIsLoading] = useState(true);
    // Controla o indicador de carregamento durante a saída da conta.
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Executa a busca atualizada dos dados do usuário sempre que o usuário retornar a esta tela.
    useFocusEffect(useCallback(() => {
        let isMounted = true;

        async function loadUser() {
            try {
                // Lê primeiro a sessão rápida do armazenamento local.
                const session = await getSession();

                if (isMounted && session?.user) {
                    setUser((currentUser) => ({
                        ...currentUser,
                        name: session.user.name || currentUser.name,
                        email: session.user.email || currentUser.email,
                        photo: session.user.photo || currentUser.photo,
                    }));
                    if (session.user.profileType === 1) {
                        setIsTherapist(true);
                    }
                }

                // Consulta os dados completos e atualizados na API.
                const profile = await getUserProfile();

                if (isMounted && profile) {
                    setUser((currentUser) => ({
                        ...currentUser,
                        name: profile.nome || currentUser.name,
                        email: profile.email || currentUser.email,
                        photo: profile.foto_perfil || null,
                    }));
                    if (profile.crefito && (session?.user?.profileType === 1 || route?.params?.isFisioterapeuta)) {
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
    }, [route]));

    // Determina a lista de opções apropriada para o tipo de conta (fisioterapeuta ou paciente).
    const options = useMemo(() => {
        if (isTherapist) {
            return [
                { id: 'personal', label: 'Dados profissionais e pessoais', icon: 'user' },
                { id: 'notifications', label: 'Notificações', icon: 'bell' },
                { id: 'accessibility', label: 'Acessibilidade', icon: 'type' },
                { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
            ];
        }
        return PROFILE_OPTIONS;
    }, [isTherapist]);

    // Mensagem de contingência para recursos ainda não mapeados.
    const showUnavailableMessage = (label) => {
        Alert.alert(label, 'Esta área será disponibilizada em breve.');
    };

    // Abre diálogo de confirmação antes de deslogar e limpar a sessão.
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

            {/* Cabeçalho superior com botão de voltar se houver histórico de navegação. */}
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
                {/* Cartão de resumo do usuário com foto de perfil e crachá profissional. */}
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

                {/* Cartão de configurações principais: Dados Pessoais, Notificações, Segurança. */}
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

                                if (option.id === 'accessibility') {
                                    navigation?.navigate('Acessibilidade');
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

                {/* Cartão com atalho para a Central de Ajuda e Suporte. */}
                <SettingsCard style={styles.optionCard}>
                    <SettingsRow
                        icon="help-circle"
                        label="Ajuda e suporte"
                        onPress={() => navigation?.navigate('AjudaSuporte')}
                    />
                </SettingsCard>

                {/* Botão de saída da conta. */}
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

            {/* Renderiza o menu inferior adequado para o perfil do usuário logado. */}
            {isTherapist ? (
                <MenuFisioterapeuta activeTab="" navigation={navigation} />
            ) : (
                <MenuUsuario activeTab="Profile" navigation={navigation} />
            )}
        </SafeAreaView>
    );
}

// Estilos visuais da tela de perfil.
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F9FD',
    },
    topHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 56,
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
        fontSize: 18,
        fontWeight: '800',
    },
    content: {
        paddingBottom: 40,
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    profileSummary: {
        alignItems: 'center',
        marginBottom: 26,
    },
    avatarWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
        position: 'relative',
    },
    avatar: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderColor: '#C4D4E9',
        borderRadius: 50,
        borderWidth: 1.4,
        height: 96,
        justifyContent: 'center',
        overflow: 'hidden',
        width: 96,
    },
    avatarImage: {
        borderRadius: 48,
        height: '100%',
        width: '100%',
    },
    cameraBadge: {
        alignItems: 'center',
        backgroundColor: '#146BE8',
        borderColor: '#F6F9FD',
        borderRadius: 17,
        borderWidth: 2,
        bottom: 0,
        height: 34,
        justifyContent: 'center',
        position: 'absolute',
        right: 0,
        width: 34,
    },
    userLoader: {
        marginTop: 12,
    },
    userName: {
        color: '#0B1B3B',
        fontSize: 20,
        fontWeight: '800',
    },
    email: {
        color: '#667085',
        fontSize: 14,
        marginTop: 4,
    },
    therapistBadge: {
        alignItems: 'center',
        backgroundColor: '#EBF3FE',
        borderColor: '#BFDBFE',
        borderRadius: 16,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 6,
        marginTop: 8,
        paddingHorizontal: 12,
        paddingVertical: 5,
    },
    therapistBadgeText: {
        color: '#0058BC',
        fontSize: 12,
        fontWeight: '700',
    },
    optionCard: {
        marginBottom: 16,
    },
    logoutButton: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#FED7D7',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 8,
        minHeight: 56,
        paddingHorizontal: 20,
    },
    logoutPressed: {
        backgroundColor: '#FFF5F5',
    },
    logoutText: {
        color: '#FF3B3F',
        fontSize: 15.5,
        fontWeight: '700',
        marginLeft: 10,
    },
});
