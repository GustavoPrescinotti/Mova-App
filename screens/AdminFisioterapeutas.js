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
import {
    deletePhysiotherapist,
    updatePhysiotherapistStatus,
} from '../services/administrador/fisioterapeutas';
import { listAllUsersAdm } from '../services/administrador/usuarios';

const FILTER_STATUS = ['Todos', 'Ativos', 'Inativos'];

function formatCpf(val) {
    const digits = String(val || '').replace(/\D/g, '');
    if (digits.length !== 11) return val || '—';
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export default function AdminFisioterapeutas({ navigation }) {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('Todos');
    const [actionLoadingId, setActionLoadingId] = useState(null);

    const loadData = useCallback(async () => {
        try {
            const data = await listAllUsersAdm();
            setUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os fisioterapeutas.');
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

    const handleToggleStatus = (fisio) => {
        const isCurrentlyActive = fisio.status === 0;
        const newStatus = isCurrentlyActive ? 1 : 0;
        const actionLabel = isCurrentlyActive ? 'inativar' : 'ativar';

        Alert.alert(
            `${isCurrentlyActive ? 'Inativar' : 'Ativar'} Fisioterapeuta`,
            `Deseja realmente ${actionLabel} ${fisio.nome}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Confirmar',
                    onPress: async () => {
                        try {
                            setActionLoadingId(fisio.id_usuario);
                            await updatePhysiotherapistStatus(fisio.id_usuario, newStatus);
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

    const handleDelete = (fisio) => {
        Alert.alert(
            'Excluir Fisioterapeuta',
            `Deseja realmente excluir permanentemente ${fisio.nome}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setActionLoadingId(fisio.id_usuario);
                            await deletePhysiotherapist(fisio.id_usuario);
                            Alert.alert('Sucesso', 'Fisioterapeuta excluído com sucesso.');
                            await loadData();
                        } catch (error) {
                            Alert.alert('Não foi possível excluir', error.message || 'Tente inativar o profissional caso ele possua registros.');
                        } finally {
                            setActionLoadingId(null);
                        }
                    },
                },
            ]
        );
    };

    const fisioterapeutas = useMemo(() => {
        return users.filter((u) => {
            const perfil = String(u.tipo_perfil ?? '').toLowerCase();
            return Number(perfil) === 1 || perfil.includes('fisio');
        });
    }, [users]);

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return fisioterapeutas.filter((f) => {
            const matchesStatus =
                statusFilter === 'Todos' ||
                (statusFilter === 'Ativos' && f.status === 0) ||
                (statusFilter === 'Inativos' && f.status === 1);

            if (!matchesStatus) return false;

            if (!query) return true;

            const name = String(f.nome || '').toLowerCase();
            const email = String(f.email || '').toLowerCase();
            const crefito = String(f.crefito || '').toLowerCase();
            const cpf = String(f.cpf || '').replace(/\D/g, '');

            return (
                name.includes(query) ||
                email.includes(query) ||
                crefito.includes(query) ||
                cpf.includes(query)
            );
        });
    }, [fisioterapeutas, search, statusFilter]);

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            <View style={styles.header}>
                <AppLogo style={styles.logo} />
                <TouchableOpacity
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('CadastrarFisioterapeuta')}
                    style={styles.newButton}
                >
                    <Feather name="plus" size={18} color="#FFFFFF" />
                    <Text style={styles.newButtonText}>Novo</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.topSection}>
                <Text style={styles.eyebrow}>GESTÃO PROFISSIONAL</Text>
                <Text style={styles.title}>Fisioterapeutas</Text>
                <Text style={styles.subtitle}>
                    {fisioterapeutas.length} fisioterapeuta{fisioterapeutas.length === 1 ? '' : 's'} cadastrado{fisioterapeutas.length === 1 ? '' : 's'}
                </Text>

                <View style={styles.searchContainer}>
                    <Feather name="search" size={18} color="#94A3B8" style={styles.searchIcon} />
                    <TextInput
                        autoCapitalize="none"
                        onChangeText={setSearch}
                        placeholder="Buscar por nome, CPF ou CREFITO..."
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

                <View style={styles.filtersRow}>
                    {FILTER_STATUS.map((f) => {
                        const isSelected = statusFilter === f;
                        return (
                            <TouchableOpacity
                                key={f}
                                onPress={() => setStatusFilter(f)}
                                style={[styles.filterChip, isSelected && styles.filterChipActive]}
                            >
                                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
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
                        <Text style={styles.loadingText}>Carregando fisioterapeutas...</Text>
                    </View>
                ) : filtered.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather name="users" size={48} color="#CBD5E1" />
                        <Text style={styles.emptyTitle}>Nenhum fisioterapeuta encontrado</Text>
                        <Text style={styles.emptySubtitle}>
                            {search || statusFilter !== 'Todos'
                                ? 'Tente mudar os filtros ou o termo de busca.'
                                : 'Cadastre o primeiro fisioterapeuta no botão acima.'}
                        </Text>
                    </View>
                ) : (
                    filtered.map((item) => {
                        const isActive = item.status === 0;
                        const isBusy = actionLoadingId === item.id_usuario;
                        const initials = String(item.nome || 'F')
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
                                            {!!item.crefito && (
                                                <View style={styles.crefitoBadge}>
                                                    <Text style={styles.crefitoText}>CREFITO: {item.crefito}</Text>
                                                </View>
                                            )}
                                            <View
                                                style={[
                                                    styles.statusBadge,
                                                    isActive ? styles.statusBadgeActive : styles.statusBadgeInactive,
                                                ]}
                                            >
                                                <Text
                                                    style={[
                                                        styles.statusText,
                                                        isActive ? styles.statusTextActive : styles.statusTextInactive,
                                                    ]}
                                                >
                                                    {isActive ? 'Ativo' : 'Inativo'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                {!!item.especialidade && (
                                    <Text style={styles.especialidadeText}>
                                        <Feather name="bookmark" size={13} color="#64748B" /> {item.especialidade}
                                    </Text>
                                )}

                                <View style={styles.cardDetails}>
                                    <Text style={styles.detailRow}>
                                        <Feather name="mail" size={13} color="#64748B" /> {item.email || '—'}
                                    </Text>
                                    <Text style={styles.detailRow}>
                                        <Feather name="credit-card" size={13} color="#64748B" /> CPF: {formatCpf(item.cpf)}
                                    </Text>
                                </View>

                                <View style={styles.cardActions}>
                                    <TouchableOpacity
                                        accessibilityRole="button"
                                        disabled={isBusy}
                                        onPress={() => navigation.navigate('EditarFisioterapeuta', { fisioterapeuta: item })}
                                        style={styles.actionBtnEdit}
                                    >
                                        <Feather name="edit-2" size={15} color="#075FC5" />
                                        <Text style={styles.actionBtnEditText}>Editar</Text>
                                    </TouchableOpacity>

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
                                                    {isActive ? 'Inativar' : 'Ativar'}
                                                </Text>
                                            </>
                                        )}
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        accessibilityRole="button"
                                        disabled={isBusy}
                                        onPress={() => handleDelete(item)}
                                        style={styles.actionBtnDelete}
                                    >
                                        <Feather name="trash-2" size={15} color="#B42318" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        );
                    })
                )}
            </ScrollView>

            <MenuAdministrador activeTab="Fisioterapeutas" navigation={navigation} />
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
    newButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#1363DF',
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 20,
    },
    newButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14 },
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
    filtersRow: { flexDirection: 'row', gap: 8 },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    filterChipActive: { backgroundColor: '#1363DF', borderColor: '#1363DF' },
    filterChipText: { color: '#64748B', fontSize: 13, fontWeight: '600' },
    filterChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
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
        backgroundColor: '#E4F0FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: { color: '#075FC5', fontSize: 16, fontWeight: '800' },
    cardInfo: { flex: 1 },
    cardName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    crefitoBadge: { backgroundColor: '#F1F5F9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    crefitoText: { color: '#475569', fontSize: 11, fontWeight: '700' },
    statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    statusBadgeActive: { backgroundColor: '#DCFCE7' },
    statusBadgeInactive: { backgroundColor: '#FEE2E2' },
    statusText: { fontSize: 11, fontWeight: '700' },
    statusTextActive: { color: '#15803D' },
    statusTextInactive: { color: '#B91C1C' },
    especialidadeText: { color: '#475569', fontSize: 13, fontWeight: '600', marginTop: 10 },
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
    actionBtnEdit: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        backgroundColor: '#E4F0FF',
        paddingVertical: 10,
        borderRadius: 10,
    },
    actionBtnEditText: { color: '#075FC5', fontSize: 13, fontWeight: '700' },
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
