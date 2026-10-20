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
import { inactivateAdmin } from '../services/administrador/administradores';
import { listAllUsersAdm } from '../services/administrador/usuarios';
import { getSession } from '../services/usuario/usuarioStorage';

function formatCpf(val) {
    const digits = String(val || '').replace(/\D/g, '');
    if (digits.length !== 11) return val || '—';
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export default function AdminAdministradores({ navigation }) {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [currentUserId, setCurrentUserId] = useState(null);
    const [actionLoadingId, setActionLoadingId] = useState(null);

    const loadData = useCallback(async () => {
        try {
            const [data, session] = await Promise.all([listAllUsersAdm(), getSession()]);
            setUsers(Array.isArray(data) ? data : []);
            setCurrentUserId(session?.user?.id || null);
        } catch (error) {
            Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os administradores.');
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

    const handleInactivate = (admin) => {
        if (currentUserId && Number(admin.id_usuario) === Number(currentUserId)) {
            Alert.alert('Ação bloqueada', 'Você não pode inativar sua própria conta de administrador.');
            return;
        }

        Alert.alert(
            'Inativar Administrador',
            `Deseja realmente inativar o acesso de ${admin.nome}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Inativar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setActionLoadingId(admin.id_usuario);
                            await inactivateAdmin(admin.id_usuario);
                            Alert.alert('Sucesso', 'Administrador inativado com sucesso.');
                            await loadData();
                        } catch (error) {
                            Alert.alert('Erro ao inativar', error.message || 'Não foi possível inativar o administrador.');
                        } finally {
                            setActionLoadingId(null);
                        }
                    },
                },
            ]
        );
    };

    const admins = useMemo(() => {
        return users.filter((u) => Number(u.tipo_perfil) === 2);
    }, [users]);

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return admins.filter((a) => {
            if (!query) return true;
            const name = String(a.nome || '').toLowerCase();
            const email = String(a.email || '').toLowerCase();
            const cpf = String(a.cpf || '').replace(/\D/g, '');
            return name.includes(query) || email.includes(query) || cpf.includes(query);
        });
    }, [admins, search]);

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            <View style={styles.header}>
                <AppLogo style={styles.logo} />
                <TouchableOpacity
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('CadastrarAdministrador')}
                    style={styles.newButton}
                >
                    <Feather name="plus" size={18} color="#FFFFFF" />
                    <Text style={styles.newButtonText}>Novo ADM</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.topSection}>
                <Text style={styles.eyebrow}>CONTROLE DE ADMINISTRAÇÃO</Text>
                <Text style={styles.title}>Administradores</Text>
                <Text style={styles.subtitle}>
                    {admins.length} administrador{admins.length === 1 ? '' : 'es'} com acesso total.
                </Text>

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
            </View>

            <ScrollView
                contentContainerStyle={styles.listContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#146BE8']} />}
                showsVerticalScrollIndicator={false}
            >
                {loading && !refreshing ? (
                    <View style={styles.emptyContainer}>
                        <ActivityIndicator color="#146BE8" size="large" />
                        <Text style={styles.loadingText}>Carregando administradores...</Text>
                    </View>
                ) : filtered.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather name="shield" size={48} color="#CBD5E1" />
                        <Text style={styles.emptyTitle}>Nenhum administrador encontrado</Text>
                        <Text style={styles.emptySubtitle}>Ajuste a busca ou adicione um novo administrador.</Text>
                    </View>
                ) : (
                    filtered.map((item) => {
                        const isActive = item.status === 0;
                        const isSelf = currentUserId && Number(item.id_usuario) === Number(currentUserId);
                        const isBusy = actionLoadingId === item.id_usuario;
                        const initials = String(item.nome || 'A')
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
                                        <View style={styles.nameRow}>
                                            <Text style={styles.cardName}>{item.nome}</Text>
                                            {isSelf && (
                                                <View style={styles.selfBadge}>
                                                    <Text style={styles.selfBadgeText}>Você</Text>
                                                </View>
                                            )}
                                        </View>
                                        <View style={styles.tagsRow}>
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
                                        onPress={() => navigation.navigate('EditarAdministrador', { admin: item })}
                                        style={styles.actionBtnEdit}
                                    >
                                        <Feather name="edit-2" size={15} color="#075FC5" />
                                        <Text style={styles.actionBtnEditText}>Editar</Text>
                                    </TouchableOpacity>

                                    {isActive && !isSelf && (
                                        <TouchableOpacity
                                            accessibilityRole="button"
                                            disabled={isBusy}
                                            onPress={() => handleInactivate(item)}
                                            style={styles.actionBtnInactivate}
                                        >
                                            {isBusy ? (
                                                <ActivityIndicator size="small" color="#B42318" />
                                            ) : (
                                                <>
                                                    <Feather name="slash" size={15} color="#B42318" />
                                                    <Text style={styles.actionBtnInactivateText}>Inativar</Text>
                                                </>
                                            )}
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        );
                    })
                )}
            </ScrollView>

            <MenuAdministrador activeTab="Administradores" navigation={navigation} />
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
        backgroundColor: '#7E22CE',
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 20,
    },
    newButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14 },
    eyebrow: { color: '#7E22CE', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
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
    },
    searchIcon: { marginRight: 8 },
    searchInput: { flex: 1, color: '#101E36', fontSize: 14 },
    clearSearch: { padding: 4 },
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
        backgroundColor: '#F3E8FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: { color: '#7E22CE', fontSize: 16, fontWeight: '800' },
    cardInfo: { flex: 1 },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    cardName: { fontSize: 16, fontWeight: '700', color: '#101E36', flexShrink: 1 },
    selfBadge: { backgroundColor: '#E4F0FF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
    selfBadgeText: { color: '#075FC5', fontSize: 10, fontWeight: '700' },
    tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    statusBadgeActive: { backgroundColor: '#DCFCE7' },
    statusBadgeInactive: { backgroundColor: '#FEE2E2' },
    statusText: { fontSize: 11, fontWeight: '700' },
    statusTextActive: { color: '#15803D' },
    statusTextInactive: { color: '#B91C1C' },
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
    actionBtnInactivate: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        backgroundColor: '#FEE2E2',
        paddingVertical: 10,
        borderRadius: 10,
    },
    actionBtnInactivateText: { color: '#B42318', fontSize: 13, fontWeight: '700' },
    emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 48 },
    emptyTitle: { fontSize: 16, fontWeight: '700', color: '#101E36', marginTop: 16 },
    emptySubtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 6, paddingHorizontal: 32 },
    loadingText: { color: '#64748B', fontSize: 14, marginTop: 12 },
});
