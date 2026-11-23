// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import React, { useCallback, useState } from 'react';
import React, { useCallback, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: RefreshControl,
    RefreshControl,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Importa os módulos ou valores indicados: import MenuAdministrador from '../components/MenuAdministrador/MenuAdministrador';
import MenuAdministrador from '../components/MenuAdministrador/MenuAdministrador';
// Importa os módulos ou valores indicados: import { listAllUsersAdm } from '../services/administrador/usuarios';
import { listAllUsersAdm } from '../services/administrador/usuarios';
// Importa os módulos ou valores indicados: import { logout } from '../services/usuario/logout';
import { logout } from '../services/usuario/logout';
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function DashboardAdministrador({ navigation, route }) {
export default function DashboardAdministrador({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const [account, setAccount] = useState({ name: route?.params?.nome || '', email: '' });
    const [account, setAccount] = useState({ name: route?.params?.nome || '', email: '' });
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [authorized, setAuthorized] = useState(false);
    const [authorized, setAuthorized] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [loggingOut, setLoggingOut] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    // Declara ou atualiza os dados usados por este trecho: const [stats, setStats] = useState({
    const [stats, setStats] = useState({
        // Continua a instrução iniciada nas linhas anteriores: totalUsuarios: 0,
        totalUsuarios: 0,
        // Continua a instrução iniciada nas linhas anteriores: fisiosTotal: 0,
        fisiosTotal: 0,
        // Continua a instrução iniciada nas linhas anteriores: fisiosAtivos: 0,
        fisiosAtivos: 0,
        // Continua a instrução iniciada nas linhas anteriores: pacientesTotal: 0,
        pacientesTotal: 0,
        // Continua a instrução iniciada nas linhas anteriores: pacientesAtivos: 0,
        pacientesAtivos: 0,
        // Continua a instrução iniciada nas linhas anteriores: adminsTotal: 0,
        adminsTotal: 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Declara ou atualiza os dados usados por este trecho: const loadData = useCallback(async () => {
    const loadData = useCallback(async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [session, allUsers] = await Promise.all([getSession(), listAllUsersAdm()]);
            const [session, allUsers] = await Promise.all([getSession(), listAllUsersAdm()]);

            // Controla este caminho condicional: if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
            if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
                // Continua a instrução iniciada nas linhas anteriores: navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                // Devolve o resultado desta função: return;
                return;
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Continua a instrução iniciada nas linhas anteriores: setAccount({
            setAccount({
                // Continua a instrução iniciada nas linhas anteriores: name: session.user?.name || route?.params?.nome || 'Administrador',
                name: session.user?.name || route?.params?.nome || 'Administrador',
                // Continua a instrução iniciada nas linhas anteriores: email: session.user?.email || '',
                email: session.user?.email || '',
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Continua a instrução iniciada nas linhas anteriores: setAuthorized(true);
            setAuthorized(true);

            // Controla este caminho condicional: if (Array.isArray(allUsers)) {
            if (Array.isArray(allUsers)) {
                // Declara ou atualiza os dados usados por este trecho: let fisios = 0;
                let fisios = 0;
                // Declara ou atualiza os dados usados por este trecho: let fisiosAtivos = 0;
                let fisiosAtivos = 0;
                // Declara ou atualiza os dados usados por este trecho: let pacientes = 0;
                let pacientes = 0;
                // Declara ou atualiza os dados usados por este trecho: let pacientesAtivos = 0;
                let pacientesAtivos = 0;
                // Declara ou atualiza os dados usados por este trecho: let admins = 0;
                let admins = 0;

                // Continua a instrução iniciada nas linhas anteriores: allUsers.forEach((u) => {
                allUsers.forEach((u) => {
                    // Declara ou atualiza os dados usados por este trecho: const perfilCode = Number(u.tipo_perfil);
                    const perfilCode = Number(u.tipo_perfil);
                    // Declara ou atualiza os dados usados por este trecho: const isActive = u.status === 0;
                    const isActive = u.status === 0;

                    // Controla este caminho condicional: if (perfilCode === 0) {
                    if (perfilCode === 0) {
                        // Atribui o valor calculado a partir desta expressão: pacientes += 1;
                        pacientes += 1;
                        // Controla este caminho condicional: if (isActive) pacientesAtivos += 1;
                        if (isActive) pacientesAtivos += 1;
                    // Continua a instrução iniciada nas linhas anteriores: } else if (perfilCode === 1) {
                    } else if (perfilCode === 1) {
                        // Atribui o valor calculado a partir desta expressão: fisios += 1;
                        fisios += 1;
                        // Controla este caminho condicional: if (isActive) fisiosAtivos += 1;
                        if (isActive) fisiosAtivos += 1;
                    // Continua a instrução iniciada nas linhas anteriores: } else if (perfilCode === 2) {
                    } else if (perfilCode === 2) {
                        // Atribui o valor calculado a partir desta expressão: admins += 1;
                        admins += 1;
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                });

                // Continua a instrução iniciada nas linhas anteriores: setStats({
                setStats({
                    // Continua a instrução iniciada nas linhas anteriores: totalUsuarios: allUsers.length,
                    totalUsuarios: allUsers.length,
                    // Continua a instrução iniciada nas linhas anteriores: fisiosTotal: fisios,
                    fisiosTotal: fisios,
                    // Continua a instrução iniciada nas linhas anteriores: fisiosAtivos: fisiosAtivos,
                    fisiosAtivos: fisiosAtivos,
                    // Continua a instrução iniciada nas linhas anteriores: pacientesTotal: pacientes,
                    pacientesTotal: pacientes,
                    // Continua a instrução iniciada nas linhas anteriores: pacientesAtivos: pacientesAtivos,
                    pacientesAtivos: pacientesAtivos,
                    // Continua a instrução iniciada nas linhas anteriores: adminsTotal: admins,
                    adminsTotal: admins,
                // Fecha a estrutura aberta nas linhas anteriores.
                });
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Se falhar a verificação de sessão, redireciona ao login
            // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
            const session = await getSession();
            // Controla este caminho condicional: if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
            if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
                // Continua a instrução iniciada nas linhas anteriores: navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
            setLoading(false);
            // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
            setRefreshing(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [navigation, route]);
    }, [navigation, route]);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(
    useFocusEffect(
        // Continua a instrução iniciada nas linhas anteriores: useCallback(() => {
        useCallback(() => {
            // Continua a instrução iniciada nas linhas anteriores: loadData();
            loadData();
        // Continua a instrução iniciada nas linhas anteriores: }, [loadData])
        }, [loadData])
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Declara ou atualiza os dados usados por este trecho: const onRefresh = () => {
    const onRefresh = () => {
        // Continua a instrução iniciada nas linhas anteriores: setRefreshing(true);
        setRefreshing(true);
        // Continua a instrução iniciada nas linhas anteriores: loadData();
        loadData();
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const handleLogout = () => {
    const handleLogout = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Sair da conta', 'Deseja realmente sair da área administrativa?', [
        Alert.alert('Sair da conta', 'Deseja realmente sair da área administrativa?', [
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
                        // Continua a instrução iniciada nas linhas anteriores: setLoggingOut(true);
                        setLoggingOut(true);
                        // Aguarda a conclusão da operação assíncrona: await logout();
                        await logout();
                        // Continua a instrução iniciada nas linhas anteriores: navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                    // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                    } catch (error) {
                        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível sair', error.message || 'Tente novamente.');
                        Alert.alert('Não foi possível sair', error.message || 'Tente novamente.');
                    // Continua a instrução iniciada nas linhas anteriores: } finally {
                    } finally {
                        // Continua a instrução iniciada nas linhas anteriores: setLoggingOut(false);
                        setLoggingOut(false);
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

    // Controla este caminho condicional: if (loading && !refreshing) {
    if (loading && !refreshing) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.loading}>
                <ActivityIndicator color="#146BE8" size="large" />
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (!authorized) return null;
    if (!authorized) return null;

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#146BE8']} />}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <AppLogo style={styles.logo} />
                    <View style={styles.badge}>
                        <Feather name="shield" size={14} color="#075FC5" />
                        <Text style={styles.badgeText}>Administrador</Text>
                    </View>
                </View>

                {/* Saudação */}
                <Text style={styles.eyebrow}>PAINEL DE CONTROLE GERAL</Text>
                <Text style={styles.title}>Olá, {account.name.split(/\s+/)[0]}</Text>
                <Text style={styles.subtitle}>Gerencie toda a infraestrutura e acessos da plataforma.</Text>

                {/* Grid de Métricas Principais */}
                <View style={styles.metricsGrid}>
                    <View style={styles.metricCard}>
                        <View style={[styles.metricIconBox, { backgroundColor: '#E4F0FF' }]}>
                            <Feather name="users" size={18} color="#075FC5" />
                        </View>
                        <Text style={styles.metricNumber}>{stats.totalUsuarios}</Text>
                        <Text style={styles.metricLabel}>Total Usuários</Text>
                    </View>

                    <View style={styles.metricCard}>
                        <View style={[styles.metricIconBox, { backgroundColor: '#E0F2FE' }]}>
                            <Feather name="user-check" size={18} color="#0284C7" />
                        </View>
                        <Text style={styles.metricNumber}>{stats.fisiosTotal}</Text>
                        <Text style={styles.metricLabel}>Fisioterapeutas</Text>
                    </View>

                    <View style={styles.metricCard}>
                        <View style={[styles.metricIconBox, { backgroundColor: '#DCFCE7' }]}>
                            <Feather name="activity" size={18} color="#15803D" />
                        </View>
                        <Text style={styles.metricNumber}>{stats.pacientesTotal}</Text>
                        <Text style={styles.metricLabel}>Pacientes</Text>
                    </View>

                    <View style={styles.metricCard}>
                        <View style={[styles.metricIconBox, { backgroundColor: '#F3E8FF' }]}>
                            <Feather name="shield" size={18} color="#7E22CE" />
                        </View>
                        <Text style={styles.metricNumber}>{stats.adminsTotal}</Text>
                        <Text style={styles.metricLabel}>Administradores</Text>
                    </View>
                </View>

                {/* Módulos Administrativos Principais */}
                <Text style={styles.sectionTitle}>Módulos Administrativos</Text>

                <TouchableOpacity
                    accessibilityRole="button"
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('AdminFisioterapeutas')}
                    style={styles.moduleCard}
                >
                    <View style={[styles.moduleIconBox, { backgroundColor: '#E4F0FF' }]}>
                        <Feather name="user-check" size={24} color="#075FC5" />
                    </View>
                    <View style={styles.moduleContent}>
                        <View style={styles.moduleHeaderRow}>
                            <Text style={styles.moduleTitle}>Fisioterapeutas</Text>
                            <View style={styles.moduleCountBadge}>
                                <Text style={styles.moduleCountText}>{stats.fisiosTotal}</Text>
                            </View>
                        </View>
                        <Text style={styles.moduleDescription}>
                            Cadastrar, editar dados, alterar credenciais e controlar status dos profissionais.
                        </Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#94A3B8" />
                </TouchableOpacity>

                <TouchableOpacity
                    accessibilityRole="button"
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('AdminUsuarios')}
                    style={styles.moduleCard}
                >
                    <View style={[styles.moduleIconBox, { backgroundColor: '#DCFCE7' }]}>
                        <Feather name="users" size={24} color="#15803D" />
                    </View>
                    <View style={styles.moduleContent}>
                        <View style={styles.moduleHeaderRow}>
                            <Text style={styles.moduleTitle}>Diretório de Usuários</Text>
                            <View style={[styles.moduleCountBadge, { backgroundColor: '#DCFCE7' }]}>
                                <Text style={[styles.moduleCountText, { color: '#15803D' }]}>
                                    {stats.totalUsuarios}
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.moduleDescription}>
                            Visualizar todos os perfis cadastrados, filtrar por papel e ativar/inativar acessos.
                        </Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#94A3B8" />
                </TouchableOpacity>

                <TouchableOpacity
                    accessibilityRole="button"
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('AdminAdministradores')}
                    style={styles.moduleCard}
                >
                    <View style={[styles.moduleIconBox, { backgroundColor: '#F3E8FF' }]}>
                        <Feather name="shield" size={24} color="#7E22CE" />
                    </View>
                    <View style={styles.moduleContent}>
                        <View style={styles.moduleHeaderRow}>
                            <Text style={styles.moduleTitle}>Administradores</Text>
                            <View style={[styles.moduleCountBadge, { backgroundColor: '#F3E8FF' }]}>
                                <Text style={[styles.moduleCountText, { color: '#7E22CE' }]}>
                                    {stats.adminsTotal}
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.moduleDescription}>
                            Gerenciar membros com privilégio total de gestão e suporte do sistema Mova.
                        </Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#94A3B8" />
                </TouchableOpacity>

                {/* Seção Minha Conta & Sistema */}
                <Text style={styles.sectionTitle}>Minha Conta & Preferências</Text>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('EditarPerfil')}
                    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                >
                    <Feather name="user" size={20} color="#146BE8" />
                    <Text style={styles.actionText}>Editar meu perfil</Text>
                    <Feather name="chevron-right" size={20} color="#64748B" />
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('AlterarSenha')}
                    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                >
                    <Feather name="lock" size={20} color="#146BE8" />
                    <Text style={styles.actionText}>Alterar minha senha</Text>
                    <Feather name="chevron-right" size={20} color="#64748B" />
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('Acessibilidade')}
                    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                >
                    <Feather name="eye" size={20} color="#146BE8" />
                    <Text style={styles.actionText}>Acessibilidade e exibição</Text>
                    <Feather name="chevron-right" size={20} color="#64748B" />
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('AjudaSuporte')}
                    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                >
                    <Feather name="help-circle" size={20} color="#146BE8" />
                    <Text style={styles.actionText}>Ajuda e suporte</Text>
                    <Feather name="chevron-right" size={20} color="#64748B" />
                </Pressable>

                {/* Sair */}
                <Pressable
                    accessibilityRole="button"
                    disabled={loggingOut}
                    onPress={handleLogout}
                    style={({ pressed }) => [styles.logout, pressed && styles.pressed]}
                >
                    {loggingOut ? <ActivityIndicator color="#B42318" /> : <Feather name="log-out" size={20} color="#B42318" />}
                    <Text style={styles.logoutText}>Sair da conta</Text>
                </Pressable>
            </ScrollView>

            {/* Menu inferior persistente de Administrador */}
            <MenuAdministrador activeTab="Home" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    // Continua a instrução iniciada nas linhas anteriores: loading: { flex: 1, backgroundColor: '#F6F9FD', justifyContent: 'center' },
    loading: { flex: 1, backgroundColor: '#F6F9FD', justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
    content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
    // Continua a instrução iniciada nas linhas anteriores: header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
    // Continua a instrução iniciada nas linhas anteriores: logo: { width: 96, height: 36 },
    logo: { width: 96, height: 36 },
    // Continua a instrução iniciada nas linhas anteriores: badge: {
    badge: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F0FF',
        backgroundColor: '#E4F0FF',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 7,
        paddingVertical: 7,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: badgeText: { fontSize: 12, fontWeight: '700', color: '#075FC5' },
    badgeText: { fontSize: 12, fontWeight: '700', color: '#075FC5' },
    // Continua a instrução iniciada nas linhas anteriores: eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    // Continua a instrução iniciada nas linhas anteriores: title: { color: '#101E36', fontSize: 28, fontWeight: '800', marginTop: 6 },
    title: { color: '#101E36', fontSize: 28, fontWeight: '800', marginTop: 6 },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: { color: '#64748B', fontSize: 14, marginTop: 4, marginBottom: 20 },
    subtitle: { color: '#64748B', fontSize: 14, marginTop: 4, marginBottom: 20 },
    // Continua a instrução iniciada nas linhas anteriores: metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 26 },
    metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 26 },
    // Continua a instrução iniciada nas linhas anteriores: metricCard: {
    metricCard: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: minWidth: '46%',
        minWidth: '46%',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: padding: 14,
        padding: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: metricIconBox: {
    metricIconBox: {
        // Continua a instrução iniciada nas linhas anteriores: width: 36,
        width: 36,
        // Continua a instrução iniciada nas linhas anteriores: height: 36,
        height: 36,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: metricNumber: { fontSize: 22, fontWeight: '800', color: '#101E36' },
    metricNumber: { fontSize: 22, fontWeight: '800', color: '#101E36' },
    // Continua a instrução iniciada nas linhas anteriores: metricLabel: { fontSize: 12, color: '#64748B', fontWeight: '600', marginTop: 2 },
    metricLabel: { fontSize: 12, color: '#64748B', fontWeight: '600', marginTop: 2 },
    // Continua a instrução iniciada nas linhas anteriores: sectionTitle: { color: '#101E36', fontSize: 18, fontWeight: '800', marginTop: 8, marginBottom: 14 },
    sectionTitle: { color: '#101E36', fontSize: 18, fontWeight: '800', marginTop: 8, marginBottom: 14 },
    // Continua a instrução iniciada nas linhas anteriores: moduleCard: {
    moduleCard: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: padding: 16,
        padding: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: gap: 14,
        gap: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: moduleIconBox: {
    moduleIconBox: {
        // Continua a instrução iniciada nas linhas anteriores: width: 50,
        width: 50,
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: moduleContent: { flex: 1 },
    moduleContent: { flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: moduleHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom:
    moduleHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
    // Continua a instrução iniciada nas linhas anteriores: moduleTitle: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    moduleTitle: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    // Continua a instrução iniciada nas linhas anteriores: moduleCountBadge: {
    moduleCountBadge: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F0FF',
        backgroundColor: '#E4F0FF',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 8,
        paddingHorizontal: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 2,
        paddingVertical: 2,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: moduleCountText: { fontSize: 11, fontWeight: '700', color: '#075FC5' },
    moduleCountText: { fontSize: 11, fontWeight: '700', color: '#075FC5' },
    // Continua a instrução iniciada nas linhas anteriores: moduleDescription: { fontSize: 13, color: '#64748B', lineHeight: 18 },
    moduleDescription: { fontSize: 13, color: '#64748B', lineHeight: 18 },
    // Continua a instrução iniciada nas linhas anteriores: action: {
    action: {
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 58,
        minHeight: 58,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 14,
        gap: 14,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: actionText: { flex: 1, color: '#1E293B', fontSize: 15, fontWeight: '600' },
    actionText: { flex: 1, color: '#1E293B', fontSize: 15, fontWeight: '600' },
    // Continua a instrução iniciada nas linhas anteriores: pressed: { opacity: 0.7 },
    pressed: { opacity: 0.7 },
    // Continua a instrução iniciada nas linhas anteriores: logout: {
    logout: {
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 54,
        minHeight: 54,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FEECEB',
        backgroundColor: '#FEECEB',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 18,
        marginTop: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: logoutText: { color: '#B42318', fontSize: 15, fontWeight: '700' },
    logoutText: { color: '#B42318', fontSize: 15, fontWeight: '700' },
// Fecha a estrutura aberta nas linhas anteriores.
});
