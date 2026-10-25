// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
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
// Importa os módulos ou valores indicados: import { deleteUser, listAllUsersAdm, updateUserStatus } from '../services/administrador/usuarios';
import { deleteUser, listAllUsersAdm, updateUserStatus } from '../services/administrador/usuarios';

// Declara ou atualiza os dados usados por este trecho: const FILTER_PERFIS = ['Todos', 'Pacientes', 'Fisioterapeutas', 'Administradores'];
const FILTER_PERFIS = ['Todos', 'Pacientes', 'Fisioterapeutas', 'Administradores'];
// Declara ou atualiza os dados usados por este trecho: const FILTER_STATUS = ['Todos', 'Ativos', 'Inativos'];
const FILTER_STATUS = ['Todos', 'Ativos', 'Inativos'];

// Define uma função para agrupar este comportamento: function formatCpf(val) {
function formatCpf(val) {
    // Declara ou atualiza os dados usados por este trecho: const digits = String(val || '').replace(/\D/g, '');
    const digits = String(val || '').replace(/\D/g, '');
    // Controla este caminho condicional: if (digits.length !== 11) return val || '—';
    if (digits.length !== 11) return val || '—';
    // Devolve o resultado desta função: return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function formatDate(val) {
function formatDate(val) {
    // Controla este caminho condicional: if (!val) return '—';
    if (!val) return '—';
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Declara ou atualiza os dados usados por este trecho: const d = new Date(val);
        const d = new Date(val);
        // Controla este caminho condicional: if (isNaN(d.getTime())) return String(val).slice(0, 10);
        if (isNaN(d.getTime())) return String(val).slice(0, 10);
        // Devolve o resultado desta função: return d.toLocaleDateString('pt-BR');
        return d.toLocaleDateString('pt-BR');
    // Continua a instrução iniciada nas linhas anteriores: } catch {
    } catch {
        // Devolve o resultado desta função: return String(val).slice(0, 10);
        return String(val).slice(0, 10);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AdminUsuarios({ navigation }) {
export default function AdminUsuarios({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [users, setUsers] = useState([]);
    const [users, setUsers] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [search, setSearch] = useState('');
    const [search, setSearch] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [perfilFilter, setPerfilFilter] = useState('Todos');
    const [perfilFilter, setPerfilFilter] = useState('Todos');
    // Declara ou atualiza os dados usados por este trecho: const [statusFilter, setStatusFilter] = useState('Todos');
    const [statusFilter, setStatusFilter] = useState('Todos');
    // Declara ou atualiza os dados usados por este trecho: const [actionLoadingId, setActionLoadingId] = useState(null);
    const [actionLoadingId, setActionLoadingId] = useState(null);

    // Declara ou atualiza os dados usados por este trecho: const loadData = useCallback(async () => {
    const loadData = useCallback(async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const data = await listAllUsersAdm();
            const data = await listAllUsersAdm();
            // Continua a instrução iniciada nas linhas anteriores: setUsers(Array.isArray(data) ? data : []);
            setUsers(Array.isArray(data) ? data : []);
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os usuários.');
            Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os usuários.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
            setLoading(false);
            // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
            setRefreshing(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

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

    // Declara ou atualiza os dados usados por este trecho: const handleToggleStatus = (user) => {
    const handleToggleStatus = (user) => {
        // Declara ou atualiza os dados usados por este trecho: const isCurrentlyActive = user.status === 0;
        const isCurrentlyActive = user.status === 0;
        // Declara ou atualiza os dados usados por este trecho: const newStatus = isCurrentlyActive ? 1 : 0;
        const newStatus = isCurrentlyActive ? 1 : 0;
        // Declara ou atualiza os dados usados por este trecho: const actionLabel = isCurrentlyActive ? 'inativar' : 'ativar';
        const actionLabel = isCurrentlyActive ? 'inativar' : 'ativar';

        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: `${isCurrentlyActive ? 'Inativar' : 'Ativar'} Usuário`,
            `${isCurrentlyActive ? 'Inativar' : 'Ativar'} Usuário`,
            // Continua a instrução iniciada nas linhas anteriores: `Deseja realmente ${actionLabel} ${user.nome}?`,
            `Deseja realmente ${actionLabel} ${user.nome}?`,
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Confirmar',
                    text: 'Confirmar',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                    onPress: async () => {
                        // Organiza o tratamento de erros neste trecho: try {
                        try {
                            // Continua a instrução iniciada nas linhas anteriores: setActionLoadingId(user.id_usuario);
                            setActionLoadingId(user.id_usuario);
                            // Aguarda a conclusão da operação assíncrona: await updateUserStatus(user.id_usuario, newStatus);
                            await updateUserStatus(user.id_usuario, newStatus);
                            // Aguarda a conclusão da operação assíncrona: await loadData();
                            await loadData();
                        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                        } catch (error) {
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Falha na alteração', error.message || 'Não foi possível alterar o status.');
                            Alert.alert('Falha na alteração', error.message || 'Não foi possível alterar o status.');
                        // Continua a instrução iniciada nas linhas anteriores: } finally {
                        } finally {
                            // Continua a instrução iniciada nas linhas anteriores: setActionLoadingId(null);
                            setActionLoadingId(null);
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const handleDelete = (user) => {
    const handleDelete = (user) => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Desativar/Excluir Usuário',
            'Desativar/Excluir Usuário',
            // Continua a instrução iniciada nas linhas anteriores: `Deseja realmente desativar ou excluir a conta de ${user.nome}?`,
            `Deseja realmente desativar ou excluir a conta de ${user.nome}?`,
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Excluir/Desativar',
                    text: 'Excluir/Desativar',
                    // Continua a instrução iniciada nas linhas anteriores: style: 'destructive',
                    style: 'destructive',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                    onPress: async () => {
                        // Organiza o tratamento de erros neste trecho: try {
                        try {
                            // Continua a instrução iniciada nas linhas anteriores: setActionLoadingId(user.id_usuario);
                            setActionLoadingId(user.id_usuario);
                            // Aguarda a conclusão da operação assíncrona: await deleteUser(user.id_usuario);
                            await deleteUser(user.id_usuario);
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Sucesso', 'Usuário desativado com sucesso.');
                            Alert.alert('Sucesso', 'Usuário desativado com sucesso.');
                            // Aguarda a conclusão da operação assíncrona: await loadData();
                            await loadData();
                        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                        } catch (error) {
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro', error.message || 'Não foi possível concluir a ação.');
                            Alert.alert('Erro', error.message || 'Não foi possível concluir a ação.');
                        // Continua a instrução iniciada nas linhas anteriores: } finally {
                        } finally {
                            // Continua a instrução iniciada nas linhas anteriores: setActionLoadingId(null);
                            setActionLoadingId(null);
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const filtered = useMemo(() => {
    const filtered = useMemo(() => {
        // Declara ou atualiza os dados usados por este trecho: const query = search.trim().toLowerCase();
        const query = search.trim().toLowerCase();

        // Devolve o resultado desta função: return users.filter((u) => {
        return users.filter((u) => {
            // Declara ou atualiza os dados usados por este trecho: const perfilCode = Number(u.tipo_perfil);
            const perfilCode = Number(u.tipo_perfil);

            // Filter profile
            // Controla este caminho condicional: if (perfilFilter === 'Pacientes' && perfilCode !== 0) return false;
            if (perfilFilter === 'Pacientes' && perfilCode !== 0) return false;
            // Controla este caminho condicional: if (perfilFilter === 'Fisioterapeutas' && perfilCode !== 1) return false;
            if (perfilFilter === 'Fisioterapeutas' && perfilCode !== 1) return false;
            // Controla este caminho condicional: if (perfilFilter === 'Administradores' && perfilCode !== 2) return false;
            if (perfilFilter === 'Administradores' && perfilCode !== 2) return false;

            // Filter status
            // Controla este caminho condicional: if (statusFilter === 'Ativos' && u.status !== 0) return false;
            if (statusFilter === 'Ativos' && u.status !== 0) return false;
            // Controla este caminho condicional: if (statusFilter === 'Inativos' && u.status !== 1) return false;
            if (statusFilter === 'Inativos' && u.status !== 1) return false;

            // Search query
            // Controla este caminho condicional: if (!query) return true;
            if (!query) return true;

            // Declara ou atualiza os dados usados por este trecho: const name = String(u.nome || '').toLowerCase();
            const name = String(u.nome || '').toLowerCase();
            // Declara ou atualiza os dados usados por este trecho: const email = String(u.email || '').toLowerCase();
            const email = String(u.email || '').toLowerCase();
            // Declara ou atualiza os dados usados por este trecho: const cpf = String(u.cpf || '').replace(/\D/g, '');
            const cpf = String(u.cpf || '').replace(/\D/g, '');

            // Devolve o resultado desta função: return name.includes(query) || email.includes(query) || cpf.includes(query);
            return name.includes(query) || email.includes(query) || cpf.includes(query);
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [users, search, perfilFilter, statusFilter]);
    }, [users, search, perfilFilter, statusFilter]);

    // Devolve o resultado desta função: return (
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
                            // Declara ou atualiza os dados usados por este trecho: const isSelected = perfilFilter === f;
                            const isSelected = perfilFilter === f;
                            // Devolve o resultado desta função: return (
                            return (
                                // Insere este elemento na interface: <TouchableOpacity
                                <TouchableOpacity
                                    key={f}
                                    onPress={() => setPerfilFilter(f)}
                                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                                >
                                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                                        {f}
                                    </Text>
                                </TouchableOpacity>
                            // Fecha a estrutura aberta nas linhas anteriores.
                            );
                        })}
                    </View>
                </ScrollView>

                {/* Filtro de Status */}
                <View style={[styles.filtersRow, { marginTop: 8 }]}>
                    {FILTER_STATUS.map((f) => {
                        // Declara ou atualiza os dados usados por este trecho: const isSelected = statusFilter === f;
                        const isSelected = statusFilter === f;
                        // Devolve o resultado desta função: return (
                        return (
                            // Insere este elemento na interface: <TouchableOpacity
                            <TouchableOpacity
                                key={f}
                                onPress={() => setStatusFilter(f)}
                                style={[styles.filterStatusChip, isSelected && styles.filterStatusChipActive]}
                            >
                                <Text style={[styles.filterStatusChipText, isSelected && styles.filterStatusChipTextActive]}>
                                    {f}
                                </Text>
                            </TouchableOpacity>
                        // Fecha a estrutura aberta nas linhas anteriores.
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
                // Continua a instrução iniciada nas linhas anteriores: ) : filtered.length === 0 ? (
                ) : filtered.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather name="users" size={48} color="#CBD5E1" />
                        <Text style={styles.emptyTitle}>Nenhum usuário encontrado</Text>
                        <Text style={styles.emptySubtitle}>Ajuste os filtros de pesquisa para visualizar outros cadastros.</Text>
                    </View>
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Continua a instrução iniciada nas linhas anteriores: filtered.map((item) => {
                    filtered.map((item) => {
                        // Declara ou atualiza os dados usados por este trecho: const isActive = item.status === 0;
                        const isActive = item.status === 0;
                        // Declara ou atualiza os dados usados por este trecho: const isBusy = actionLoadingId === item.id_usuario;
                        const isBusy = actionLoadingId === item.id_usuario;
                        // Declara ou atualiza os dados usados por este trecho: const perfilCode = Number(item.tipo_perfil);
                        const perfilCode = Number(item.tipo_perfil);

                        // Declara ou atualiza os dados usados por este trecho: let perfilLabel = 'Paciente';
                        let perfilLabel = 'Paciente';
                        // Declara ou atualiza os dados usados por este trecho: let perfilBadgeStyle = styles.badgePaciente;
                        let perfilBadgeStyle = styles.badgePaciente;
                        // Declara ou atualiza os dados usados por este trecho: let perfilTextStyle = styles.badgeTextPaciente;
                        let perfilTextStyle = styles.badgeTextPaciente;

                        // Controla este caminho condicional: if (perfilCode === 1) {
                        if (perfilCode === 1) {
                            // Atribui o valor calculado a partir desta expressão: perfilLabel = 'Fisioterapeuta';
                            perfilLabel = 'Fisioterapeuta';
                            // Atribui o valor calculado a partir desta expressão: perfilBadgeStyle = styles.badgeFisio;
                            perfilBadgeStyle = styles.badgeFisio;
                            // Atribui o valor calculado a partir desta expressão: perfilTextStyle = styles.badgeTextFisio;
                            perfilTextStyle = styles.badgeTextFisio;
                        // Continua a instrução iniciada nas linhas anteriores: } else if (perfilCode === 2) {
                        } else if (perfilCode === 2) {
                            // Atribui o valor calculado a partir desta expressão: perfilLabel = 'Administrador';
                            perfilLabel = 'Administrador';
                            // Atribui o valor calculado a partir desta expressão: perfilBadgeStyle = styles.badgeAdmin;
                            perfilBadgeStyle = styles.badgeAdmin;
                            // Atribui o valor calculado a partir desta expressão: perfilTextStyle = styles.badgeTextAdmin;
                            perfilTextStyle = styles.badgeTextAdmin;
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }

                        // Declara ou atualiza os dados usados por este trecho: const initials = String(item.nome || 'U')
                        const initials = String(item.nome || 'U')
                            // Continua a instrução iniciada nas linhas anteriores: .split(/\s+/)
                            .split(/\s+/)
                            // Continua a instrução iniciada nas linhas anteriores: .slice(0, 2)
                            .slice(0, 2)
                            // Continua a instrução iniciada nas linhas anteriores: .map((p) => p[0])
                            .map((p) => p[0])
                            // Continua a instrução iniciada nas linhas anteriores: .join('')
                            .join('')
                            // Continua a instrução iniciada nas linhas anteriores: .toUpperCase();
                            .toUpperCase();

                        // Devolve o resultado desta função: return (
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
                                            // Insere este elemento na interface: <ActivityIndicator size="small" color={isActive ? '#B42318' : '#15803D'} />
                                            <ActivityIndicator size="small" color={isActive ? '#B42318' : '#15803D'} />
                                        // Continua a instrução iniciada nas linhas anteriores: ) : (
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
                                        // Insere este elemento na interface: <TouchableOpacity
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
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    // Fecha a estrutura aberta nas linhas anteriores.
                    })
                )}
            </ScrollView>

            <MenuAdministrador activeTab="Usuarios" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 16,
        paddingTop: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 8,
        paddingBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: logo: { width: 92, height: 34 },
    logo: { width: 92, height: 34 },
    // Continua a instrução iniciada nas linhas anteriores: totalBadge: {
    totalBadge: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F0FF',
        backgroundColor: '#E4F0FF',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 6,
        paddingVertical: 6,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: totalBadgeText: { color: '#075FC5', fontSize: 12, fontWeight: '700' },
    totalBadgeText: { color: '#075FC5', fontSize: 12, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 12 },
    topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 12 },
    // Continua a instrução iniciada nas linhas anteriores: eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    // Continua a instrução iniciada nas linhas anteriores: title: { color: '#101E36', fontSize: 26, fontWeight: '800', marginTop: 4 },
    title: { color: '#101E36', fontSize: 26, fontWeight: '800', marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: subtitle: { color: '#64748B', fontSize: 14, marginTop: 4, marginBottom: 16 },
    subtitle: { color: '#64748B', fontSize: 14, marginTop: 4, marginBottom: 16 },
    // Continua a instrução iniciada nas linhas anteriores: searchContainer: {
    searchContainer: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: searchIcon: { marginRight: 8 },
    searchIcon: { marginRight: 8 },
    // Continua a instrução iniciada nas linhas anteriores: searchInput: { flex: 1, color: '#101E36', fontSize: 14 },
    searchInput: { flex: 1, color: '#101E36', fontSize: 14 },
    // Continua a instrução iniciada nas linhas anteriores: clearSearch: { padding: 4 },
    clearSearch: { padding: 4 },
    // Continua a instrução iniciada nas linhas anteriores: filtersScroll: { marginBottom: 4 },
    filtersScroll: { marginBottom: 4 },
    // Continua a instrução iniciada nas linhas anteriores: filtersRow: { flexDirection: 'row', gap: 8 },
    filtersRow: { flexDirection: 'row', gap: 8 },
    // Continua a instrução iniciada nas linhas anteriores: filterChip: {
    filterChip: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 7,
        paddingVertical: 7,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filterChipActive: { backgroundColor: '#1363DF', borderColor: '#1363DF' },
    filterChipActive: { backgroundColor: '#1363DF', borderColor: '#1363DF' },
    // Continua a instrução iniciada nas linhas anteriores: filterChipText: { color: '#64748B', fontSize: 13, fontWeight: '600' },
    filterChipText: { color: '#64748B', fontSize: 13, fontWeight: '600' },
    // Continua a instrução iniciada nas linhas anteriores: filterChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    filterChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: filterStatusChip: {
    filterStatusChip: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 5,
        paddingVertical: 5,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filterStatusChipActive: { backgroundColor: '#334155' },
    filterStatusChipActive: { backgroundColor: '#334155' },
    // Continua a instrução iniciada nas linhas anteriores: filterStatusChipText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
    filterStatusChipText: { color: '#64748B', fontSize: 12, fontWeight: '600' },
    // Continua a instrução iniciada nas linhas anteriores: filterStatusChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    filterStatusChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: listContent: { paddingHorizontal: 20, paddingBottom: 24 },
    listContent: { paddingHorizontal: 20, paddingBottom: 24 },
    // Continua a instrução iniciada nas linhas anteriores: card: {
    card: {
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
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    // Continua a instrução iniciada nas linhas anteriores: avatar: {
    avatar: {
        // Continua a instrução iniciada nas linhas anteriores: width: 46,
        width: 46,
        // Continua a instrução iniciada nas linhas anteriores: height: 46,
        height: 46,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 23,
        borderRadius: 23,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatarText: { color: '#334155', fontSize: 16, fontWeight: '800' },
    avatarText: { color: '#334155', fontSize: 16, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: cardInfo: { flex: 1 },
    cardInfo: { flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: cardName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    cardName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    // Continua a instrução iniciada nas linhas anteriores: tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    // Continua a instrução iniciada nas linhas anteriores: badgeText: { fontSize: 11, fontWeight: '700' },
    badgeText: { fontSize: 11, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: badgePaciente: { backgroundColor: '#E0F2FE' },
    badgePaciente: { backgroundColor: '#E0F2FE' },
    // Continua a instrução iniciada nas linhas anteriores: badgeTextPaciente: { color: '#0369A1' },
    badgeTextPaciente: { color: '#0369A1' },
    // Continua a instrução iniciada nas linhas anteriores: badgeFisio: { backgroundColor: '#E4F0FF' },
    badgeFisio: { backgroundColor: '#E4F0FF' },
    // Continua a instrução iniciada nas linhas anteriores: badgeTextFisio: { color: '#075FC5' },
    badgeTextFisio: { color: '#075FC5' },
    // Continua a instrução iniciada nas linhas anteriores: badgeAdmin: { backgroundColor: '#F3E8FF' },
    badgeAdmin: { backgroundColor: '#F3E8FF' },
    // Continua a instrução iniciada nas linhas anteriores: badgeTextAdmin: { color: '#7E22CE' },
    badgeTextAdmin: { color: '#7E22CE' },
    // Continua a instrução iniciada nas linhas anteriores: badgeActive: { backgroundColor: '#DCFCE7' },
    badgeActive: { backgroundColor: '#DCFCE7' },
    // Continua a instrução iniciada nas linhas anteriores: badgeTextActive: { color: '#15803D' },
    badgeTextActive: { color: '#15803D' },
    // Continua a instrução iniciada nas linhas anteriores: badgeInactive: { backgroundColor: '#FEE2E2' },
    badgeInactive: { backgroundColor: '#FEE2E2' },
    // Continua a instrução iniciada nas linhas anteriores: badgeTextInactive: { color: '#B91C1C' },
    badgeTextInactive: { color: '#B91C1C' },
    // Continua a instrução iniciada nas linhas anteriores: cardDetails: { marginTop: 10, gap: 4, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
    cardDetails: { marginTop: 10, gap: 4, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
    // Continua a instrução iniciada nas linhas anteriores: detailRow: { color: '#64748B', fontSize: 13 },
    detailRow: { color: '#64748B', fontSize: 13 },
    // Continua a instrução iniciada nas linhas anteriores: cardActions: {
    cardActions: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 12,
        paddingTop: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderTopWidth: 1,
        borderTopWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderTopColor: '#F1F5F9',
        borderTopColor: '#F1F5F9',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnStatus: {
    actionBtnStatus: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnActivate: { backgroundColor: '#DCFCE7' },
    actionBtnActivate: { backgroundColor: '#DCFCE7' },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnInactivate: { backgroundColor: '#FEE2E2' },
    actionBtnInactivate: { backgroundColor: '#FEE2E2' },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnStatusText: { fontSize: 13, fontWeight: '700' },
    actionBtnStatusText: { fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnActivateText: { color: '#15803D' },
    actionBtnActivateText: { color: '#15803D' },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnInactivateText: { color: '#B42318' },
    actionBtnInactivateText: { color: '#B42318' },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnDelete: {
    actionBtnDelete: {
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FEECEB',
        backgroundColor: '#FEECEB',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 48 },
    emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 48 },
    // Continua a instrução iniciada nas linhas anteriores: emptyTitle: { fontSize: 16, fontWeight: '700', color: '#101E36', marginTop: 16 },
    emptyTitle: { fontSize: 16, fontWeight: '700', color: '#101E36', marginTop: 16 },
    // Continua a instrução iniciada nas linhas anteriores: emptySubtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 6, paddingHorizontal: 32 },
    emptySubtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 6, paddingHorizontal: 32 },
    // Continua a instrução iniciada nas linhas anteriores: loadingText: { color: '#64748B', fontSize: 14, marginTop: 12 },
    loadingText: { color: '#64748B', fontSize: 14, marginTop: 12 },
// Fecha a estrutura aberta nas linhas anteriores.
});
