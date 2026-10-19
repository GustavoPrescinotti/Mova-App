import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones da biblioteca Feather do Expo
import { Feather } from '@expo/vector-icons';
// Importação de hooks essenciais do React
import React, { useCallback, useMemo, useState } from 'react';
// Importação dos componentes fundamentais do React Native
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Hook para escutar quando a tela ganha foco na navegação
import { useFocusEffect } from '@react-navigation/native';
// Componente de área segura contra entalhes e barras nativas
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente da logo do Mova App
import AppLogo from '../components/AppLogo/AppLogo';
// Barra de navegação inferior do perfil de Fisioterapeuta
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Serviço de requisição para listagem de pacientes cadastrados
import { listPatients, updatePatientStatus } from '../services/fisioterapeuta/pacientes';

// Opções de filtro para o status dos pacientes
const FILTER_OPTIONS = ['Todos', 'Ativos', 'Inativos'];

// Função utilitária que formata os dados brutos de um paciente vindos da API
function mapPatient(patient, index) {
    // Extrai as duas primeiras iniciais do nome do paciente para o avatar
    const initials = String(patient.nome || '')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase();

    // Paleta de cores de fundo alternadas para os avatares
    const avatarColors = ['#DDEBFF', '#F3EAFE', '#E7F8F0'];

    // Retorna o objeto do paciente estruturado para a interface
    return {
        id: patient.id_usuario,
        name: patient.nome,
        email: patient.email,
        cpf: patient.cpf,
        birthDate: patient.data_nascimento || '',
        active: Number(patient.status) === 0,
        inTreatment: Number(patient.status_tratamento) === 1,
        canEdit: patient.pode_editar === true,
        canChangeStatus: patient.pode_alterar_status === true,
        status: Number(patient.status) === 0 ? 'Ativo' : 'Inativo',
        initials: initials || 'P',
        avatarColor: avatarColors[index % avatarColors.length],
    };
}

// Componente principal da tela de Pacientes
export default function Pacientes({ navigation }) {
    // Estado para o termo digitado na barra de pesquisa
    const [searchText, setSearchText] = useState('');
    // Estado para o filtro de status selecionado (Todos, Ativos, Inativos)
    const [selectedFilter, setSelectedFilter] = useState('Todos');
    // Estado com a lista completa de pacientes retornada pelo backend
    const [patients, setPatients] = useState([]);
    // Estado booleano para controle do spinner de carregamento
    const [isLoading, setIsLoading] = useState(true);
    // Estado para armazenamento de eventuais mensagens de erro
    const [errorMessage, setErrorMessage] = useState('');
    // ID do paciente cujo status está sendo salvo.
    const [updatingPatientId, setUpdatingPatientId] = useState(null);

    // Função assíncrona para buscar a lista de pacientes no servidor
    const loadPatients = useCallback(async () => {
        // Ativa o carregamento
        setIsLoading(true);
        try {
            // Executa a requisição assíncrona
            const response = await listPatients();
            // Mapeia e atualiza a lista de pacientes no estado
            setPatients((response.pacientes || []).map(mapPatient));
            // Limpa o erro se obtiver sucesso
            setErrorMessage('');
        } catch (error) {
            // Registra a mensagem de falha
            setErrorMessage(error.message);
        } finally {
            // Desativa o indicador de carregamento
            setIsLoading(false);
        }
    }, []);

    // Recarrega os pacientes sempre que a tela voltar a ficar ativa
    useFocusEffect(useCallback(() => {
        loadPatients();
    }, [loadPatients]));

    // Solicita confirmação e ativa ou inativa a conta do paciente.
    const confirmStatusChange = useCallback((patient) => {
        const nextStatus = patient.active ? 1 : 0;
        const action = patient.active ? 'inativar' : 'reativar';

        Alert.alert(
            `${patient.active ? 'Inativar' : 'Reativar'} paciente?`,
            patient.active
                ? `${patient.name} não poderá acessar a conta até ser reativado. O histórico será preservado.`
                : `${patient.name} voltará a ter acesso à conta.`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: patient.active ? 'Inativar' : 'Reativar',
                    style: patient.active ? 'destructive' : 'default',
                    onPress: async () => {
                        setUpdatingPatientId(patient.id);
                        try {
                            const response = await updatePatientStatus(patient.id, nextStatus);
                            const active = Number(response.status ?? nextStatus) === 0;
                            setPatients((currentPatients) => currentPatients.map((item) => (
                                item.id === patient.id
                                    ? { ...item, active, status: active ? 'Ativo' : 'Inativo' }
                                    : item
                            )));
                            Alert.alert(
                                active ? 'Paciente reativado' : 'Paciente inativado',
                                response.mensagem?.descricao
                                    || `${patient.name} foi ${active ? 'reativado' : 'inativado'} com sucesso.`,
                            );
                        } catch (error) {
                            Alert.alert(
                                `Não foi possível ${action}`,
                                error.message || 'Tente novamente em instantes.',
                            );
                        } finally {
                            setUpdatingPatientId(null);
                        }
                    },
                },
            ],
        );
    }, []);

    // Filtra os pacientes com base na busca textual e no filtro de status
    const filteredPatients = useMemo(() => {
        // Normaliza o termo de busca para comparação
        const query = searchText.trim().toLocaleLowerCase('pt-BR');

        return patients.filter((patient) => {
            // Verifica correspondência no nome
            const matchesSearch = !query
                || patient.name.toLocaleLowerCase('pt-BR').includes(query);
            // Verifica correspondência de status (Todos, Ativo, Inativo)
            const matchesFilter = selectedFilter === 'Todos'
                || (selectedFilter === 'Ativos' && patient.active)
                || (selectedFilter === 'Inativos' && !patient.active);

            return matchesSearch && matchesFilter;
        });
    }, [patients, searchText, selectedFilter]);

    return (
        // Envolve a tela em SafeAreaView para não cobrir a barra de status
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Barra de status superior escura */}
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFD" />
            {/* Cabeçalho do profissional */}
            <ProfessionalHeader navigation={navigation} />

            {/* Conteúdo rolável com lista de pacientes */}
            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Título da tela */}
                <Text style={styles.title}>Pacientes</Text>
                {/* Campo de pesquisa de pacientes */}
                <SearchField value={searchText} onChangeText={setSearchText} />

                {/* Linha contendo os filtros e o botão de adicionar novo paciente */}
                <View style={styles.filtersRow}>
                    {/* Botões seletores de filtro */}
                    <View style={styles.filters}>
                        {FILTER_OPTIONS.map((filter) => (
                            <FilterButton
                                key={filter}
                                label={filter}
                                selected={selectedFilter === filter}
                                onPress={() => setSelectedFilter(filter)}
                            />
                        ))}
                    </View>

                    {/* Botão de adicionar novo paciente */}
                    <TouchableOpacity
                        accessibilityLabel="Adicionar paciente"
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('CadastrarPaciente')}
                        style={styles.addButton}
                    >
                        <Feather name="plus" size={25} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* Lista de cartões de pacientes */}
                <View style={styles.patientList}>
                    {/* Indicador de carregamento */}
                    {isLoading ? <ActivityIndicator color="#1471E6" /> : null}
                    {/* Banner de erro com opção de recarregar */}
                    {errorMessage ? (
                        <TouchableOpacity onPress={loadPatients} style={styles.errorBanner}>
                            <Text style={styles.errorText}>{errorMessage}</Text>
                            <Feather name="refresh-cw" size={16} color="#B42318" />
                        </TouchableOpacity>
                    ) : null}
                    {/* Mapeamento de cada paciente filtrado em seu cartão */}
                    {filteredPatients.map((patient) => (
                        <PatientCard
                            key={patient.id}
                            patient={patient}
                            onPress={patient.canEdit ? () => navigation.navigate('EditarPaciente', { patient }) : null}
                            onRecordPress={patient.inTreatment ? () => navigation.navigate('EvolucaoPaciente', { patient }) : null}
                            onPlanPress={patient.canEdit ? () => navigation.navigate('EditarPlanoPaciente', { patient }) : null}
                            onTeamPress={patient.inTreatment ? () => navigation.navigate('EquipePaciente', { patient }) : null}
                            onStatusPress={patient.canChangeStatus ? () => confirmStatusChange(patient) : null}
                            updatingStatus={updatingPatientId === patient.id}
                        />
                    ))}

                    {/* Mensagem exibida caso a lista filtrada esteja vazia */}
                    {!isLoading && !errorMessage && !filteredPatients.length ? (
                        <Text style={styles.emptyText}>Nenhum paciente encontrado.</Text>
                    ) : null}
                </View>
            </ScrollView>

            {/* Menu inferior persistente com a aba Pacientes ativa */}
            <MenuFisioterapeuta activeTab="Pacientes" navigation={navigation} />
        </SafeAreaView>
    );
}

// Cabeçalho superior com botão de perfil, logo central e botão de notificações
function ProfessionalHeader({ navigation }) {
    return (
        <View style={styles.header}>
            {/* Atalho para o painel principal do fisioterapeuta */}
            <TouchableOpacity
                accessibilityLabel="Voltar ao painel"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('DashboardFisioterapeuta')}
                style={styles.profileButton}
            >
                <Feather name="user" size={20} color="#075FC5" />
            </TouchableOpacity>
            {/* Logomarca central */}
            <AppLogo style={styles.logo} />
            {/* Ícone de notificações */}
            <TouchableOpacity
                accessibilityLabel="Notificações"
                activeOpacity={0.8}
                style={styles.notificationButton}
            >
                <Feather name="bell" size={20} color="#075FC5" />
            </TouchableOpacity>
        </View>
    );
}

// Componente para o campo de busca de paciente por texto
function SearchField({ value, onChangeText }) {
    return (
        <View style={styles.searchField}>
            {/* Ícone de lupa */}
            <Feather name="search" size={20} color="#617087" />
            {/* Campo de digitação de pesquisa */}
            <TextInput
                accessibilityLabel="Buscar paciente"
                autoCapitalize="words"
                onChangeText={onChangeText}
                placeholder="Buscar paciente"
                placeholderTextColor="#8B98A9"
                style={styles.searchInput}
                value={value}
            />
        </View>
    );
}

// Botão de filtro customizado com alternância de estilo ativo/inativo
function FilterButton({ label, selected, onPress }) {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[styles.filter, selected && styles.filterActive]}
        >
            <Text style={[styles.filterText, selected && styles.filterTextActive]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

// Cartão visual que exibe os dados cadastrais básicos de um paciente
function PatientCard({ patient, onPress, onRecordPress, onPlanPress, onTeamPress, onStatusPress, updatingStatus }) {
    return (
        <View style={styles.patientCard}>
        <TouchableOpacity activeOpacity={0.84} onPress={onPress}>
            {/* Linha superior com avatar, nome, e-mail e status */}
            <View style={styles.patientHeader}>
                {/* Avatar circular com iniciais do paciente */}
                <View style={[styles.patientAvatar, { backgroundColor: patient.avatarColor }]}>
                    <Text style={styles.avatarText}>{patient.initials}</Text>
                </View>

                {/* Informações detalhadas do paciente */}
                <View style={styles.patientHeaderInfo}>
                    <View style={styles.nameRow}>
                        <Text numberOfLines={1} style={styles.patientName}>
                            {patient.name}
                        </Text>
                        <View style={styles.moreButton}>
                            <Feather name="more-horizontal" size={20} color="#516074" />
                        </View>
                    </View>
                    {/* E-mail cadastrado */}
                    <Text style={styles.treatment}>{patient.email}</Text>
                    {/* Pílula indicando se está Ativo ou Inativo */}
                    <View style={[styles.statusPill, patient.active ? styles.statusPillActive : styles.statusPillInactive]}>
                        <Text style={[styles.statusText, patient.active ? styles.statusTextActive : styles.statusTextInactive]}>
                            {patient.status}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Linha inferior contendo o CPF do paciente */}
            <View style={styles.sessionRow}>
                <Feather name="calendar" size={15} color="#617087" />
                <Text style={styles.sessionText}>CPF: {patient.cpf}</Text>
            </View>
        </TouchableOpacity>
        {onRecordPress && (
            <TouchableOpacity
                accessibilityLabel={`Abrir prontuário de ${patient.name}`}
                accessibilityRole="button"
                onPress={onRecordPress}
                style={styles.recordButton}
            >
                <Feather name="clipboard" size={17} color="#FFFFFF" />
                <Text style={styles.recordButtonText}>Abrir prontuário</Text>
            </TouchableOpacity>
        )}
        {onPlanPress && <TouchableOpacity onPress={onPlanPress} style={styles.planButton}>
            <Text style={styles.planButtonText}>Editar plano de exercícios</Text>
        </TouchableOpacity>}
        {onTeamPress && <TouchableOpacity onPress={onTeamPress} style={styles.planButton}>
            <Text style={styles.planButtonText}>Equipe de fisioterapeutas</Text>
        </TouchableOpacity>}
        {onStatusPress && (
            <TouchableOpacity
                accessibilityLabel={`${patient.active ? 'Inativar' : 'Reativar'} paciente ${patient.name}`}
                accessibilityRole="button"
                activeOpacity={0.82}
                disabled={updatingStatus}
                onPress={onStatusPress}
                style={[
                    styles.statusActionButton,
                    patient.active ? styles.deactivateButton : styles.activateButton,
                    updatingStatus && styles.disabledButton,
                ]}
            >
                {updatingStatus ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                    <Feather name={patient.active ? 'user-x' : 'user-check'} size={17} color="#FFFFFF" />
                )}
                <Text style={styles.statusActionText}>
                    {updatingStatus ? 'Salvando...' : patient.active ? 'Inativar paciente' : 'Reativar paciente'}
                </Text>
            </TouchableOpacity>
        )}
        </View>
    );
}

// Estilos da tela de Pacientes
const styles = StyleSheet.create({
    recordButton: {
        alignItems: 'center',
        backgroundColor: '#146BE8',
        borderRadius: 8,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
        marginTop: 12,
        minHeight: 42,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    recordButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    planButton: { marginTop: 12, paddingVertical: 10, borderTopColor: '#DFE3E6', borderTopWidth: 1 },
    planButtonText: { color: '#146BE8', fontWeight: '700' },
    statusActionButton: {
        alignItems: 'center',
        borderRadius: 8,
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
        marginTop: 12,
        minHeight: 42,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    deactivateButton: { backgroundColor: '#C43D49' },
    activateButton: { backgroundColor: '#178A61' },
    disabledButton: { opacity: 0.55 },
    statusActionText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    // Contêiner principal da tela
    container: {
        backgroundColor: '#F6FAFD',
        flex: 1,
    },
    // Estilo da barra de cabeçalho
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    // Botão de perfil à esquerda do cabeçalho
    profileButton: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Logomarca centralizada de forma absoluta
    logo: {
        height: 43,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    // Botão de notificações à direita
    notificationButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Espaçamento do conteúdo rolável
    content: {
        paddingBottom: 24,
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    // Título principal da página
    title: {
        color: '#171C1F',
        fontSize: 25,
        fontWeight: '800',
        marginBottom: 15,
    },
    // Caixa de busca de pacientes
    searchField: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#DFE3E6',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        height: 48,
        paddingHorizontal: 15,
    },
    // Campo de entrada de texto
    searchInput: {
        color: '#283544',
        flex: 1,
        fontSize: 14,
        height: '100%',
        marginLeft: 10,
    },
    // Linha que alinha os filtros à esquerda e o botão de adicionar à direita
    filtersRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 14,
    },
    // Agrupamento dos botões de filtro
    filters: {
        flexDirection: 'row',
        gap: 10,
    },
    // Pílula de filtro individual inativa
    filter: {
        alignItems: 'center',
        borderColor: '#C5C6CD',
        borderRadius: 21,
        borderWidth: 1,
        height: 42,
        justifyContent: 'center',
        paddingHorizontal: 17,
    },
    // Pílula de filtro ativa
    filterActive: {
        backgroundColor: '#D6E3FA',
        borderColor: '#D6E3FA',
    },
    // Texto do filtro inativo
    filterText: {
        color: '#4D596A',
        fontSize: 12,
        fontWeight: '600',
    },
    // Texto do filtro ativo
    filterTextActive: {
        color: '#0058BC',
        fontWeight: '700',
    },
    // Botão circular/arredondado para adicionar paciente
    addButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        height: 56,
        justifyContent: 'center',
        width: 56,
    },
    // Espaçamento vertical entre os cartões de paciente
    patientList: {
        gap: 16,
        marginTop: 24,
    },
    // Cartão individual de paciente
    patientCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DFE3E6',
        borderRadius: 12,
        borderWidth: 1,
        elevation: 1,
        minHeight: 195,
        padding: 17,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
    },
    // Cabeçalho interno do cartão de paciente
    patientHeader: {
        flexDirection: 'row',
    },
    // Avatar com as iniciais do paciente
    patientAvatar: {
        alignItems: 'center',
        borderColor: '#EAEEF1',
        borderRadius: 24,
        borderWidth: 2,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    // Texto das iniciais dentro do avatar
    avatarText: {
        color: '#324A70',
        fontSize: 15,
        fontWeight: '800',
    },
    // Informações textuais ao lado do avatar
    patientHeaderInfo: {
        flex: 1,
        marginLeft: 15,
    },
    // Linha com o nome e o botão de opções
    nameRow: {
        alignItems: 'center',
        flexDirection: 'row',
    },
    // Nome do paciente
    patientName: {
        color: '#172239',
        flex: 1,
        fontSize: 16,
        fontWeight: '800',
    },
    // Botão de reticências
    moreButton: {
        alignItems: 'center',
        height: 27,
        justifyContent: 'center',
        width: 27,
    },
    // E-mail do paciente
    treatment: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 3,
    },
    // Pílula indicadora de status do paciente
    statusPill: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        borderRadius: 14,
        height: 28,
        justifyContent: 'center',
        marginTop: 8,
        paddingHorizontal: 10,
    },
    statusPillActive: {
        backgroundColor: 'rgba(112, 251, 187, 0.3)',
    },
    statusPillInactive: {
        backgroundColor: '#FDECEC',
    },
    // Texto do status (Ativo/Inativo)
    statusText: {
        fontSize: 11,
        fontWeight: '700',
    },
    statusTextActive: {
        color: '#087C53',
    },
    statusTextInactive: {
        color: '#B42318',
    },
    // Linha com ícone de calendário e CPF
    sessionRow: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 6,
        marginTop: 17,
    },
    // Texto do CPF
    sessionText: {
        color: '#617087',
        fontSize: 12,
        fontWeight: '600',
    },
    // Rótulo de progresso (caso utilizado)
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    // Estilo da legenda de progresso
    progressLabel: {
        color: '#4D596A',
        fontSize: 12,
        fontWeight: '600',
    },
    // Estilo do valor numérico de progresso
    progressValue: {
        color: '#0058BC',
        fontSize: 12,
        fontWeight: '800',
    },
    // Trilho da barra de progresso
    progressTrack: {
        backgroundColor: '#EAEEF1',
        borderRadius: 4,
        height: 8,
        marginTop: 8,
        overflow: 'hidden',
    },
    // Preenchimento da barra de progresso
    progressFill: {
        borderRadius: 4,
        height: '100%',
    },
    // Mensagem de lista vazia
    emptyText: {
        color: '#64748B',
        fontSize: 14,
        marginTop: 20,
        textAlign: 'center',
    },
    // Banner exibido em caso de erro
    errorBanner: {
        alignItems: 'center',
        backgroundColor: '#FEF3F2',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 10,
        padding: 12,
    },
    // Texto da mensagem de erro
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 12,
    },
});
