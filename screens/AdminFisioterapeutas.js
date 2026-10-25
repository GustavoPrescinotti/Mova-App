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
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: deletePhysiotherapist,
    deletePhysiotherapist,
    // Continua a instrução iniciada nas linhas anteriores: updatePhysiotherapistStatus,
    updatePhysiotherapistStatus,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/administrador/fisioterapeutas';
} from '../services/administrador/fisioterapeutas';
// Importa os módulos ou valores indicados: import { listAllUsersAdm } from '../services/administrador/usuarios';
import { listAllUsersAdm } from '../services/administrador/usuarios';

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

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AdminFisioterapeutas({ navigation }) {
export default function AdminFisioterapeutas({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [users, setUsers] = useState([]);
    const [users, setUsers] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [search, setSearch] = useState('');
    const [search, setSearch] = useState('');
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
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os fisioterapeutas.');
            Alert.alert('Erro ao carregar', error.message || 'Não foi possível carregar os fisioterapeutas.');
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

    // Declara ou atualiza os dados usados por este trecho: const handleToggleStatus = (fisio) => {
    const handleToggleStatus = (fisio) => {
        // Declara ou atualiza os dados usados por este trecho: const isCurrentlyActive = fisio.status === 0;
        const isCurrentlyActive = fisio.status === 0;
        // Declara ou atualiza os dados usados por este trecho: const newStatus = isCurrentlyActive ? 1 : 0;
        const newStatus = isCurrentlyActive ? 1 : 0;
        // Declara ou atualiza os dados usados por este trecho: const actionLabel = isCurrentlyActive ? 'inativar' : 'ativar';
        const actionLabel = isCurrentlyActive ? 'inativar' : 'ativar';

        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: `${isCurrentlyActive ? 'Inativar' : 'Ativar'} Fisioterapeuta`,
            `${isCurrentlyActive ? 'Inativar' : 'Ativar'} Fisioterapeuta`,
            // Continua a instrução iniciada nas linhas anteriores: `Deseja realmente ${actionLabel} ${fisio.nome}?`,
            `Deseja realmente ${actionLabel} ${fisio.nome}?`,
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
                            // Continua a instrução iniciada nas linhas anteriores: setActionLoadingId(fisio.id_usuario);
                            setActionLoadingId(fisio.id_usuario);
                            // Aguarda a conclusão da operação assíncrona: await updatePhysiotherapistStatus(fisio.id_usuario, newStatus);
                            await updatePhysiotherapistStatus(fisio.id_usuario, newStatus);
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

    // Declara ou atualiza os dados usados por este trecho: const handleDelete = (fisio) => {
    const handleDelete = (fisio) => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Excluir Fisioterapeuta',
            'Excluir Fisioterapeuta',
            // Continua a instrução iniciada nas linhas anteriores: `Deseja realmente excluir permanentemente ${fisio.nome}?`,
            `Deseja realmente excluir permanentemente ${fisio.nome}?`,
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Excluir',
                    text: 'Excluir',
                    // Continua a instrução iniciada nas linhas anteriores: style: 'destructive',
                    style: 'destructive',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                    onPress: async () => {
                        // Organiza o tratamento de erros neste trecho: try {
                        try {
                            // Continua a instrução iniciada nas linhas anteriores: setActionLoadingId(fisio.id_usuario);
                            setActionLoadingId(fisio.id_usuario);
                            // Aguarda a conclusão da operação assíncrona: await deletePhysiotherapist(fisio.id_usuario);
                            await deletePhysiotherapist(fisio.id_usuario);
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Sucesso', 'Fisioterapeuta excluído com sucesso.');
                            Alert.alert('Sucesso', 'Fisioterapeuta excluído com sucesso.');
                            // Aguarda a conclusão da operação assíncrona: await loadData();
                            await loadData();
                        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                        } catch (error) {
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível excluir', error.message || 'Tente inativar o profissional caso ele possua regist
                            Alert.alert('Não foi possível excluir', error.message || 'Tente inativar o profissional caso ele possua registros.');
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

    // Declara ou atualiza os dados usados por este trecho: const fisioterapeutas = useMemo(() => {
    const fisioterapeutas = useMemo(() => {
        // Devolve o resultado desta função: return users.filter((u) => {
        return users.filter((u) => {
            // Declara ou atualiza os dados usados por este trecho: const perfil = String(u.tipo_perfil ?? '').toLowerCase();
            const perfil = String(u.tipo_perfil ?? '').toLowerCase();
            // Devolve o resultado desta função: return Number(perfil) === 1 || perfil.includes('fisio');
            return Number(perfil) === 1 || perfil.includes('fisio');
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [users]);
    }, [users]);

    // Declara ou atualiza os dados usados por este trecho: const filtered = useMemo(() => {
    const filtered = useMemo(() => {
        // Declara ou atualiza os dados usados por este trecho: const query = search.trim().toLowerCase();
        const query = search.trim().toLowerCase();
        // Devolve o resultado desta função: return fisioterapeutas.filter((f) => {
        return fisioterapeutas.filter((f) => {
            // Declara ou atualiza os dados usados por este trecho: const matchesStatus =
            const matchesStatus =
                // Atribui o valor calculado a partir desta expressão: statusFilter === 'Todos' ||
                statusFilter === 'Todos' ||
                // Abre ou continua uma estrutura de dados ou chamada: (statusFilter === 'Ativos' && f.status === 0) ||
                (statusFilter === 'Ativos' && f.status === 0) ||
                // Abre ou continua uma estrutura de dados ou chamada: (statusFilter === 'Inativos' && f.status === 1);
                (statusFilter === 'Inativos' && f.status === 1);

            // Controla este caminho condicional: if (!matchesStatus) return false;
            if (!matchesStatus) return false;

            // Controla este caminho condicional: if (!query) return true;
            if (!query) return true;

            // Declara ou atualiza os dados usados por este trecho: const name = String(f.nome || '').toLowerCase();
            const name = String(f.nome || '').toLowerCase();
            // Declara ou atualiza os dados usados por este trecho: const email = String(f.email || '').toLowerCase();
            const email = String(f.email || '').toLowerCase();
            // Declara ou atualiza os dados usados por este trecho: const crefito = String(f.crefito || '').toLowerCase();
            const crefito = String(f.crefito || '').toLowerCase();
            // Declara ou atualiza os dados usados por este trecho: const cpf = String(f.cpf || '').replace(/\D/g, '');
            const cpf = String(f.cpf || '').replace(/\D/g, '');

            // Devolve o resultado desta função: return (
            return (
                // Continua a instrução iniciada nas linhas anteriores: name.includes(query) ||
                name.includes(query) ||
                // Continua a instrução iniciada nas linhas anteriores: email.includes(query) ||
                email.includes(query) ||
                // Continua a instrução iniciada nas linhas anteriores: crefito.includes(query) ||
                crefito.includes(query) ||
                // Continua a instrução iniciada nas linhas anteriores: cpf.includes(query)
                cpf.includes(query)
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [fisioterapeutas, search, statusFilter]);
    }, [fisioterapeutas, search, statusFilter]);

    // Devolve o resultado desta função: return (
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
                        // Declara ou atualiza os dados usados por este trecho: const isSelected = statusFilter === f;
                        const isSelected = statusFilter === f;
                        // Devolve o resultado desta função: return (
                        return (
                            // Insere este elemento na interface: <TouchableOpacity
                            <TouchableOpacity
                                key={f}
                                onPress={() => setStatusFilter(f)}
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
                // Continua a instrução iniciada nas linhas anteriores: ) : filtered.length === 0 ? (
                ) : filtered.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather name="users" size={48} color="#CBD5E1" />
                        <Text style={styles.emptyTitle}>Nenhum fisioterapeuta encontrado</Text>
                        <Text style={styles.emptySubtitle}>
                            {search || statusFilter !== 'Todos'
                                // Continua a instrução iniciada nas linhas anteriores: ? 'Tente mudar os filtros ou o termo de busca.'
                                ? 'Tente mudar os filtros ou o termo de busca.'
                                : 'Cadastre o primeiro fisioterapeuta no botão acima.'}
                        </Text>
                    </View>
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Continua a instrução iniciada nas linhas anteriores: filtered.map((item) => {
                    filtered.map((item) => {
                        // Declara ou atualiza os dados usados por este trecho: const isActive = item.status === 0;
                        const isActive = item.status === 0;
                        // Declara ou atualiza os dados usados por este trecho: const isBusy = actionLoadingId === item.id_usuario;
                        const isBusy = actionLoadingId === item.id_usuario;
                        // Declara ou atualiza os dados usados por este trecho: const initials = String(item.nome || 'F')
                        const initials = String(item.nome || 'F')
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
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    // Fecha a estrutura aberta nas linhas anteriores.
                    })
                )}
            </ScrollView>

            <MenuAdministrador activeTab="Fisioterapeutas" navigation={navigation} />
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
    // Continua a instrução iniciada nas linhas anteriores: newButton: {
    newButton: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1363DF',
        backgroundColor: '#1363DF',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 9,
        paddingVertical: 9,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: newButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    newButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14 },
    topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14 },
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
    // Continua a instrução iniciada nas linhas anteriores: filtersRow: { flexDirection: 'row', gap: 8 },
    filtersRow: { flexDirection: 'row', gap: 8 },
    // Continua a instrução iniciada nas linhas anteriores: filterChip: {
    filterChip: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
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
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F0FF',
        backgroundColor: '#E4F0FF',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatarText: { color: '#075FC5', fontSize: 16, fontWeight: '800' },
    avatarText: { color: '#075FC5', fontSize: 16, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: cardInfo: { flex: 1 },
    cardInfo: { flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: cardName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    cardName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    // Continua a instrução iniciada nas linhas anteriores: tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    tagsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: crefitoBadge: { backgroundColor: '#F1F5F9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    crefitoBadge: { backgroundColor: '#F1F5F9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    // Continua a instrução iniciada nas linhas anteriores: crefitoText: { color: '#475569', fontSize: 11, fontWeight: '700' },
    crefitoText: { color: '#475569', fontSize: 11, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    // Continua a instrução iniciada nas linhas anteriores: statusBadgeActive: { backgroundColor: '#DCFCE7' },
    statusBadgeActive: { backgroundColor: '#DCFCE7' },
    // Continua a instrução iniciada nas linhas anteriores: statusBadgeInactive: { backgroundColor: '#FEE2E2' },
    statusBadgeInactive: { backgroundColor: '#FEE2E2' },
    // Continua a instrução iniciada nas linhas anteriores: statusText: { fontSize: 11, fontWeight: '700' },
    statusText: { fontSize: 11, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: statusTextActive: { color: '#15803D' },
    statusTextActive: { color: '#15803D' },
    // Continua a instrução iniciada nas linhas anteriores: statusTextInactive: { color: '#B91C1C' },
    statusTextInactive: { color: '#B91C1C' },
    // Continua a instrução iniciada nas linhas anteriores: especialidadeText: { color: '#475569', fontSize: 13, fontWeight: '600', marginTop: 10 },
    especialidadeText: { color: '#475569', fontSize: 13, fontWeight: '600', marginTop: 10 },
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
    // Continua a instrução iniciada nas linhas anteriores: actionBtnEdit: {
    actionBtnEdit: {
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
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F0FF',
        backgroundColor: '#E4F0FF',
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: actionBtnEditText: { color: '#075FC5', fontSize: 13, fontWeight: '700' },
    actionBtnEditText: { color: '#075FC5', fontSize: 13, fontWeight: '700' },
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
