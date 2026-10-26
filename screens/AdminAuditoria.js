// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useRef, useState } from 'react';
import React, { useCallback, useMemo, useRef, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: FlatList,
    FlatList,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: RefreshControl,
    RefreshControl,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import MenuAdministrador from '../components/MenuAdministrador/MenuAdministrador';
import MenuAdministrador from '../components/MenuAdministrador/MenuAdministrador';
// Importa os módulos ou valores indicados: import { listAuditEvents } from '../services/administrador/auditoria';
import { exportAuditEvents, listAuditEvents } from '../services/administrador/auditoria';

// Declara ou atualiza os dados usados por este trecho: const PAGE_SIZE = 30;
const PAGE_SIZE = 30;

// Declara ou atualiza os dados usados por este trecho: const filters = [
const filters = [
    // Abre ou continua uma estrutura de dados ou chamada: { id: '', label: 'Todos' },
    { id: '', label: 'Todos' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'LOGIN', label: 'Entradas' },
    { id: 'LOGIN', label: 'Entradas' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'LOGOUT', label: 'Saídas' },
    { id: 'LOGOUT', label: 'Saídas' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'INSERT', label: 'Criações' },
    { id: 'INSERT', label: 'Criações' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'UPDATE', label: 'Alterações' },
    { id: 'UPDATE', label: 'Alterações' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'DELETE', label: 'Exclusões' },
    { id: 'DELETE', label: 'Exclusões' },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Declara ou atualiza os dados usados por este trecho: const typeAppearance = {
const typeAppearance = {
    // Continua a instrução iniciada nas linhas anteriores: LOGIN: { icon: 'log-in', label: 'Login', color: '#075FC5', background: '#E4F0FF' },
    LOGIN: { icon: 'log-in', label: 'Login', color: '#075FC5', background: '#E4F0FF' },
    // Continua a instrução iniciada nas linhas anteriores: LOGOUT: { icon: 'log-out', label: 'Logout', color: '#475569', background: '#EEF2F6' },
    LOGOUT: { icon: 'log-out', label: 'Logout', color: '#475569', background: '#EEF2F6' },
    // Continua a instrução iniciada nas linhas anteriores: INSERT: { icon: 'plus-circle', label: 'Criação', color: '#15803D', background: '#DCFCE7' },
    INSERT: { icon: 'plus-circle', label: 'Criação', color: '#15803D', background: '#DCFCE7' },
    // Continua a instrução iniciada nas linhas anteriores: UPDATE: { icon: 'edit-3', label: 'Alteração', color: '#A15C00', background: '#FFF4D6' },
    UPDATE: { icon: 'edit-3', label: 'Alteração', color: '#A15C00', background: '#FFF4D6' },
    // Continua a instrução iniciada nas linhas anteriores: DELETE: { icon: 'trash-2', label: 'Exclusão', color: '#B42318', background: '#FEE4E2' },
    DELETE: { icon: 'trash-2', label: 'Exclusão', color: '#B42318', background: '#FEE4E2' },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Define uma função para agrupar este comportamento: function eventAppearance(type) {
function eventAppearance(type) {
    // Devolve o resultado desta função: return typeAppearance[String(type || '').toUpperCase()] || {
    return typeAppearance[String(type || '').toUpperCase()] || {
        // Continua a instrução iniciada nas linhas anteriores: icon: 'activity',
        icon: 'activity',
        // Continua a instrução iniciada nas linhas anteriores: label: type || 'Evento',
        label: type || 'Evento',
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: background: '#EEF2F6',
        background: '#EEF2F6',
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function formatDate(value) {
function formatDate(value) {
    // Controla este caminho condicional: if (!value) return 'Data não informada';
    if (!value) return 'Data não informada';
    // Declara ou atualiza os dados usados por este trecho: const date = new Date(value);
    const date = new Date(value);
    // Controla este caminho condicional: if (Number.isNaN(date.getTime())) return value;
    if (Number.isNaN(date.getTime())) return value;
    // Devolve o resultado desta função: return new Intl.DateTimeFormat('pt-BR', {
    return new Intl.DateTimeFormat('pt-BR', {
        // Continua a instrução iniciada nas linhas anteriores: day: '2-digit',
        day: '2-digit',
        // Continua a instrução iniciada nas linhas anteriores: month: '2-digit',
        month: '2-digit',
        // Continua a instrução iniciada nas linhas anteriores: year: 'numeric',
        year: 'numeric',
        // Continua a instrução iniciada nas linhas anteriores: hour: '2-digit',
        hour: '2-digit',
        // Continua a instrução iniciada nas linhas anteriores: minute: '2-digit',
        minute: '2-digit',
        // Continua a instrução iniciada nas linhas anteriores: second: '2-digit',
        second: '2-digit',
    // Continua a instrução iniciada nas linhas anteriores: }).format(date);
    }).format(date);
// Fecha a estrutura aberta nas linhas anteriores.
}

function maskBrazilianDate(value) {
    const digits = String(value || '').replace(/\D/g, '').slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function brazilianDateToIso(value) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(value || '').trim());
    if (!match) return null;
    const [, dayText, monthText, yearText] = match;
    const day = Number(dayText);
    const month = Number(monthText);
    const year = Number(yearText);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
    return `${yearText}-${monthText}-${dayText}`;
}

// Define uma função para agrupar este comportamento: function safeText(value) {
function safeText(value) {
    // Declara ou atualiza os dados usados por este trecho: const text = String(value ?? '').trim();
    const text = String(value ?? '').trim();
    // Devolve o resultado desta função: return text || null;
    return text || null;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function AuditCard({ item }) {
function AuditCard({ item }) {
    // Declara ou atualiza os dados usados por este trecho: const appearance = eventAppearance(item.tipo);
    const appearance = eventAppearance(item.tipo);
    // Declara ou atualiza os dados usados por este trecho: const actor = item.usuario
    const actor = item.usuario
        // Continua a instrução iniciada nas linhas anteriores: ? `${item.usuario}${item.id_usuario ? ` · #${item.id_usuario}` : ''}`
        ? `${item.usuario}${item.id_usuario ? ` · #${item.id_usuario}` : ''}`
        // Continua a instrução iniciada nas linhas anteriores: : item.id_usuario
        : item.id_usuario
            // Continua a instrução iniciada nas linhas anteriores: ? `Usuário #${item.id_usuario}`
            ? `Usuário #${item.id_usuario}`
            // Continua a instrução iniciada nas linhas anteriores: : 'Sistema ou usuário não identificado';
            : 'Sistema ou usuário não identificado';
    // Declara ou atualiza os dados usados por este trecho: const changedValue = safeText(item.valor_novo);
    const changedValue = safeText(item.valor_novo);
    // Declara ou atualiza os dados usados por este trecho: const detail = safeText(item.detalhe);
    const detail = safeText(item.detalhe);

    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AdminAuditoria({ navigation }) {
export default function AdminAuditoria({ navigation }) {
    // Guarda o número da consulta mais recente. Assim, uma resposta antiga não
    // consegue substituir os eventos depois que o administrador troca o filtro.
    // Declara ou atualiza os dados usados por este trecho: const latestRequest = useRef(0);
    const latestRequest = useRef(0);
    // Declara ou atualiza os dados usados por este trecho: const [selectedType, setSelectedType] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [dateInput, setDateInput] = useState('');
    const [appliedDate, setAppliedDate] = useState('');
    const [exporting, setExporting] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [events, setEvents] = useState([]);
    const [events, setEvents] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [page, setPage] = useState(1);
    const [page, setPage] = useState(1);
    // Declara ou atualiza os dados usados por este trecho: const [totalPages, setTotalPages] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    // Declara ou atualiza os dados usados por este trecho: const [total, setTotal] = useState(0);
    const [total, setTotal] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [loadingMore, setLoadingMore] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [error, setError] = useState('');
    const [error, setError] = useState('');

    // Declara ou atualiza os dados usados por este trecho: const loadEvents = useCallback(async ({ nextPage = 1, append = false, refresh = false } = {}) => {
    const loadEvents = useCallback(async ({ nextPage = 1, append = false, refresh = false } = {}) => {
        // Declara ou atualiza os dados usados por este trecho: const requestNumber = latestRequest.current + 1;
        const requestNumber = latestRequest.current + 1;
        // Atribui o valor calculado a partir desta expressão: latestRequest.current = requestNumber;
        latestRequest.current = requestNumber;

        // Controla este caminho condicional: if (append) setLoadingMore(true);
        if (append) setLoadingMore(true);
        // Controla este caminho condicional: else if (refresh) setRefreshing(true);
        else if (refresh) setRefreshing(true);
        // Controla este caminho condicional: else setLoading(true);
        else setLoading(true);

        // Continua a instrução iniciada nas linhas anteriores: setError('');
        setError('');
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const response = await listAuditEvents({
            const response = await listAuditEvents({
                // Continua a instrução iniciada nas linhas anteriores: pagina: nextPage,
                pagina: nextPage,
                // Continua a instrução iniciada nas linhas anteriores: limite: PAGE_SIZE,
                limite: PAGE_SIZE,
                // Continua a instrução iniciada nas linhas anteriores: tipo: selectedType,
                tipo: selectedType,
                data_inicio: brazilianDateToIso(appliedDate),
                data_fim: brazilianDateToIso(appliedDate),
            // Fecha a estrutura aberta nas linhas anteriores.
            });

            // Se outro filtro foi selecionado durante a consulta, ignora esta
            // resposta porque ela pertence à seleção anterior.
            // Controla este caminho condicional: if (requestNumber !== latestRequest.current) return;
            if (requestNumber !== latestRequest.current) return;

            // Declara ou atualiza os dados usados por este trecho: const received = Array.isArray(response?.itens) ? response.itens : [];
            const received = Array.isArray(response?.itens) ? response.itens : [];
            // Continua a instrução iniciada nas linhas anteriores: setEvents((current) => append ? [...current, ...received] : received);
            setEvents((current) => append ? [...current, ...received] : received);
            // Continua a instrução iniciada nas linhas anteriores: setPage(Number(response?.pagina) || nextPage);
            setPage(Number(response?.pagina) || nextPage);
            // Continua a instrução iniciada nas linhas anteriores: setTotalPages(Math.max(1, Number(response?.total_paginas) || 1));
            setTotalPages(Math.max(1, Number(response?.total_paginas) || 1));
            // Continua a instrução iniciada nas linhas anteriores: setTotal(Number(response?.total) || 0);
            setTotal(Number(response?.total) || 0);
        // Continua a instrução iniciada nas linhas anteriores: } catch (requestError) {
        } catch (requestError) {
            // Controla este caminho condicional: if (requestNumber !== latestRequest.current) return;
            if (requestNumber !== latestRequest.current) return;
            // Continua a instrução iniciada nas linhas anteriores: setError(requestError?.message || 'Não foi possível carregar o histórico de auditoria.');
            setError(requestError?.message || 'Não foi possível carregar o histórico de auditoria.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Somente a consulta atual pode encerrar os indicadores de carga.
            // Isso evita que uma chamada anterior esconda o carregamento atual.
            // Controla este caminho condicional: if (requestNumber === latestRequest.current) {
            if (requestNumber === latestRequest.current) {
                // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
                setLoading(false);
                // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
                setRefreshing(false);
                // Continua a instrução iniciada nas linhas anteriores: setLoadingMore(false);
                setLoadingMore(false);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [selectedType]);
    }, [appliedDate, selectedType]);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(
    useFocusEffect(
        // Continua a instrução iniciada nas linhas anteriores: useCallback(() => {
        useCallback(() => {
            // Continua a instrução iniciada nas linhas anteriores: loadEvents();
            loadEvents();

            // Invalida a consulta pendente quando a tela perde o foco ou quando
            // o filtro muda e este efeito será executado novamente.
            // Devolve o resultado desta função: return () => {
            return () => {
                // Atribui o valor calculado a partir desta expressão: latestRequest.current += 1;
                latestRequest.current += 1;
            // Fecha a estrutura aberta nas linhas anteriores.
            };
        // Continua a instrução iniciada nas linhas anteriores: }, [loadEvents])
        }, [loadEvents])
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Declara ou atualiza os dados usados por este trecho: const headerSubtitle = useMemo(() => {
    const headerSubtitle = useMemo(() => {
        // Controla este caminho condicional: if (loading && !events.length) return 'Carregando eventos protegidos…';
        if (loading && !events.length) return 'Carregando eventos protegidos…';
        // Devolve o resultado desta função: return `${total} ${total === 1 ? 'evento registrado' : 'eventos registrados'}`;
        return `${total} ${total === 1 ? 'evento registrado' : 'eventos registrados'}`;
    // Continua a instrução iniciada nas linhas anteriores: }, [events.length, loading, total]);
    }, [events.length, loading, total]);

    // Declara ou atualiza os dados usados por este trecho: const selectFilter = (type) => {
    const selectFilter = (type) => {
        // Controla este caminho condicional: if (type !== selectedType) {
        if (type !== selectedType) {
            // Invalida imediatamente a consulta do filtro anterior, antes mesmo
            // de o React renderizar novamente a tela com o novo tipo.
            // Atribui o valor calculado a partir desta expressão: latestRequest.current += 1;
            latestRequest.current += 1;
            // Continua a instrução iniciada nas linhas anteriores: setSelectedType(type);
            setSelectedType(type);
            // Continua a instrução iniciada nas linhas anteriores: setEvents([]);
            setEvents([]);
            // Continua a instrução iniciada nas linhas anteriores: setPage(1);
            setPage(1);
            // Continua a instrução iniciada nas linhas anteriores: setTotalPages(1);
            setTotalPages(1);
            // Continua a instrução iniciada nas linhas anteriores: setTotal(0);
            setTotal(0);
            // Continua a instrução iniciada nas linhas anteriores: setError('');
            setError('');
            // Continua a instrução iniciada nas linhas anteriores: setLoading(true);
            setLoading(true);
            // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
            setRefreshing(false);
            // Continua a instrução iniciada nas linhas anteriores: setLoadingMore(false);
            setLoadingMore(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    const resetList = () => {
        latestRequest.current += 1;
        setEvents([]);
        setPage(1);
        setTotalPages(1);
        setTotal(0);
        setError('');
        setLoading(true);
        setRefreshing(false);
        setLoadingMore(false);
    };

    const applyDate = () => {
        const normalized = dateInput.trim();
        if (normalized && !brazilianDateToIso(normalized)) {
            Alert.alert('Data inválida', 'Digite uma data válida no formato DD/MM/AAAA.');
            return;
        }
        if (normalized === appliedDate) {
            loadEvents();
            return;
        }
        resetList();
        setAppliedDate(normalized);
    };

    const clearDate = () => {
        setDateInput('');
        if (appliedDate) {
            resetList();
            setAppliedDate('');
        }
    };

    const downloadLog = async () => {
        setExporting(true);
        try {
            const isoDate = brazilianDateToIso(appliedDate);
            await exportAuditEvents({
                tipo: selectedType,
                data_inicio: isoDate,
                data_fim: isoDate,
            });
        } catch (downloadError) {
            Alert.alert('Não foi possível baixar o log', downloadError?.message || 'Tente novamente.');
        } finally {
            setExporting(false);
        }
    };

    // Declara ou atualiza os dados usados por este trecho: const renderFooter = () => {
    const renderFooter = () => {
        // Controla este caminho condicional: if (loadingMore) {
        if (loadingMore) {
            // Devolve o resultado desta função: return <ActivityIndicator color="#146BE8" style={styles.footerLoader} />;
            return <ActivityIndicator color="#146BE8" style={styles.footerLoader} />;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (page >= totalPages || !events.length) return <View style={styles.footerSpace} />;
        if (page >= totalPages || !events.length) return <View style={styles.footerSpace} />;
        // Devolve o resultado desta função: return (
        return (
            // Insere este elemento na interface: <Pressable
            <Pressable
                accessibilityRole="button"
                onPress={() => loadEvents({ nextPage: page + 1, append: true })}
                style={({ pressed }) => [styles.loadMore, pressed && styles.pressed]}
            >
                <Text style={styles.loadMoreText}>Carregar eventos anteriores</Text>
                <Feather color="#075FC5" name="chevron-down" size={18} />
            </Pressable>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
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
                        // Continua a instrução iniciada nas linhas anteriores: ? <ActivityIndicator color="#146BE8" size="small" />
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

            {/* Os filtros quebram em novas linhas para não ficarem cortados em
                celulares estreitos ou quando o tamanho do texto é aumentado. */}
            <View style={styles.datePanel}>
                <Text style={styles.dateLabel}>Filtrar por data</Text>
                <View style={styles.dateActions}>
                    <View style={styles.dateInputWrap}>
                        <Feather color="#64748B" name="calendar" size={18} />
                        <TextInput
                            accessibilityLabel="Data do log"
                            keyboardType="number-pad"
                            maxLength={10}
                            onChangeText={(value) => setDateInput(maskBrazilianDate(value))}
                            onSubmitEditing={applyDate}
                            placeholder="DD/MM/AAAA"
                            placeholderTextColor="#94A3B8"
                            returnKeyType="done"
                            style={styles.dateInput}
                            value={dateInput}
                        />
                    </View>
                    <Pressable
                        accessibilityRole="button"
                        onPress={applyDate}
                        style={({ pressed }) => [styles.applyButton, pressed && styles.pressed]}
                    >
                        <Text style={styles.applyButtonText}>Filtrar</Text>
                    </Pressable>
                    {(dateInput || appliedDate) ? (
                        <Pressable
                            accessibilityLabel="Limpar data"
                            accessibilityRole="button"
                            onPress={clearDate}
                            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
                        >
                            <Feather color="#475569" name="x" size={19} />
                        </Pressable>
                    ) : null}
                </View>
                <Pressable
                    accessibilityRole="button"
                    disabled={exporting}
                    onPress={downloadLog}
                    style={({ pressed }) => [styles.downloadButton, pressed && styles.pressed, exporting && styles.disabled]}
                >
                    {exporting
                        ? <ActivityIndicator color="#FFFFFF" size="small" />
                        : <Feather color="#FFFFFF" name="download" size={18} />}
                    <Text style={styles.downloadButtonText}>{exporting ? 'Preparando arquivo…' : 'Baixar log em CSV'}</Text>
                </Pressable>
            </View>

            <View style={styles.filters}>
                {filters.map((filter) => {
                    // Declara ou atualiza os dados usados por este trecho: const active = selectedType === filter.id;
                    const active = selectedType === filter.id;
                    // Devolve o resultado desta função: return (
                    return (
                        // Insere este elemento na interface: <Pressable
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
                            <Text
                                numberOfLines={1}
                                style={[styles.filterText, active && styles.filterTextActive]}
                            >
                                {filter.label}
                            </Text>
                        </Pressable>
                    // Fecha a estrutura aberta nas linhas anteriores.
                    );
                })}
            </View>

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
            // Continua a instrução iniciada nas linhas anteriores: ) : loading && !events.length ? (
            ) : loading && !events.length ? (
                <View style={styles.loadingState}>
                    <ActivityIndicator color="#146BE8" size="large" />
                    <Text style={styles.loadingText}>Carregando histórico protegido…</Text>
                </View>
            // Continua a instrução iniciada nas linhas anteriores: ) : (
            ) : (
                // Insere este elemento na interface: <FlatList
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: safeArea: { backgroundColor: '#F6F9FD', flex: 1 },
    safeArea: { backgroundColor: '#F6F9FD', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: header: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: 16, paddingTop: 8 },
    header: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: 16, paddingTop: 8 },
    // Continua a instrução iniciada nas linhas anteriores: headerButton: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 12, bo
    headerButton: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 12, borderWidth: 1, height: 44, justifyContent: 'center', width: 44 },
    // Continua a instrução iniciada nas linhas anteriores: headerText: { flex: 1, paddingHorizontal: 12 },
    headerText: { flex: 1, paddingHorizontal: 12 },
    // Continua a instrução iniciada nas linhas anteriores: title: { color: '#101E36', fontSize: 24, fontWeight: '800' },
    title: { color: '#101E36', fontSize: 24, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: { color: '#64748B', fontSize: 12, marginTop: 2 },
    subtitle: { color: '#64748B', fontSize: 12, marginTop: 2 },
    // Continua a instrução iniciada nas linhas anteriores: securityNotice: { alignItems: 'flex-start', backgroundColor: '#EAF3FF', borderColor: '#C8DFFF', borderRadius:
    securityNotice: { alignItems: 'flex-start', backgroundColor: '#EAF3FF', borderColor: '#C8DFFF', borderRadius: 14, borderWidth: 1, flexDirection: 'row', gap: 10, marginHorizontal: 16, marginTop: 16, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: securityText: { color: '#184F90', flex: 1, fontSize: 12, lineHeight: 18 },
    securityText: { color: '#184F90', flex: 1, fontSize: 12, lineHeight: 18 },
    datePanel: { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 14, borderWidth: 1, marginHorizontal: 16, marginTop: 12, padding: 12 },
    dateLabel: { color: '#334155', fontSize: 12, fontWeight: '800', marginBottom: 8 },
    dateActions: { alignItems: 'center', flexDirection: 'row', gap: 8 },
    dateInputWrap: { alignItems: 'center', backgroundColor: '#F8FAFC', borderColor: '#CBD5E1', borderRadius: 10, borderWidth: 1, flex: 1, flexDirection: 'row', minHeight: 44, paddingHorizontal: 11 },
    dateInput: { color: '#0F172A', flex: 1, fontSize: 14, marginLeft: 8, paddingVertical: 9 },
    applyButton: { alignItems: 'center', backgroundColor: '#E4F0FF', borderRadius: 10, justifyContent: 'center', minHeight: 44, paddingHorizontal: 14 },
    applyButtonText: { color: '#075FC5', fontSize: 13, fontWeight: '800' },
    clearButton: { alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 10, height: 44, justifyContent: 'center', width: 44 },
    downloadButton: { alignItems: 'center', backgroundColor: '#075FC5', borderRadius: 11, flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 10, minHeight: 44, paddingHorizontal: 16 },
    downloadButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    disabled: { opacity: 0.6 },
    // Continua a instrução iniciada nas linhas anteriores: filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginHorizontal: 16, marginTop: 14 },
    filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginHorizontal: 16, marginTop: 14 },
    // Continua a instrução iniciada nas linhas anteriores: filter: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DCE4EE', borderRadius: 20, borderWi
    filter: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DCE4EE', borderRadius: 20, borderWidth: 1, justifyContent: 'center', minHeight: 40, paddingHorizontal: 14, paddingVertical: 8 },
    // Continua a instrução iniciada nas linhas anteriores: filterActive: { backgroundColor: '#075FC5', borderColor: '#075FC5' },
    filterActive: { backgroundColor: '#075FC5', borderColor: '#075FC5' },
    // Continua a instrução iniciada nas linhas anteriores: filterText: { color: '#475569', fontSize: 13, fontWeight: '700', includeFontPadding: false, lineHeight: 18 },
    filterText: { color: '#475569', fontSize: 13, fontWeight: '700', includeFontPadding: false, lineHeight: 18 },
    // Continua a instrução iniciada nas linhas anteriores: filterTextActive: { color: '#FFFFFF' },
    filterTextActive: { color: '#FFFFFF' },
    // Continua a instrução iniciada nas linhas anteriores: list: { gap: 12, padding: 16, paddingBottom: 24 },
    list: { gap: 12, padding: 16, paddingBottom: 24 },
    // Continua a instrução iniciada nas linhas anteriores: emptyList: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    emptyList: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    // Continua a instrução iniciada nas linhas anteriores: card: { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 18, borderWidth: 1, padding: 16 },
    card: { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: 18, borderWidth: 1, padding: 16 },
    // Continua a instrução iniciada nas linhas anteriores: cardHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    cardHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: typeBadge: { alignItems: 'center', borderRadius: 14, flexDirection: 'row', gap: 6, paddingHorizontal: 9, paddi
    typeBadge: { alignItems: 'center', borderRadius: 14, flexDirection: 'row', gap: 6, paddingHorizontal: 9, paddingVertical: 5 },
    // Continua a instrução iniciada nas linhas anteriores: typeText: { fontSize: 11, fontWeight: '800' },
    typeText: { fontSize: 11, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: date: { color: '#64748B', fontSize: 11 },
    date: { color: '#64748B', fontSize: 11 },
    // Continua a instrução iniciada nas linhas anteriores: eventTitle: { color: '#101E36', fontSize: 16, fontWeight: '800', marginTop: 13 },
    eventTitle: { color: '#101E36', fontSize: 16, fontWeight: '800', marginTop: 13 },
    // Continua a instrução iniciada nas linhas anteriores: module: { color: '#146BE8', fontSize: 11, fontWeight: '800', letterSpacing: 0.7, marginBottom: 11, marginTop:
    module: { color: '#146BE8', fontSize: 11, fontWeight: '800', letterSpacing: 0.7, marginBottom: 11, marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: metadataRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginTop: 6 },
    metadataRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginTop: 6 },
    // Continua a instrução iniciada nas linhas anteriores: metadataText: { color: '#526174', flex: 1, fontSize: 12 },
    metadataText: { color: '#526174', flex: 1, fontSize: 12 },
    // Continua a instrução iniciada nas linhas anteriores: detailBox: { backgroundColor: '#F8FAFC', borderRadius: 10, marginTop: 10, padding: 10 },
    detailBox: { backgroundColor: '#F8FAFC', borderRadius: 10, marginTop: 10, padding: 10 },
    // Continua a instrução iniciada nas linhas anteriores: detailLabel: { color: '#64748B', fontSize: 10, fontWeight: '800', letterSpacing: 0.6, marginBottom: 3, textTra
    detailLabel: { color: '#64748B', fontSize: 10, fontWeight: '800', letterSpacing: 0.6, marginBottom: 3, textTransform: 'uppercase' },
    // Continua a instrução iniciada nas linhas anteriores: detailText: { color: '#334155', fontSize: 12, lineHeight: 17 },
    detailText: { color: '#334155', fontSize: 12, lineHeight: 17 },
    // Continua a instrução iniciada nas linhas anteriores: footerLoader: { marginVertical: 20 },
    footerLoader: { marginVertical: 20 },
    // Continua a instrução iniciada nas linhas anteriores: footerSpace: { height: 8 },
    footerSpace: { height: 8 },
    // Continua a instrução iniciada nas linhas anteriores: loadMore: { alignItems: 'center', alignSelf: 'center', backgroundColor: '#E4F0FF', borderRadius: 18, flexDirec
    loadMore: { alignItems: 'center', alignSelf: 'center', backgroundColor: '#E4F0FF', borderRadius: 18, flexDirection: 'row', gap: 6, marginVertical: 12, paddingHorizontal: 16, paddingVertical: 10 },
    // Continua a instrução iniciada nas linhas anteriores: loadMoreText: { color: '#075FC5', fontSize: 13, fontWeight: '800' },
    loadMoreText: { color: '#075FC5', fontSize: 13, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: loadingState: { alignItems: 'center', flex: 1, justifyContent: 'center' },
    loadingState: { alignItems: 'center', flex: 1, justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: loadingText: { color: '#64748B', marginTop: 12 },
    loadingText: { color: '#64748B', marginTop: 12 },
    // Continua a instrução iniciada nas linhas anteriores: emptyState: { alignItems: 'center' },
    emptyState: { alignItems: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: emptyIcon: { alignItems: 'center', backgroundColor: '#EEF2F6', borderRadius: 26, height: 52, justifyContent: '
    emptyIcon: { alignItems: 'center', backgroundColor: '#EEF2F6', borderRadius: 26, height: 52, justifyContent: 'center', width: 52 },
    // Continua a instrução iniciada nas linhas anteriores: emptyTitle: { color: '#101E36', fontSize: 17, fontWeight: '800', marginTop: 14 },
    emptyTitle: { color: '#101E36', fontSize: 17, fontWeight: '800', marginTop: 14 },
    // Continua a instrução iniciada nas linhas anteriores: emptyText: { color: '#64748B', fontSize: 13, marginTop: 4, textAlign: 'center' },
    emptyText: { color: '#64748B', fontSize: 13, marginTop: 4, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: errorState: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 28 },
    errorState: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 28 },
    // Continua a instrução iniciada nas linhas anteriores: errorIcon: { alignItems: 'center', backgroundColor: '#FEE4E2', borderRadius: 26, height: 52, justifyContent: '
    errorIcon: { alignItems: 'center', backgroundColor: '#FEE4E2', borderRadius: 26, height: 52, justifyContent: 'center', width: 52 },
    // Continua a instrução iniciada nas linhas anteriores: errorTitle: { color: '#101E36', fontSize: 17, fontWeight: '800', marginTop: 14 },
    errorTitle: { color: '#101E36', fontSize: 17, fontWeight: '800', marginTop: 14 },
    // Continua a instrução iniciada nas linhas anteriores: errorText: { color: '#64748B', fontSize: 13, lineHeight: 19, marginTop: 5, textAlign: 'center' },
    errorText: { color: '#64748B', fontSize: 13, lineHeight: 19, marginTop: 5, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: retryButton: { backgroundColor: '#075FC5', borderRadius: 12, marginTop: 16, paddingHorizontal: 18, paddingVert
    retryButton: { backgroundColor: '#075FC5', borderRadius: 12, marginTop: 16, paddingHorizontal: 18, paddingVertical: 10 },
    // Continua a instrução iniciada nas linhas anteriores: retryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    retryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: pressed: { opacity: 0.72 },
    pressed: { opacity: 0.72 },
// Fecha a estrutura aberta nas linhas anteriores.
});
