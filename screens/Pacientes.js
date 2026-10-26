// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones da biblioteca Feather do Expo
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importação de hooks essenciais do React
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importação dos componentes fundamentais do React Native
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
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
// Hook para escutar quando a tela ganha foco na navegação
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Componente de área segura contra entalhes e barras nativas
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente da logo do Mova App
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Barra de navegação inferior do perfil de Fisioterapeuta
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import ProfileAvatar from '../components/ProfileAvatar/ProfileAvatar';
// Serviço de requisição para listagem de pacientes cadastrados
// Importa os módulos ou valores indicados: import { listPatients, updatePatientStatus } from '../services/fisioterapeuta/pacientes';
import { listPatients, updatePatientStatus } from '../services/fisioterapeuta/pacientes';

// Opções de filtro para o status dos pacientes
// Declara ou atualiza os dados usados por este trecho: const FILTER_OPTIONS = ['Todos', 'Ativos', 'Inativos'];
const FILTER_OPTIONS = ['Todos', 'Ativos', 'Inativos'];

// Função utilitária que formata os dados brutos de um paciente vindos da API
// Define uma função para agrupar este comportamento: function mapPatient(patient, index) {
function mapPatient(patient, index) {
    // Extrai as duas primeiras iniciais do nome do paciente para o avatar
    // Declara ou atualiza os dados usados por este trecho: const initials = String(patient.nome || '')
    const initials = String(patient.nome || '')
        // Continua a instrução iniciada nas linhas anteriores: .split(/\s+/)
        .split(/\s+/)
        // Continua a instrução iniciada nas linhas anteriores: .filter(Boolean)
        .filter(Boolean)
        // Continua a instrução iniciada nas linhas anteriores: .slice(0, 2)
        .slice(0, 2)
        // Continua a instrução iniciada nas linhas anteriores: .map((part) => part.charAt(0))
        .map((part) => part.charAt(0))
        // Continua a instrução iniciada nas linhas anteriores: .join('')
        .join('')
        // Continua a instrução iniciada nas linhas anteriores: .toUpperCase();
        .toUpperCase();

    // Paleta de cores de fundo alternadas para os avatares
    // Declara ou atualiza os dados usados por este trecho: const avatarColors = ['#DDEBFF', '#F3EAFE', '#E7F8F0'];
    const avatarColors = ['#DDEBFF', '#F3EAFE', '#E7F8F0'];

    // Retorna o objeto do paciente estruturado para a interface
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: id: patient.id_usuario,
        id: patient.id_usuario,
        // Continua a instrução iniciada nas linhas anteriores: name: patient.nome,
        name: patient.nome,
        // Continua a instrução iniciada nas linhas anteriores: email: patient.email,
        email: patient.email,
        // Continua a instrução iniciada nas linhas anteriores: cpf: patient.cpf,
        cpf: patient.cpf,
        // Continua a instrução iniciada nas linhas anteriores: birthDate: patient.data_nascimento || '',
        birthDate: patient.data_nascimento || '',
        // Continua a instrução iniciada nas linhas anteriores: active: Number(patient.status) === 0,
        active: Number(patient.status) === 0,
        // Continua a instrução iniciada nas linhas anteriores: inTreatment: Number(patient.status_tratamento) === 1,
        inTreatment: Number(patient.status_tratamento) === 1,
        // Continua a instrução iniciada nas linhas anteriores: canEdit: patient.pode_editar === true,
        canEdit: patient.pode_editar === true,
        // Continua a instrução iniciada nas linhas anteriores: canChangeStatus: patient.pode_alterar_status === true,
        canChangeStatus: patient.pode_alterar_status === true,
        // Continua a instrução iniciada nas linhas anteriores: status: Number(patient.status) === 0 ? 'Ativo' : 'Inativo',
        status: Number(patient.status) === 0 ? 'Ativo' : 'Inativo',
        // Continua a instrução iniciada nas linhas anteriores: initials: initials || 'P',
        initials: initials || 'P',
        // Continua a instrução iniciada nas linhas anteriores: avatarColor: avatarColors[index % avatarColors.length],
        avatarColor: avatarColors[index % avatarColors.length],
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente principal da tela de Pacientes
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Pacientes({ navigation }) {
export default function Pacientes({ navigation }) {
    // Estado para o termo digitado na barra de pesquisa
    // Declara ou atualiza os dados usados por este trecho: const [searchText, setSearchText] = useState('');
    const [searchText, setSearchText] = useState('');
    // Estado para o filtro de status selecionado (Todos, Ativos, Inativos)
    // Declara ou atualiza os dados usados por este trecho: const [selectedFilter, setSelectedFilter] = useState('Todos');
    const [selectedFilter, setSelectedFilter] = useState('Todos');
    // Estado com a lista completa de pacientes retornada pelo backend
    // Declara ou atualiza os dados usados por este trecho: const [patients, setPatients] = useState([]);
    const [patients, setPatients] = useState([]);
    // Estado booleano para controle do spinner de carregamento
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    // Estado para armazenamento de eventuais mensagens de erro
    // Declara ou atualiza os dados usados por este trecho: const [errorMessage, setErrorMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    // ID do paciente cujo status está sendo salvo.
    // Declara ou atualiza os dados usados por este trecho: const [updatingPatientId, setUpdatingPatientId] = useState(null);
    const [updatingPatientId, setUpdatingPatientId] = useState(null);

    // Função assíncrona para buscar a lista de pacientes no servidor
    // Declara ou atualiza os dados usados por este trecho: const loadPatients = useCallback(async () => {
    const loadPatients = useCallback(async () => {
        // Ativa o carregamento
        // Continua a instrução iniciada nas linhas anteriores: setIsLoading(true);
        setIsLoading(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Executa a requisição assíncrona
            // Declara ou atualiza os dados usados por este trecho: const response = await listPatients();
            const response = await listPatients();
            // Mapeia e atualiza a lista de pacientes no estado
            // Continua a instrução iniciada nas linhas anteriores: setPatients((response.pacientes || []).map(mapPatient));
            setPatients((response.pacientes || []).map(mapPatient));
            // Limpa o erro se obtiver sucesso
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage('');
            setErrorMessage('');
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Registra a mensagem de falha
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage(error.message);
            setErrorMessage(error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Desativa o indicador de carregamento
            // Continua a instrução iniciada nas linhas anteriores: setIsLoading(false);
            setIsLoading(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Recarrega os pacientes sempre que a tela voltar a ficar ativa
    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Continua a instrução iniciada nas linhas anteriores: loadPatients();
        loadPatients();
    // Continua a instrução iniciada nas linhas anteriores: }, [loadPatients]));
    }, [loadPatients]));

    // Solicita confirmação e ativa ou inativa a conta do paciente.
    // Declara ou atualiza os dados usados por este trecho: const confirmStatusChange = useCallback((patient) => {
    const confirmStatusChange = useCallback((patient) => {
        // Declara ou atualiza os dados usados por este trecho: const nextStatus = patient.active ? 1 : 0;
        const nextStatus = patient.active ? 1 : 0;
        // Declara ou atualiza os dados usados por este trecho: const action = patient.active ? 'inativar' : 'reativar';
        const action = patient.active ? 'inativar' : 'reativar';

        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: `${patient.active ? 'Inativar' : 'Reativar'} paciente?`,
            `${patient.active ? 'Inativar' : 'Reativar'} paciente?`,
            // Continua a instrução iniciada nas linhas anteriores: patient.active
            patient.active
                // Continua a instrução iniciada nas linhas anteriores: ? `${patient.name} não poderá acessar a conta até ser reativado. O histórico será preservado.`
                ? `${patient.name} não poderá acessar a conta até ser reativado. O histórico será preservado.`
                // Continua a instrução iniciada nas linhas anteriores: : `${patient.name} voltará a ter acesso à conta.`,
                : `${patient.name} voltará a ter acesso à conta.`,
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: patient.active ? 'Inativar' : 'Reativar',
                    text: patient.active ? 'Inativar' : 'Reativar',
                    // Continua a instrução iniciada nas linhas anteriores: style: patient.active ? 'destructive' : 'default',
                    style: patient.active ? 'destructive' : 'default',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                    onPress: async () => {
                        // Continua a instrução iniciada nas linhas anteriores: setUpdatingPatientId(patient.id);
                        setUpdatingPatientId(patient.id);
                        // Organiza o tratamento de erros neste trecho: try {
                        try {
                            // Declara ou atualiza os dados usados por este trecho: const response = await updatePatientStatus(patient.id, nextStatus);
                            const response = await updatePatientStatus(patient.id, nextStatus);
                            // Declara ou atualiza os dados usados por este trecho: const active = Number(response.status ?? nextStatus) === 0;
                            const active = Number(response.status ?? nextStatus) === 0;
                            // Continua a instrução iniciada nas linhas anteriores: setPatients((currentPatients) => currentPatients.map((item) => (
                            setPatients((currentPatients) => currentPatients.map((item) => (
                                // Atribui o valor calculado a partir desta expressão: item.id === patient.id
                                item.id === patient.id
                                    // Continua a instrução iniciada nas linhas anteriores: ? { ...item, active, status: active ? 'Ativo' : 'Inativo' }
                                    ? { ...item, active, status: active ? 'Ativo' : 'Inativo' }
                                    // Continua a instrução iniciada nas linhas anteriores: : item
                                    : item
                            // Fecha a estrutura aberta nas linhas anteriores.
                            )));
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                            Alert.alert(
                                // Continua a instrução iniciada nas linhas anteriores: active ? 'Paciente reativado' : 'Paciente inativado',
                                active ? 'Paciente reativado' : 'Paciente inativado',
                                // Continua a instrução iniciada nas linhas anteriores: response.mensagem?.descricao
                                response.mensagem?.descricao
                                    // Continua a instrução iniciada nas linhas anteriores: || `${patient.name} foi ${active ? 'reativado' : 'inativado'} com sucesso.`,
                                    || `${patient.name} foi ${active ? 'reativado' : 'inativado'} com sucesso.`,
                            // Fecha a estrutura aberta nas linhas anteriores.
                            );
                        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                        } catch (error) {
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                            Alert.alert(
                                // Continua a instrução iniciada nas linhas anteriores: `Não foi possível ${action}`,
                                `Não foi possível ${action}`,
                                // Continua a instrução iniciada nas linhas anteriores: error.message || 'Tente novamente em instantes.',
                                error.message || 'Tente novamente em instantes.',
                            // Fecha a estrutura aberta nas linhas anteriores.
                            );
                        // Continua a instrução iniciada nas linhas anteriores: } finally {
                        } finally {
                            // Continua a instrução iniciada nas linhas anteriores: setUpdatingPatientId(null);
                            setUpdatingPatientId(null);
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ],
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Filtra os pacientes com base na busca textual e no filtro de status
    // Declara ou atualiza os dados usados por este trecho: const filteredPatients = useMemo(() => {
    const filteredPatients = useMemo(() => {
        // Normaliza o termo de busca para comparação
        // Declara ou atualiza os dados usados por este trecho: const query = searchText.trim().toLocaleLowerCase('pt-BR');
        const query = searchText.trim().toLocaleLowerCase('pt-BR');

        // Devolve o resultado desta função: return patients.filter((patient) => {
        return patients.filter((patient) => {
            // Verifica correspondência no nome
            // Declara ou atualiza os dados usados por este trecho: const matchesSearch = !query
            const matchesSearch = !query
                // Continua a instrução iniciada nas linhas anteriores: || patient.name.toLocaleLowerCase('pt-BR').includes(query);
                || patient.name.toLocaleLowerCase('pt-BR').includes(query);
            // Verifica correspondência de status (Todos, Ativo, Inativo)
            // Declara ou atualiza os dados usados por este trecho: const matchesFilter = selectedFilter === 'Todos'
            const matchesFilter = selectedFilter === 'Todos'
                // Continua a instrução iniciada nas linhas anteriores: || (selectedFilter === 'Ativos' && patient.active)
                || (selectedFilter === 'Ativos' && patient.active)
                // Continua a instrução iniciada nas linhas anteriores: || (selectedFilter === 'Inativos' && !patient.active);
                || (selectedFilter === 'Inativos' && !patient.active);

            // Devolve o resultado desta função: return matchesSearch && matchesFilter;
            return matchesSearch && matchesFilter;
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [patients, searchText, selectedFilter]);
    }, [patients, searchText, selectedFilter]);

    // Devolve o resultado desta função: return (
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
                            // Insere este elemento na interface: <FilterButton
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
                        // Insere este elemento na interface: <PatientCard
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cabeçalho superior com botão de perfil, logo central e botão de notificações
// Define uma função para agrupar este comportamento: function ProfessionalHeader({ navigation }) {
function ProfessionalHeader({ navigation }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.header}>
            {/* Atalho para o painel principal do fisioterapeuta */}
            <TouchableOpacity
                accessibilityLabel="Voltar ao painel"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('DashboardFisioterapeuta')}
                style={styles.profileButton}
            >
                <ProfileAvatar color="#075FC5" size={40} />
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente para o campo de busca de paciente por texto
// Define uma função para agrupar este comportamento: function SearchField({ value, onChangeText }) {
function SearchField({ value, onChangeText }) {
    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Botão de filtro customizado com alternância de estilo ativo/inativo
// Define uma função para agrupar este comportamento: function FilterButton({ label, selected, onPress }) {
function FilterButton({ label, selected, onPress }) {
    // Devolve o resultado desta função: return (
    return (
        // Insere este elemento na interface: <TouchableOpacity
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[styles.filter, selected && styles.filterActive]}
        >
            <Text style={[styles.filterText, selected && styles.filterTextActive]}>
                {label}
            </Text>
        </TouchableOpacity>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cartão visual que exibe os dados cadastrais básicos de um paciente
// Define uma função para agrupar este comportamento: function PatientCard({ patient, onPress, onRecordPress, onPlanPress, onTeamPress, onStatusPress, upd
function PatientCard({ patient, onPress, onRecordPress, onPlanPress, onTeamPress, onStatusPress, updatingStatus }) {
    // Devolve o resultado desta função: return (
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
            // Insere este elemento na interface: <TouchableOpacity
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
            // Insere este elemento na interface: <TouchableOpacity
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
                    // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" size="small" />
                    <ActivityIndicator color="#FFFFFF" size="small" />
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Insere este elemento na interface: <Feather name={patient.active ? 'user-x' : 'user-check'} size={17} color="#FFFFFF" />
                    <Feather name={patient.active ? 'user-x' : 'user-check'} size={17} color="#FFFFFF" />
                )}
                <Text style={styles.statusActionText}>
                    {updatingStatus ? 'Salvando...' : patient.active ? 'Inativar paciente' : 'Reativar paciente'}
                </Text>
            </TouchableOpacity>
        )}
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos da tela de Pacientes
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: recordButton: {
    recordButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#146BE8',
        backgroundColor: '#146BE8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 42,
        minHeight: 42,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: recordButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    recordButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: planButton: { marginTop: 12, paddingVertical: 10, borderTopColor: '#DFE3E6', borderTopWidth: 1 },
    planButton: { marginTop: 12, paddingVertical: 10, borderTopColor: '#DFE3E6', borderTopWidth: 1 },
    // Continua a instrução iniciada nas linhas anteriores: planButtonText: { color: '#146BE8', fontWeight: '700' },
    planButtonText: { color: '#146BE8', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: statusActionButton: {
    statusActionButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 42,
        minHeight: 42,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: deactivateButton: { backgroundColor: '#C43D49' },
    deactivateButton: { backgroundColor: '#C43D49' },
    // Continua a instrução iniciada nas linhas anteriores: activateButton: { backgroundColor: '#178A61' },
    activateButton: { backgroundColor: '#178A61' },
    // Continua a instrução iniciada nas linhas anteriores: disabledButton: { opacity: 0.55 },
    disabledButton: { opacity: 0.55 },
    // Continua a instrução iniciada nas linhas anteriores: statusActionText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    statusActionText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    // Contêiner principal da tela
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFD',
        backgroundColor: '#F6FAFD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo da barra de cabeçalho
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 64,
        height: 64,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de perfil à esquerda do cabeçalho
    // Continua a instrução iniciada nas linhas anteriores: profileButton: {
    profileButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F2FF',
        backgroundColor: '#E8F2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Logomarca centralizada de forma absoluta
    // Continua a instrução iniciada nas linhas anteriores: logo: {
    logo: {
        // Continua a instrução iniciada nas linhas anteriores: height: 43,
        height: 43,
        // Continua a instrução iniciada nas linhas anteriores: left: '50%',
        left: '50%',
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: transform: [{ translateX: -42 }],
        transform: [{ translateX: -42 }],
        // Continua a instrução iniciada nas linhas anteriores: width: 84,
        width: 84,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de notificações à direita
    // Continua a instrução iniciada nas linhas anteriores: notificationButton: {
    notificationButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento do conteúdo rolável
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 24,
        paddingBottom: 24,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 10,
        paddingTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título principal da página
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 25,
        fontSize: 25,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 15,
        marginBottom: 15,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Caixa de busca de pacientes
    // Continua a instrução iniciada nas linhas anteriores: searchField: {
    searchField: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DFE3E6',
        borderColor: '#DFE3E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 15,
        paddingHorizontal: 15,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Campo de entrada de texto
    // Continua a instrução iniciada nas linhas anteriores: searchInput: {
    searchInput: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#283544',
        color: '#283544',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 10,
        marginLeft: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha que alinha os filtros à esquerda e o botão de adicionar à direita
    // Continua a instrução iniciada nas linhas anteriores: filtersRow: {
    filtersRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Agrupamento dos botões de filtro
    // Continua a instrução iniciada nas linhas anteriores: filters: {
    filters: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de filtro individual inativa
    // Continua a instrução iniciada nas linhas anteriores: filter: {
    filter: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#C5C6CD',
        borderColor: '#C5C6CD',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 21,
        borderRadius: 21,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 42,
        height: 42,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 17,
        paddingHorizontal: 17,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de filtro ativa
    // Continua a instrução iniciada nas linhas anteriores: filterActive: {
    filterActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#D6E3FA',
        backgroundColor: '#D6E3FA',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D6E3FA',
        borderColor: '#D6E3FA',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do filtro inativo
    // Continua a instrução iniciada nas linhas anteriores: filterText: {
    filterText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#4D596A',
        color: '#4D596A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do filtro ativo
    // Continua a instrução iniciada nas linhas anteriores: filterTextActive: {
    filterTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão circular/arredondado para adicionar paciente
    // Continua a instrução iniciada nas linhas anteriores: addButton: {
    addButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 56,
        height: 56,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 56,
        width: 56,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento vertical entre os cartões de paciente
    // Continua a instrução iniciada nas linhas anteriores: patientList: {
    patientList: {
        // Continua a instrução iniciada nas linhas anteriores: gap: 16,
        gap: 16,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 24,
        marginTop: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão individual de paciente
    // Continua a instrução iniciada nas linhas anteriores: patientCard: {
    patientCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DFE3E6',
        borderColor: '#DFE3E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 1,
        elevation: 1,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 195,
        minHeight: 195,
        // Continua a instrução iniciada nas linhas anteriores: padding: 17,
        padding: 17,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#9AA9BA',
        shadowColor: '#9AA9BA',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 3 },
        shadowOffset: { width: 0, height: 3 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.06,
        shadowOpacity: 0.06,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho interno do cartão de paciente
    // Continua a instrução iniciada nas linhas anteriores: patientHeader: {
    patientHeader: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Avatar com as iniciais do paciente
    // Continua a instrução iniciada nas linhas anteriores: patientAvatar: {
    patientAvatar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#EAEEF1',
        borderColor: '#EAEEF1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 24,
        borderRadius: 24,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 2,
        borderWidth: 2,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto das iniciais dentro do avatar
    // Continua a instrução iniciada nas linhas anteriores: avatarText: {
    avatarText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#324A70',
        color: '#324A70',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Informações textuais ao lado do avatar
    // Continua a instrução iniciada nas linhas anteriores: patientHeaderInfo: {
    patientHeaderInfo: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 15,
        marginLeft: 15,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha com o nome e o botão de opções
    // Continua a instrução iniciada nas linhas anteriores: nameRow: {
    nameRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Nome do paciente
    // Continua a instrução iniciada nas linhas anteriores: patientName: {
    patientName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#172239',
        color: '#172239',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de reticências
    // Continua a instrução iniciada nas linhas anteriores: moreButton: {
    moreButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 27,
        height: 27,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 27,
        width: 27,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // E-mail do paciente
    // Continua a instrução iniciada nas linhas anteriores: treatment: {
    treatment: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula indicadora de status do paciente
    // Continua a instrução iniciada nas linhas anteriores: statusPill: {
    statusPill: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-start',
        alignSelf: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: 28,
        height: 28,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusPillActive: {
    statusPillActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(112, 251, 187, 0.3)',
        backgroundColor: 'rgba(112, 251, 187, 0.3)',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusPillInactive: {
    statusPillInactive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FDECEC',
        backgroundColor: '#FDECEC',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do status (Ativo/Inativo)
    // Continua a instrução iniciada nas linhas anteriores: statusText: {
    statusText: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusTextActive: {
    statusTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#087C53',
        color: '#087C53',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusTextInactive: {
    statusTextInactive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#B42318',
        color: '#B42318',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha com ícone de calendário e CPF
    // Continua a instrução iniciada nas linhas anteriores: sessionRow: {
    sessionRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 17,
        marginTop: 17,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do CPF
    // Continua a instrução iniciada nas linhas anteriores: sessionText: {
    sessionText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#617087',
        color: '#617087',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo de progresso (caso utilizado)
    // Continua a instrução iniciada nas linhas anteriores: progressHeader: {
    progressHeader: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 16,
        marginTop: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo da legenda de progresso
    // Continua a instrução iniciada nas linhas anteriores: progressLabel: {
    progressLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#4D596A',
        color: '#4D596A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do valor numérico de progresso
    // Continua a instrução iniciada nas linhas anteriores: progressValue: {
    progressValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Trilho da barra de progresso
    // Continua a instrução iniciada nas linhas anteriores: progressTrack: {
    progressTrack: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAEEF1',
        backgroundColor: '#EAEEF1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 4,
        borderRadius: 4,
        // Continua a instrução iniciada nas linhas anteriores: height: 8,
        height: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Preenchimento da barra de progresso
    // Continua a instrução iniciada nas linhas anteriores: progressFill: {
    progressFill: {
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 4,
        borderRadius: 4,
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Mensagem de lista vazia
    // Continua a instrução iniciada nas linhas anteriores: emptyText: {
    emptyText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 20,
        marginTop: 20,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Banner exibido em caso de erro
    // Continua a instrução iniciada nas linhas anteriores: errorBanner: {
    errorBanner: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FEF3F2',
        backgroundColor: '#FEF3F2',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
        // Continua a instrução iniciada nas linhas anteriores: padding: 12,
        padding: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da mensagem de erro
    // Continua a instrução iniciada nas linhas anteriores: errorText: {
    errorText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#B42318',
        color: '#B42318',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
