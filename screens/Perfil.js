// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa o conjunto de ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o hook para recarregar dados do perfil sempre que a tela ganhar foco.
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa o React e hooks para callbacks, valores computados e estados locais.
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importa componentes visuais do React Native para imagem, diálogo e listas.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Image,
    Image,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o menu inferior do fisioterapeuta.
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Importa o menu inferior do paciente.
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa componentes reutilizáveis para linhas de opções de configuração.
// Importa os módulos ou valores indicados: import SettingsRow, { SettingsCard } from '../components/SettingsRow/SettingsRow';
import SettingsRow, { SettingsCard } from '../components/SettingsRow/SettingsRow';
// Importa o serviço de logout para invalidar a sessão.
// Importa os módulos ou valores indicados: import { logout } from '../services/usuario/logout';
import { logout } from '../services/usuario/logout';
// Importa o serviço de consulta de perfil de usuário.
// Importa os módulos ou valores indicados: import { getUserProfile } from '../services/usuario/perfil';
import { getUserProfile } from '../services/usuario/perfil';
// Importa o utilitário de persistência de sessão.
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Opções de navegação do perfil para pacientes.
// Declara ou atualiza os dados usados por este trecho: const PROFILE_OPTIONS = [
const PROFILE_OPTIONS = [
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'personal', label: 'Dados pessoais', icon: 'user' },
    { id: 'personal', label: 'Dados pessoais', icon: 'user' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'treatment', label: 'Meu tratamento', icon: 'clipboard' },
    { id: 'treatment', label: 'Meu tratamento', icon: 'clipboard' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'notifications', label: 'Notificações', icon: 'bell' },
    { id: 'notifications', label: 'Notificações', icon: 'bell' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'accessibility', label: 'Acessibilidade', icon: 'type' },
    { id: 'accessibility', label: 'Acessibilidade', icon: 'type' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
    { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Tela principal de visualização de perfil com avatar, crachá profissional e menu de configurações.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Perfil({ navigation, route }) {
export default function Perfil({ navigation, route }) {
    // Guarda o nome, e-mail e foto do usuário logado.
    // Declara ou atualiza os dados usados por este trecho: const [user, setUser] = useState({
    const [user, setUser] = useState({
        // Continua a instrução iniciada nas linhas anteriores: name: route?.params?.nome || 'Usuário',
        name: route?.params?.nome || 'Usuário',
        // Continua a instrução iniciada nas linhas anteriores: email: route?.params?.email || 'usuario@mova.com',
        email: route?.params?.email || 'usuario@mova.com',
        // Continua a instrução iniciada nas linhas anteriores: photo: null,
        photo: null,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Identifica se o usuário atual é fisioterapeuta.
    // Declara ou atualiza os dados usados por este trecho: const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    // Registro profissional CREFITO do fisioterapeuta.
    // Declara ou atualiza os dados usados por este trecho: const [crefito, setCrefito] = useState('');
    const [crefito, setCrefito] = useState('');
    // Controla o carregamento inicial dos dados de perfil.
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    // Controla o indicador de carregamento durante a saída da conta.
    // Declara ou atualiza os dados usados por este trecho: const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Executa a busca atualizada dos dados do usuário sempre que o usuário retornar a esta tela.
    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Declara ou atualiza os dados usados por este trecho: let isMounted = true;
        let isMounted = true;

        // Define uma função para agrupar este comportamento: async function loadUser() {
        async function loadUser() {
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Lê primeiro a sessão rápida do armazenamento local.
                // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
                const session = await getSession();

                // Controla este caminho condicional: if (isMounted && session?.user) {
                if (isMounted && session?.user) {
                    // Continua a instrução iniciada nas linhas anteriores: setUser((currentUser) => ({
                    setUser((currentUser) => ({
                        // Continua a instrução iniciada nas linhas anteriores: ...currentUser,
                        ...currentUser,
                        // Continua a instrução iniciada nas linhas anteriores: name: session.user.name || currentUser.name,
                        name: session.user.name || currentUser.name,
                        // Continua a instrução iniciada nas linhas anteriores: email: session.user.email || currentUser.email,
                        email: session.user.email || currentUser.email,
                        // Continua a instrução iniciada nas linhas anteriores: photo: session.user.photo || currentUser.photo,
                        photo: session.user.photo || currentUser.photo,
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }));
                    // Controla este caminho condicional: if (session.user.profileType === 1) {
                    if (session.user.profileType === 1) {
                        // Continua a instrução iniciada nas linhas anteriores: setIsTherapist(true);
                        setIsTherapist(true);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Consulta os dados completos e atualizados na API.
                // Declara ou atualiza os dados usados por este trecho: const profile = await getUserProfile();
                const profile = await getUserProfile();

                // Controla este caminho condicional: if (isMounted && profile) {
                if (isMounted && profile) {
                    // Continua a instrução iniciada nas linhas anteriores: setUser((currentUser) => ({
                    setUser((currentUser) => ({
                        // Continua a instrução iniciada nas linhas anteriores: ...currentUser,
                        ...currentUser,
                        // Continua a instrução iniciada nas linhas anteriores: name: profile.nome || currentUser.name,
                        name: profile.nome || currentUser.name,
                        // Continua a instrução iniciada nas linhas anteriores: email: profile.email || currentUser.email,
                        email: profile.email || currentUser.email,
                        // Continua a instrução iniciada nas linhas anteriores: photo: profile.foto_perfil || null,
                        photo: profile.foto_perfil || null,
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }));
                    // Controla este caminho condicional: if (profile.crefito && (session?.user?.profileType === 1 || route?.params?.isFisioterapeuta)) {
                    if (profile.crefito && (session?.user?.profileType === 1 || route?.params?.isFisioterapeuta)) {
                        // Continua a instrução iniciada nas linhas anteriores: setCrefito(profile.crefito);
                        setCrefito(profile.crefito);
                        // Continua a instrução iniciada nas linhas anteriores: setIsTherapist(true);
                        setIsTherapist(true);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Mantém os dados locais caso a API esteja temporariamente indisponível.
            // Continua a instrução iniciada nas linhas anteriores: } finally {
            } finally {
                // Controla este caminho condicional: if (isMounted) {
                if (isMounted) {
                    // Continua a instrução iniciada nas linhas anteriores: setIsLoading(false);
                    setIsLoading(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: loadUser();
        loadUser();

        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isMounted = false;
            isMounted = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [route]));
    }, [route]));

    // Determina a lista de opções apropriada para o tipo de conta (fisioterapeuta ou paciente).
    // Declara ou atualiza os dados usados por este trecho: const options = useMemo(() => {
    const options = useMemo(() => {
        // Controla este caminho condicional: if (isTherapist) {
        if (isTherapist) {
            // Devolve o resultado desta função: return [
            return [
                // Abre ou continua uma estrutura de dados ou chamada: { id: 'personal', label: 'Dados profissionais e pessoais', icon: 'user' },
                { id: 'personal', label: 'Dados profissionais e pessoais', icon: 'user' },
                // Abre ou continua uma estrutura de dados ou chamada: { id: 'notifications', label: 'Notificações', icon: 'bell' },
                { id: 'notifications', label: 'Notificações', icon: 'bell' },
                // Abre ou continua uma estrutura de dados ou chamada: { id: 'accessibility', label: 'Acessibilidade', icon: 'type' },
                { id: 'accessibility', label: 'Acessibilidade', icon: 'type' },
                // Abre ou continua uma estrutura de dados ou chamada: { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
                { id: 'privacy', label: 'Privacidade e segurança', icon: 'shield' },
            // Fecha a estrutura aberta nas linhas anteriores.
            ];
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Devolve o resultado desta função: return PROFILE_OPTIONS;
        return PROFILE_OPTIONS;
    // Continua a instrução iniciada nas linhas anteriores: }, [isTherapist]);
    }, [isTherapist]);

    // Mensagem de contingência para recursos ainda não mapeados.
    // Declara ou atualiza os dados usados por este trecho: const showUnavailableMessage = (label) => {
    const showUnavailableMessage = (label) => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(label, 'Esta área será disponibilizada em breve.');
        Alert.alert(label, 'Esta área será disponibilizada em breve.');
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Abre diálogo de confirmação antes de deslogar e limpar a sessão.
    // Declara ou atualiza os dados usados por este trecho: const handleLogout = () => {
    const handleLogout = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Sair da conta', 'Deseja realmente sair?', [
        Alert.alert('Sair da conta', 'Deseja realmente sair?', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
            { text: 'Cancelar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: {
            {
                // Continua a instrução iniciada nas linhas anteriores: text: 'Sair',
                text: 'Sair',
                // Continua a instrução iniciada nas linhas anteriores: style: 'destructive',
                style: 'destructive',
                // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                onPress: async () => {
                    // Organiza o tratamento de erros neste trecho: try {
                    try {
                        // Continua a instrução iniciada nas linhas anteriores: setIsLoggingOut(true);
                        setIsLoggingOut(true);
                        // Aguarda a conclusão da operação assíncrona: await logout();
                        await logout();
                        // Continua a instrução iniciada nas linhas anteriores: navigation?.reset({ index: 0, routes: [{ name: 'Login' }] });
                        navigation?.reset({ index: 0, routes: [{ name: 'Login' }] });
                    // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                    } catch (error) {
                        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível sair', error.message || 'Tente novamente em instantes.');
                        Alert.alert('Não foi possível sair', error.message || 'Tente novamente em instantes.');
                    // Continua a instrução iniciada nas linhas anteriores: } finally {
                    } finally {
                        // Continua a instrução iniciada nas linhas anteriores: setIsLoggingOut(false);
                        setIsLoggingOut(false);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />

            {/* Cabeçalho superior com botão de voltar se houver histórico de navegação. */}
            <View style={styles.topHeader}>
                {navigation?.canGoBack?.() ? (
                    // Insere este elemento na interface: <Pressable
                    <Pressable
                        accessibilityLabel="Voltar"
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Feather color="#0058BC" name="arrow-left" size={22} />
                    </Pressable>
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Insere este elemento na interface: <View style={styles.headerSpacer} />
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
                                // Insere este elemento na interface: <Image source={{ uri: user.photo }} style={styles.avatarImage} />
                                <Image source={{ uri: user.photo }} style={styles.avatarImage} />
                            // Continua a instrução iniciada nas linhas anteriores: ) : (
                            ) : (
                                // Insere este elemento na interface: <Feather color="#146BE8" name="user" size={52} strokeWidth={2.2} />
                                <Feather color="#146BE8" name="user" size={52} strokeWidth={2.2} />
                            )}
                        </View>
                        <View style={styles.cameraBadge}>
                            <Feather color="#FFFFFF" name="camera" size={17} strokeWidth={2.5} />
                        </View>
                    </Pressable>

                    {isLoading ? (
                        // Insere este elemento na interface: <ActivityIndicator color="#146BE8" style={styles.userLoader} />
                        <ActivityIndicator color="#146BE8" style={styles.userLoader} />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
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
                        // Insere este elemento na interface: <SettingsRow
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
                        // Insere este elemento na interface: <ActivityIndicator color="#FF3B3F" />
                        <ActivityIndicator color="#FF3B3F" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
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
                // Insere este elemento na interface: <MenuFisioterapeuta activeTab="" navigation={navigation} />
                <MenuFisioterapeuta activeTab="" navigation={navigation} />
            // Continua a instrução iniciada nas linhas anteriores: ) : (
            ) : (
                // Insere este elemento na interface: <MenuUsuario activeTab="Profile" navigation={navigation} />
                <MenuUsuario activeTab="Profile" navigation={navigation} />
            )}
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais da tela de perfil.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6F9FD',
        backgroundColor: '#F6F9FD',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: topHeader: {
    topHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 56,
        height: 56,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: backButton: {
    backButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerSpacer: {
    headerSpacer: {
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerTitle: {
    headerTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 40,
        paddingBottom: 40,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 10,
        paddingTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: profileSummary: {
    profileSummary: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 26,
        marginBottom: 26,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatarWrapper: {
    avatarWrapper: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
        // Continua a instrução iniciada nas linhas anteriores: position: 'relative',
        position: 'relative',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatar: {
    avatar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF2FF',
        backgroundColor: '#EAF2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#C4D4E9',
        borderColor: '#C4D4E9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 50,
        borderRadius: 50,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.4,
        borderWidth: 1.4,
        // Continua a instrução iniciada nas linhas anteriores: height: 96,
        height: 96,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
        // Continua a instrução iniciada nas linhas anteriores: width: 96,
        width: 96,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatarImage: {
    avatarImage: {
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 48,
        borderRadius: 48,
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: cameraBadge: {
    cameraBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#146BE8',
        backgroundColor: '#146BE8',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#F6F9FD',
        borderColor: '#F6F9FD',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 17,
        borderRadius: 17,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 2,
        borderWidth: 2,
        // Continua a instrução iniciada nas linhas anteriores: bottom: 0,
        bottom: 0,
        // Continua a instrução iniciada nas linhas anteriores: height: 34,
        height: 34,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: right: 0,
        right: 0,
        // Continua a instrução iniciada nas linhas anteriores: width: 34,
        width: 34,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: userLoader: {
    userLoader: {
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: userName: {
    userName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: email: {
    email: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#667085',
        color: '#667085',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: therapistBadge: {
    therapistBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EBF3FE',
        backgroundColor: '#EBF3FE',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#BFDBFE',
        borderColor: '#BFDBFE',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 5,
        paddingVertical: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: therapistBadgeText: {
    therapistBadgeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: optionCard: {
    optionCard: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: logoutButton: {
    logoutButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#FED7D7',
        borderColor: '#FED7D7',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 56,
        minHeight: 56,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: logoutPressed: {
    logoutPressed: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFF5F5',
        backgroundColor: '#FFF5F5',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: logoutText: {
    logoutText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FF3B3F',
        color: '#FF3B3F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15.5,
        fontSize: 15.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 10,
        marginLeft: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
