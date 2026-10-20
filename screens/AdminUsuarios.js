import { Text, TextInput } from '../components/AccessibleText';
import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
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
import { deleteUser, listAllUsersAdm, updateUserStatus } from '../services/administrador/usuarios';

const FILTER_PERFIS = ['Todos', 'Pacientes', 'Fisioterapeutas', 'Administradores'];
const FILTER_STATUS = ['Todos', 'Ativos', 'Inativos'];

function formatCpf(val) {
    const digits = String(val || '').replace(/\D/g, '');
    if (digits.length !== 11) return val || '—';
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function formatDate(val) {
    if (!val) return '—';
    try {
        const d = new Date(val);
        if (isNaN(d.getTime())) return String(val).slice(0, 10);
        return d.toLocaleDateString('pt-BR');
    } catch {
        return String(val).slice(0, 10);
    }
}

export default function AdminUsuarios({ navigation }) {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [perfilFilter, setPerfilFilter] = useState('Todos');
    const [statusFilter, setStatusFilter] = useState('Todos');
    const [actionLoadingId, setActionLoadingId] = useState(null);

    const loadData = useCallback(async () => {
        try {
            const data = await listAllUsersAdm();
            setUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os usuários.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [loadData])
    );

    const onRefresh = () => {
        setRefreshing(true);
        loadData();
    };

    const handleToggleStatus = (user) => {
        const isCurrentlyActive = user.status === 0;
        const newStatus = isCurrentlyActive ? 1 : 0;
        const actionLabel = isCurrentlyActive ? 'inativar' : 'ativar';

        Alert.alert(
            `${isCurrentlyActive ? 'Inativar' : 'Ativar'} Usuário`,
            `Deseja realmente ${actionLabel} ${user.nome}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Confirmar',
                    onPress: async () => {
                        try {
                            setActionLoadingId(user.id_usuario);
                            await updateUserStatus(user.id_usuario, newStatus);
                            await loadData();
                        } catch (error) {
                            Alert.alert('Falha na alteração', error.message || 'Não foi possível alterar o status.');
                        } finally {
                            setActionLoadingId(null);
                        }
                    },
                },
            ]
        );
    };

    const handleDelete = (user) => {
        Alert.alert(
            'Desativar/Excluir Usuário',
            `Deseja realmente desativar ou excluir a conta de ${user.nome}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir/Desativar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setActionLoadingId(user.id_usuario);
                            await deleteUser(user.id_usuario);
                            Alert.alert('Sucesso', 'Usuário desativado com sucesso.');
                            await loadData();
                        } catch (error) {
                            Alert.alert('Erro', error.message || 'Não foi possível concluir a ação.');
                        } finally {
                            setActionLoadingId(null);
                        }
                    },
                },
            ]
        );
    };

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();

        return users.filter((u) => {
            const perfilCode = Number(u.tipo_perfil);

            // Filter profile
            if (perfilFilter === 'Pacientes' && perfilCode !== 0) return false;
            if (perfilFilter === 'Fisioterapeutas' && perfilCode !== 1) return false;
            if (perfilFilter === 'Administradores' && perfilCode !== 2) return false;

            // Filter status
            if (statusFilter === 'Ativos' && u.status !== 0) return false;
            if (statusFilter === 'Inativos' && u.status !== 1) return false;

            // Search query
            if (!query) return true;

            const name = String(u.nome || '').toLowerCase();
            const email = String(u.email || '').toLowerCase();
            const cpf = String(u.cpf || '').replace(/\D/g, '');

            return name.includes(query) || email.includes(query) || cpf.includes(query);
        });
    }, [users, search, perfilFilter, statusFilter]);

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            <View style={styles.header}>
                <AppLogo style={styles.logo} />
                <View style={styles.totalBadge}>
                    <Text style={styles.totalBadgeText}>{users.length} usuários</Text>
                </View>
            </View>

            <View style={styles.topSection}>
                <Text style={styles.eyebrow}>CONTROLE DE ACESSO</Text>
                <Text style={styles.title}>Todos os Usuários</Text>
                <Text style={styles.subtitle}>Visão geral dos perfis cadastrados no sistema.</Text>

                <View style={styles.searchContainer}>
                    <Feather name="search" size={18} color="#94A3B8" style={styles.searchIcon} />
                    <TextInput
                        autoCapitalize="none"
                        onChangeText={setSearch}
                        placeholder="Buscar por nome, CPF ou e-mail..."
                        placeholderTextColor="#94A3B8"
                        style={styles.searchInput}
                        value={search}
                    />
                    {!!search && (
                        <Pressable onPress={() => setSearch('')} style={styles.clearSearch}>
                            <Feather name="x" size={16} color="#64748B" />
                        </Pressable>
                    )}
                </View>

                {/* Filtro de Perfis */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
                    <View style={styles.filtersRow}>
                        {FILTER_PERFIS.map((f) => {
                            const isSelected = perfilFilter === f;
                            return (
                                <TouchableOpacity
                                    key={f}
                                    onPress={() => setPerfilFilter(f)}
                                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                                >
                                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                                        {f}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </ScrollView>

                {/* Filtro de Status */}
                <View style={[styles.filtersRow, { marginTop: 8 }]}>
                    {FILTER_STATUS.map((f) => {
                        const isSelected = statusFilter === f;
                        return (
                            <TouchableOpacity
                                key={f}
                                onPress={() => setStatusFilter(f)}
                                style={[styles.filterStatusChip, isSelected && styles.filterStatusChipActive]}
                            >
                                <Text style={[styles.filterStatusChipText, isSelected && styles.filterStatusChipTextActive]}>
                                    {f}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.listContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#146BE8']} />}
                showsVerticalScrollIndicator={false}
            >
                {loading && !refreshing ? (
                    <View style={styles.emptyContainer}>
                        <ActivityIndicator color="#146BE8" size="large" />
                        <Text style={styles.loadingText}>Carregando usuários...</Text>
                    </View>
                ) : filtered.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather name="users" size={48} color="#CBD5E1" />
                        <Text style={styles.emptyTitle}>Nenhum usuário encontrado</Text>
                        <Text style={styles.emptySubtitle}>Ajuste os filtros de pesquisa para visualizar outros cadastros.</Text>
                    </View>
                ) : (
                    filtered.map((item) => {
                        const isActive = item.status === 0;
                        const isBusy = actionLoadingId === item.id_usuario;
                        const perfilCode = Number(item.tipo_perfil);

                        let perfilLabel = 'Paciente';
                        let perfilBadgeStyle = styles.badgePaciente;
                        let perfilTextStyle = styles.badgeTextPaciente;

                        if (perfilCode === 1) {
                            perfilLabel = 'Fisioterapeuta';
                            perfilBadgeStyle = styles.badgeFisio;
                            perfilTextStyle = styles.badgeTextFisio;
                        } else if (perfilCode === 2) {
                            perfilLabel = 'Administrador';
                            perfilBadgeStyle = styles.badgeAdmin;
                            perfilTextStyle = styles.badgeTextAdmin;
                        }

                        const initials = String(item.nome || 'U')
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((p) => p[0])
                            .join('')
                            .toUpperCase();

                        return (
                            <View key={item.id_usuario} style={styles.card}>
                                <View style={styles.cardHeader}>
                                    <View style={styles.avatar}>
                                        <Text style={styles.avatarText}>{initials}</Text>
                                    </View>
                                    <View style={styles.cardInfo}>
                                        <Text style={styles.cardName}>{item.nome}</Text>
                                        <View style={styles.tagsRow}>
                                            <View style={[styles.badge, perfilBadgeStyle]}>
                                                <Text style={[styles.badgeText, perfilTextStyle]}>{perfilLabel}</Text>
                                            </View>
                                            <View
                                                style={[
                                                    styles.badge,
                                                    isActive ? styles.badgeActive : styles.badgeInactive,
                                                ]}
                                            >
                                                <Text
                                                    style={[
                                                        styles.badgeText,
                                                        isActive ? styles.badgeTextActive : styles.badgeTextInactive,
                                                    ]}
                                                >
                                                    {isActive ? 'Ativo' : 'Inativo'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                <View style={styles.cardDetails}>
                                    <Text style={styles.detailRow}>
                                        <Feather name="mail" size={13} color="#64748B" /> {item.email || '—'}
                                    </Text>
                                    <Text style={styles.detailRow}>
                                        <Feather name="credit-card" size={13} color="#64748B" /> CPF: {formatCpf(item.cpf)}
                                    </Text>
                                    {!!item.data_cadastro && (
                                        <Text style={styles.detailRow}>
                                            <Feather name="calendar" size={13} color="#64748B" /> Cadastro: {formatDate(item.data_cadastro)}
                                        </Text>
                                    )}
                                </View>

                                <View style={styles.cardActions}>
                                    <TouchableOpacity
                                        accessibilityRole="button"
                                        disabled={isBusy}
                                        onPress={() => handleToggleStatus(item)}
                                        style={[
                                            styles.actionBtnStatus,
                                            isActive ? styles.actionBtnInactivate : styles.actionBtnActivate,
                                        ]}
                                    >
                                        {isBusy ? (
                                            <ActivityIndicator size="small" color={isActive ? '#B42318' : '#15803D'} />
                                        ) : (
                                            <>
                                                <Feather
                                                    name={isActive ? 'user-x' : 'user-check'}
                                                    size={15}
                                                    color={isActive ? '#B42318' : '#15803D'}
                                                />
                                                <Text
                                                    style={[
                                                        styles.actionBtnStatusText,
                                                        isActive ? styles.actionBtnInactivateText : styles.actionBtnActivateText,
                                                    ]}
                                                >
                                                    {isActive ? 'Inativar Usuário' : 'Ativar Usuário'}
                                                </Text>
                                            </>
                                        )}
                                    </TouchableOpacity>

                                    {perfilCode !== 2 && (
                                        <TouchableOpacity
                                            accessibilityRole="button"
                                            disabled={isBusy}
                                            onPress={() => handleDelete(item)}
                                            style={styles.actionBtnDelete}
                                        >
                                            <Feather name="trash-2" size={15} color="#B42318" />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        );
                    })
                )}
            </ScrollView>

            <MenuAdministrador activeTab="Usuarios" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 8,
    },
    logo: { width: 92, height: 34 },
    totalBadge: {
        backgroundColor: '#E4F0FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    totalBadgeText: { color: '#075FC5', fontSize: 12, fontWeight: '700' },
    topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 12 },
    eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    title: { color: '#101E36', fontSize: 26, fontWeight: '800', marginTop: 4 },
    subtitle: { color: '#64748B', fontSize: 14, marginTop: 4, marginBottom: 16 },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        paddingHorizontal: 14,
        height: 48,
        marginBottom: 12,
    },
    searchIcon: { marginRight: 8 },
    searchInput: { flex: 1, color: '#101E36', fontSize: 14 },
    clearSearch: { padding: 4 },
    filtersScroll: { marginBottom: 4 },
    filtersRow: { flexDirection: 'row', gap: 8 },
    filterChip: {
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    filterChipActive: { backgroundColor: '#1363DF', borderColor: '#1363DF' },
    filterChipText: { color: '#64748B', fontSize: 13, fontWeight: '600' },
    filterChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    filterStatusChip: {
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 14,
        backgroundColor: '#F1F5F9',
    },
    filterStatusChipActive: { backgroundColor: '#334155' },
    filterStatusChipText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
    filterStatusChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    listContent: { paddingHorizontal: 20, paddingBottom: 24 },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 14,
    },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    avatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: { color: '#334155', fontSize: 16, fontWeight: '800' },
    cardInfo: { flex: 1 },
    cardName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    badgeText: { fontSize: 11, fontWeight: '700' },
    badgePaciente: { backgroundColor: '#E0F2FE' },
    badgeTextPaciente: { color: '#0369A1' },
    badgeFisio: { backgroundColor: '#E4F0FF' },
    badgeTextFisio: { color: '#075FC5' },
    badgeAdmin: { backgroundColor: '#F3E8FF' },
    badgeTextAdmin: { color: '#7E22CE' },
    badgeActive: { backgroundColor: '#DCFCE7' },
    badgeTextActive: { color: '#15803D' },
    badgeInactive: { backgroundColor: '#FEE2E2' },
    badgeTextInactive: { color: '#B91C1C' },
    cardDetails: { marginTop: 10, gap: 4, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
    detailRow: { color: '#64748B', fontSize: 13 },
    cardActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 14,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    actionBtnStatus: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 10,
        borderRadius: 10,
    },
    actionBtnActivate: { backgroundColor: '#DCFCE7' },
    actionBtnInactivate: { backgroundColor: '#FEE2E2' },
    actionBtnStatusText: { fontSize: 13, fontWeight: '700' },
    actionBtnActivateText: { color: '#15803D' },
    actionBtnInactivateText: { color: '#B42318' },
    actionBtnDelete: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        backgroundColor: '#FEECEB',
    },
    emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 48 },
    emptyTitle: { fontSize: 16, fontWeight: '700', color: '#101E36', marginTop: 16 },
    emptySubtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 6, paddingHorizontal: 32 },
    loadingText: { color: '#64748B', fontSize: 14, marginTop: 12 },
});
