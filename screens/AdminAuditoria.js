import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/AccessibleText';
import MenuAdministrador from '../components/MenuAdministrador/MenuAdministrador';
import { listAuditEvents } from '../services/administrador/auditoria';

const PAGE_SIZE = 30;

const filters = [
    { id: '', label: 'Todos' },
    { id: 'LOGIN', label: 'Entradas' },
    { id: 'LOGOUT', label: 'Saídas' },
    { id: 'INSERT', label: 'Criações' },
    { id: 'UPDATE', label: 'Alterações' },
    { id: 'DELETE', label: 'Exclusões' },
];

const typeAppearance = {
    LOGIN: { icon: 'log-in', label: 'Login', color: '#075FC5', background: '#E4F0FF' },
    LOGOUT: { icon: 'log-out', label: 'Logout', color: '#475569', background: '#EEF2F6' },
    INSERT: { icon: 'plus-circle', label: 'Criação', color: '#15803D', background: '#DCFCE7' },
    UPDATE: { icon: 'edit-3', label: 'Alteração', color: '#A15C00', background: '#FFF4D6' },
    DELETE: { icon: 'trash-2', label: 'Exclusão', color: '#B42318', background: '#FEE4E2' },
};

function eventAppearance(type) {
    return typeAppearance[String(type || '').toUpperCase()] || {
        icon: 'activity',
        label: type || 'Evento',
        color: '#475569',
        background: '#EEF2F6',
    };
}

function formatDate(value) {
    if (!value) return 'Data não informada';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).format(date);
}

function safeText(value) {
    const text = String(value ?? '').trim();
    return text || null;
}

function AuditCard({ item }) {
    const appearance = eventAppearance(item.tipo);
    const actor = item.usuario
        ? `${item.usuario}${item.id_usuario ? ` · #${item.id_usuario}` : ''}`
        : item.id_usuario
            ? `Usuário #${item.id_usuario}`
            : 'Sistema ou usuário não identificado';
    const changedValue = safeText(item.valor_novo);
    const detail = safeText(item.detalhe);

    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={[styles.typeBadge, { backgroundColor: appearance.background }]}>
                    <Feather color={appearance.color} name={appearance.icon} size={14} />
                    <Text style={[styles.typeText, { color: appearance.color }]}>{appearance.label}</Text>
                </View>
                <Text style={styles.date}>{formatDate(item.data_hora)}</Text>
            </View>

            <Text style={styles.eventTitle}>{item.campo || appearance.label}</Text>
            <Text style={styles.module}>{item.modulo || 'SISTEMA'}</Text>

            <View style={styles.metadataRow}>
                <Feather color="#64748B" name="user" size={15} />
                <Text numberOfLines={1} style={styles.metadataText}>{actor}</Text>
            </View>

            {(item.ip || item.origem) ? (
                <View style={styles.metadataRow}>
                    <Feather color="#64748B" name="monitor" size={15} />
                    <Text numberOfLines={1} style={styles.metadataText}>
                        {[item.ip, item.origem].filter(Boolean).join(' · ')}
                    </Text>
                </View>
            ) : null}

            {changedValue ? (
                <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>Resultado</Text>
                    <Text numberOfLines={3} style={styles.detailText}>{changedValue}</Text>
                </View>
            ) : null}

            {detail ? (
                <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>Detalhes</Text>
                    <Text numberOfLines={4} style={styles.detailText}>{detail}</Text>
                </View>
            ) : null}
        </View>
    );
}

export default function AdminAuditoria({ navigation }) {
    const [selectedType, setSelectedType] = useState('');
    const [events, setEvents] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState('');

    const loadEvents = useCallback(async ({ nextPage = 1, append = false, refresh = false } = {}) => {
        if (append) setLoadingMore(true);
        else if (refresh) setRefreshing(true);
        else setLoading(true);

        setError('');
        try {
            const response = await listAuditEvents({
                pagina: nextPage,
                limite: PAGE_SIZE,
                tipo: selectedType,
            });
            const received = Array.isArray(response?.itens) ? response.itens : [];
            setEvents((current) => append ? [...current, ...received] : received);
            setPage(Number(response?.pagina) || nextPage);
            setTotalPages(Math.max(1, Number(response?.total_paginas) || 1));
            setTotal(Number(response?.total) || 0);
        } catch (requestError) {
            setError(requestError?.message || 'Não foi possível carregar o histórico de auditoria.');
        } finally {
            setLoading(false);
            setRefreshing(false);
            setLoadingMore(false);
        }
    }, [selectedType]);

    useFocusEffect(
        useCallback(() => {
            loadEvents();
        }, [loadEvents])
    );

    const headerSubtitle = useMemo(() => {
        if (loading && !events.length) return 'Carregando eventos protegidos…';
        return `${total} ${total === 1 ? 'evento registrado' : 'eventos registrados'}`;
    }, [events.length, loading, total]);

    const selectFilter = (type) => {
        if (type !== selectedType) {
            setSelectedType(type);
            setEvents([]);
            setPage(1);
        }
    };

    const renderFooter = () => {
        if (loadingMore) {
            return <ActivityIndicator color="#146BE8" style={styles.footerLoader} />;
        }
        if (page >= totalPages || !events.length) return <View style={styles.footerSpace} />;
        return (
            <Pressable
                accessibilityRole="button"
                onPress={() => loadEvents({ nextPage: page + 1, append: true })}
                style={({ pressed }) => [styles.loadMore, pressed && styles.pressed]}
            >
                <Text style={styles.loadMoreText}>Carregar eventos anteriores</Text>
                <Feather color="#075FC5" name="chevron-down" size={18} />
            </Pressable>
        );
    };

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />

            <View style={styles.header}>
                <Pressable
                    accessibilityLabel="Voltar"
                    accessibilityRole="button"
                    onPress={() => navigation.goBack()}
                    style={({ pressed }) => [styles.headerButton, pressed && styles.pressed]}
                >
                    <Feather color="#101E36" name="arrow-left" size={22} />
                </Pressable>
                <View style={styles.headerText}>
                    <Text style={styles.title}>Auditoria</Text>
                    <Text style={styles.subtitle}>{headerSubtitle}</Text>
                </View>
                <Pressable
                    accessibilityLabel="Atualizar auditoria"
                    accessibilityRole="button"
                    disabled={refreshing}
                    onPress={() => loadEvents({ refresh: true })}
                    style={({ pressed }) => [styles.headerButton, pressed && styles.pressed]}
                >
                    {refreshing
                        ? <ActivityIndicator color="#146BE8" size="small" />
                        : <Feather color="#146BE8" name="refresh-cw" size={20} />}
                </Pressable>
            </View>

            <View style={styles.securityNotice}>
                <Feather color="#075FC5" name="shield" size={18} />
                <Text style={styles.securityText}>
                    Histórico restrito a administradores. Credenciais e códigos de recuperação não são armazenados.
                </Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.filtersContent}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filters}
            >
                {filters.map((filter) => {
                    const active = selectedType === filter.id;
                    return (
                        <Pressable
                            key={filter.id || 'all'}
                            accessibilityRole="button"
                            accessibilityState={{ selected: active }}
                            onPress={() => selectFilter(filter.id)}
                            style={({ pressed }) => [
                                styles.filter,
                                active && styles.filterActive,
                                pressed && styles.pressed,
                            ]}
                        >
                            <Text style={[styles.filterText, active && styles.filterTextActive]}>
                                {filter.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </ScrollView>

            {error && !events.length ? (
                <View style={styles.errorState}>
                    <View style={styles.errorIcon}>
                        <Feather color="#B42318" name="alert-triangle" size={24} />
                    </View>
                    <Text style={styles.errorTitle}>Falha ao carregar a auditoria</Text>
                    <Text style={styles.errorText}>{error}</Text>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => loadEvents()}
                        style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}
                    >
                        <Text style={styles.retryText}>Tentar novamente</Text>
                    </Pressable>
                </View>
            ) : loading && !events.length ? (
                <View style={styles.loadingState}>
                    <ActivityIndicator color="#146BE8" size="large" />
                    <Text style={styles.loadingText}>Carregando histórico protegido…</Text>
                </View>
            ) : (
                <FlatList
                    contentContainerStyle={events.length ? styles.list : styles.emptyList}
                    data={events}
                    keyExtractor={(item) => String(item.id)}
                    ListEmptyComponent={(
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIcon}>
                                <Feather color="#64748B" name="file-text" size={28} />
                            </View>
                            <Text style={styles.emptyTitle}>Nenhum evento encontrado</Text>
                            <Text style={styles.emptyText}>Não há registros para o filtro selecionado.</Text>
                        </View>
                    )}
                    ListFooterComponent={renderFooter}
                    refreshControl={(
                        <RefreshControl
                            colors={['#146BE8']}
                            onRefresh={() => loadEvents({ refresh: true })}
                            refreshing={refreshing}
                        />
                    )}
                    renderItem={({ item }) => <AuditCard item={item} />}
                    showsVerticalScrollIndicator={false}
                />
            )}

            <MenuAdministrador activeTab="Auditoria" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { backgroundColor: '#F6F9FD', flex: 1 },
    header: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: 16, paddingTop: 8 },
    headerButton: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 12, borderWidth: 1, height: 44, justifyContent: 'center', width: 44 },
    headerText: { flex: 1, paddingHorizontal: 12 },
    title: { color: '#101E36', fontSize: 24, fontWeight: '800' },
    subtitle: { color: '#64748B', fontSize: 12, marginTop: 2 },
    securityNotice: { alignItems: 'flex-start', backgroundColor: '#EAF3FF', borderColor: '#C8DFFF', borderRadius: 14, borderWidth: 1, flexDirection: 'row', gap: 10, marginHorizontal: 16, marginTop: 16, padding: 12 },
    securityText: { color: '#184F90', flex: 1, fontSize: 12, lineHeight: 18 },
    filters: { flexGrow: 0, marginTop: 14, maxHeight: 48 },
    filtersContent: { gap: 8, paddingHorizontal: 16 },
    filter: { backgroundColor: '#FFFFFF', borderColor: '#DCE4EE', borderRadius: 18, borderWidth: 1, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
    filterActive: { backgroundColor: '#075FC5', borderColor: '#075FC5' },
    filterText: { color: '#475569', fontSize: 13, fontWeight: '700' },
    filterTextActive: { color: '#FFFFFF' },
    list: { gap: 12, padding: 16, paddingBottom: 24 },
    emptyList: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    card: { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 18, borderWidth: 1, padding: 16 },
    cardHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    typeBadge: { alignItems: 'center', borderRadius: 14, flexDirection: 'row', gap: 6, paddingHorizontal: 9, paddingVertical: 5 },
    typeText: { fontSize: 11, fontWeight: '800' },
    date: { color: '#64748B', fontSize: 11 },
    eventTitle: { color: '#101E36', fontSize: 16, fontWeight: '800', marginTop: 13 },
    module: { color: '#146BE8', fontSize: 11, fontWeight: '800', letterSpacing: 0.7, marginBottom: 11, marginTop: 3 },
    metadataRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginTop: 6 },
    metadataText: { color: '#526174', flex: 1, fontSize: 12 },
    detailBox: { backgroundColor: '#F8FAFC', borderRadius: 10, marginTop: 10, padding: 10 },
    detailLabel: { color: '#64748B', fontSize: 10, fontWeight: '800', letterSpacing: 0.6, marginBottom: 3, textTransform: 'uppercase' },
    detailText: { color: '#334155', fontSize: 12, lineHeight: 17 },
    footerLoader: { marginVertical: 20 },
    footerSpace: { height: 8 },
    loadMore: { alignItems: 'center', alignSelf: 'center', backgroundColor: '#E4F0FF', borderRadius: 18, flexDirection: 'row', gap: 6, marginVertical: 12, paddingHorizontal: 16, paddingVertical: 10 },
    loadMoreText: { color: '#075FC5', fontSize: 13, fontWeight: '800' },
    loadingState: { alignItems: 'center', flex: 1, justifyContent: 'center' },
    loadingText: { color: '#64748B', marginTop: 12 },
    emptyState: { alignItems: 'center' },
    emptyIcon: { alignItems: 'center', backgroundColor: '#EEF2F6', borderRadius: 26, height: 52, justifyContent: 'center', width: 52 },
    emptyTitle: { color: '#101E36', fontSize: 17, fontWeight: '800', marginTop: 14 },
    emptyText: { color: '#64748B', fontSize: 13, marginTop: 4, textAlign: 'center' },
    errorState: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 28 },
    errorIcon: { alignItems: 'center', backgroundColor: '#FEE4E2', borderRadius: 26, height: 52, justifyContent: 'center', width: 52 },
    errorTitle: { color: '#101E36', fontSize: 17, fontWeight: '800', marginTop: 14 },
    errorText: { color: '#64748B', fontSize: 13, lineHeight: 19, marginTop: 5, textAlign: 'center' },
    retryButton: { backgroundColor: '#075FC5', borderRadius: 12, marginTop: 16, paddingHorizontal: 18, paddingVertical: 10 },
    retryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    pressed: { opacity: 0.72 },
});
