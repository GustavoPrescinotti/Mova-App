import { Text } from '../components/AccessibleText';
import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import MenuAdministrador from '../components/MenuAdministrador/MenuAdministrador';
import { listAllUsersAdm } from '../services/administrador/usuarios';
import { logout } from '../services/usuario/logout';
import { getSession } from '../services/usuario/usuarioStorage';

export default function DashboardAdministrador({ navigation, route }) {
    const [account, setAccount] = useState({ name: route?.params?.nome || '', email: '' });
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [authorized, setAuthorized] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const [stats, setStats] = useState({
        totalUsuarios: 0,
        fisiosTotal: 0,
        fisiosAtivos: 0,
        pacientesTotal: 0,
        pacientesAtivos: 0,
        adminsTotal: 0,
    });

    const loadData = useCallback(async () => {
        try {
            const [session, allUsers] = await Promise.all([getSession(), listAllUsersAdm()]);

            if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
                navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                return;
            }

            setAccount({
                name: session.user?.name || route?.params?.nome || 'Administrador',
                email: session.user?.email || '',
            });
            setAuthorized(true);

            if (Array.isArray(allUsers)) {
                let fisios = 0;
                let fisiosAtivos = 0;
                let pacientes = 0;
                let pacientesAtivos = 0;
                let admins = 0;

                allUsers.forEach((u) => {
                    const perfilCode = Number(u.tipo_perfil);
                    const isActive = u.status === 0;

                    if (perfilCode === 0) {
                        pacientes += 1;
                        if (isActive) pacientesAtivos += 1;
                    } else if (perfilCode === 1) {
                        fisios += 1;
                        if (isActive) fisiosAtivos += 1;
                    } else if (perfilCode === 2) {
                        admins += 1;
                    }
                });

                setStats({
                    totalUsuarios: allUsers.length,
                    fisiosTotal: fisios,
                    fisiosAtivos: fisiosAtivos,
                    pacientesTotal: pacientes,
                    pacientesAtivos: pacientesAtivos,
                    adminsTotal: admins,
                });
            }
        } catch {
            // Se falhar a verificação de sessão, redireciona ao login
            const session = await getSession();
            if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
                navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [navigation, route]);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [loadData])
    );

    const onRefresh = () => {
        setRefreshing(true);
        loadData();
    };

    const handleLogout = () => {
        Alert.alert('Sair da conta', 'Deseja realmente sair da área administrativa?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Sair',
                style: 'destructive',
                onPress: async () => {
                    try {
                        setLoggingOut(true);
                        await logout();
                        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                    } catch (error) {
                        Alert.alert('Não foi possível sair', error.message || 'Tente novamente.');
                    } finally {
                        setLoggingOut(false);
                    }
                },
            },
        ]);
    };

    if (loading && !refreshing) {
        return (
            <SafeAreaView style={styles.loading}>
                <ActivityIndicator color="#146BE8" size="large" />
            </SafeAreaView>
        );
    }

    if (!authorized) return null;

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
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    loading: { flex: 1, backgroundColor: '#F6F9FD', justifyContent: 'center' },
    content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
    logo: { width: 96, height: 36 },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#E4F0FF',
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 18,
    },
    badgeText: { fontSize: 12, fontWeight: '700', color: '#075FC5' },
    eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    title: { color: '#101E36', fontSize: 28, fontWeight: '800', marginTop: 6 },
    subtitle: { color: '#64748B', fontSize: 14, marginTop: 4, marginBottom: 20 },
    metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 26 },
    metricCard: {
        flex: 1,
        minWidth: '46%',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    metricIconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    metricNumber: { fontSize: 22, fontWeight: '800', color: '#101E36' },
    metricLabel: { fontSize: 12, color: '#64748B', fontWeight: '600', marginTop: 2 },
    sectionTitle: { color: '#101E36', fontSize: 18, fontWeight: '800', marginTop: 8, marginBottom: 14 },
    moduleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 12,
        gap: 14,
    },
    moduleIconBox: {
        width: 50,
        height: 50,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    moduleContent: { flex: 1 },
    moduleHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
    moduleTitle: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    moduleCountBadge: {
        backgroundColor: '#E4F0FF',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
    },
    moduleCountText: { fontSize: 11, fontWeight: '700', color: '#075FC5' },
    moduleDescription: { fontSize: 13, color: '#64748B', lineHeight: 18 },
    action: {
        minHeight: 58,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        paddingHorizontal: 16,
        marginBottom: 10,
    },
    actionText: { flex: 1, color: '#1E293B', fontSize: 15, fontWeight: '600' },
    pressed: { opacity: 0.7 },
    logout: {
        minHeight: 54,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        borderRadius: 14,
        backgroundColor: '#FEECEB',
        marginTop: 18,
    },
    logoutText: { color: '#B42318', fontSize: 15, fontWeight: '700' },
});
