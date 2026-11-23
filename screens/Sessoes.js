// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones da biblioteca Feather do Expo
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importação de hooks fundamentais do React
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importação de componentes estruturais e visuais do React Native
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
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
// Hook para detectar quando a tela ganha foco na navegação
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Componente de área segura para lidar com entalhes e barras do dispositivo
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente que exibe a logomarca do Mova App
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Menu inferior de navegação do perfil fisioterapeuta
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import ProfileAvatar from '../components/ProfileAvatar/ProfileAvatar';
// Serviço para consulta da listagem de sessões do fisioterapeuta
// Importa os módulos ou valores indicados: import { listSessions } from '../services/fisioterapeuta/sessoes';
import { listSessions } from '../services/fisioterapeuta/sessoes';

// Opções de filtro temporal disponíveis na interface
// Declara ou atualiza os dados usados por este trecho: const FILTER_OPTIONS = ['Hoje', 'Semana', 'Todas'];
const FILTER_OPTIONS = ['Hoje', 'Semana', 'Todas'];
// Períodos de agrupamento para exibição das sessões

// Função utilitária para gerar data ISO local com deslocamento em dias
// Define uma função para agrupar este comportamento: function localIsoDate(offset = 0) {
function localIsoDate(offset = 0) {
    // Declara ou atualiza os dados usados por este trecho: const date = new Date();
    const date = new Date();
    // Continua a instrução iniciada nas linhas anteriores: date.setDate(date.getDate() + offset);
    date.setDate(date.getDate() + offset);
    // toISOString usa UTC e pode trocar o dia no fuso do Brasil.
    // Declara ou atualiza os dados usados por este trecho: const year = date.getFullYear();
    const year = date.getFullYear();
    // Declara ou atualiza os dados usados por este trecho: const month = String(date.getMonth() + 1).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    // Declara ou atualiza os dados usados por este trecho: const day = String(date.getDate()).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    // Devolve o resultado desta função: return `${year}-${month}-${day}`;
    return `${year}-${month}-${day}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function parseLocalDate(value) {
function parseLocalDate(value) {
    // Controla este caminho condicional: if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return null;
    // Declara ou atualiza os dados usados por este trecho: const [year, month, day] = value.split('-').map(Number);
    const [year, month, day] = value.split('-').map(Number);
    // Declara ou atualiza os dados usados por este trecho: const date = new Date(year, month - 1, day, 12);
    const date = new Date(year, month - 1, day, 12);
    // Controla este caminho condicional: if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        // Devolve o resultado desta função: return null;
        return null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return date;
    return date;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Função utilitária para formatar a data por extenso em português
// Define uma função para agrupar este comportamento: function formatDate(date) {
function formatDate(date) {
    // Declara ou atualiza os dados usados por este trecho: const localDate = parseLocalDate(date);
    const localDate = parseLocalDate(date);
    // Controla este caminho condicional: if (!localDate) return '';
    if (!localDate) return '';
    // Devolve o resultado desta função: return new Intl.DateTimeFormat('pt-BR', {
    return new Intl.DateTimeFormat('pt-BR', {
        // Continua a instrução iniciada nas linhas anteriores: day: '2-digit',
        day: '2-digit',
        // Continua a instrução iniciada nas linhas anteriores: month: 'long',
        month: 'long',
    // Continua a instrução iniciada nas linhas anteriores: }).format(localDate);
    }).format(localDate);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Mapeia os dados da sessão retornados pela API para o formato esperado pelo componente visual
// Define uma função para agrupar este comportamento: function mapSessionGroup(item) {
function mapSessionGroup(item) {
    // Extrai o objeto da próxima sessão agendada
    // Declara ou atualiza os dados usados por este trecho: const nextSession = item.proxima_sessao;
    const nextSession = item.proxima_sessao;
    // O tratamento foi concluído quando todas as sessões foram realizadas.
    // Declara ou atualiza os dados usados por este trecho: const concluded = !nextSession
    const concluded = !nextSession
        // Continua a instrução iniciada nas linhas anteriores: && Number(item.sessoes_ativas) === 0
        && Number(item.sessoes_ativas) === 0
        // Continua a instrução iniciada nas linhas anteriores: && Number(item.sessoes_realizadas) > 0;
        && Number(item.sessoes_realizadas) > 0;
    // Obtém a data da próxima sessão
    // Declara ou atualiza os dados usados por este trecho: const date = nextSession?.data;
    const date = nextSession?.data;
    // Retorna o objeto estruturado para exibição em lista
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: id: item.id_paciente,
        id: item.id_paciente,
        // Continua a instrução iniciada nas linhas anteriores: dateIso: date || null,
        dateIso: date || null,
        // Continua a instrução iniciada nas linhas anteriores: date: formatDate(date),
        date: formatDate(date),
        // Continua a instrução iniciada nas linhas anteriores: time: nextSession ? String(nextSession.hora || '--:--').slice(0, 5) : null,
        time: nextSession ? String(nextSession.hora || '--:--').slice(0, 5) : null,
        // Continua a instrução iniciada nas linhas anteriores: patient: item.nome_paciente,
        patient: item.nome_paciente,
        initials: String(item.nome_paciente || 'P')
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((name) => name[0])
            .join('')
            .toUpperCase(),
        // Continua a instrução iniciada nas linhas anteriores: status: nextSession ? 'Próxima' : concluded ? 'Concluída' : 'Sem agenda',
        status: nextSession ? 'Próxima' : concluded ? 'Concluída' : 'Sem agenda',
        // Continua a instrução iniciada nas linhas anteriores: detail: `${item.sessoes_ativas} ativas • ${item.sessoes_realizadas} realizadas`,
        detail: `${item.sessoes_ativas} ativas • ${item.sessoes_realizadas} realizadas`,
        // Continua a instrução iniciada nas linhas anteriores: statusColor: nextSession ? '#1471E6' : concluded ? '#087C53' : '#64748B',
        statusColor: nextSession ? '#1471E6' : concluded ? '#087C53' : '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: concluded,
        concluded,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function compareSessions(first, second) {
function compareSessions(first, second) {
    // Controla este caminho condicional: if (!first.dateIso) return second.dateIso ? 1 : first.patient.localeCompare(second.patient, 'pt-BR');
    if (!first.dateIso) return second.dateIso ? 1 : first.patient.localeCompare(second.patient, 'pt-BR');
    // Controla este caminho condicional: if (!second.dateIso) return -1;
    if (!second.dateIso) return -1;
    // Devolve o resultado desta função: return first.dateIso.localeCompare(second.dateIso)
    return first.dateIso.localeCompare(second.dateIso)
        // Continua a instrução iniciada nas linhas anteriores: || first.time.localeCompare(second.time)
        || first.time.localeCompare(second.time)
        // Continua a instrução iniciada nas linhas anteriores: || first.patient.localeCompare(second.patient, 'pt-BR');
        || first.patient.localeCompare(second.patient, 'pt-BR');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente principal da tela de listagem de Sessões
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Sessoes({ navigation }) {
export default function Sessoes({ navigation }) {
    // Estado do filtro selecionado (Hoje, Semana, Todas)
    // Declara ou atualiza os dados usados por este trecho: const [selectedFilter, setSelectedFilter] = useState('Hoje');
    const [selectedFilter, setSelectedFilter] = useState('Hoje');
    // Estado do texto de pesquisa digitado pelo usuário
    // Declara ou atualiza os dados usados por este trecho: const [searchText, setSearchText] = useState('');
    const [searchText, setSearchText] = useState('');
    // Lista de sessões recuperadas do backend
    // Declara ou atualiza os dados usados por este trecho: const [sessions, setSessions] = useState([]);
    const [sessions, setSessions] = useState([]);
    // Indicador visual de carregamento
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    // Mensagem de erro caso a requisição falhe
    // Declara ou atualiza os dados usados por este trecho: const [errorMessage, setErrorMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const today = localIsoDate();
    const today = localIsoDate();
    // Declara ou atualiza os dados usados por este trecho: const lastDayOfWeek = localIsoDate(6);
    const lastDayOfWeek = localIsoDate(6);

    // Função de carregamento das sessões via API
    // Declara ou atualiza os dados usados por este trecho: const loadSessions = useCallback(async () => {
    const loadSessions = useCallback(async () => {
        // Ativa o estado de carregamento
        // Continua a instrução iniciada nas linhas anteriores: setIsLoading(true);
        setIsLoading(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Executa a requisição assíncrona para buscar as sessões
            // Declara ou atualiza os dados usados por este trecho: const response = await listSessions();
            const response = await listSessions();
            // Mapeia e armazena os dados no estado local
            // Continua a instrução iniciada nas linhas anteriores: setSessions((response.sessoes || []).map(mapSessionGroup).sort(compareSessions));
            setSessions((response.sessoes || []).map(mapSessionGroup).sort(compareSessions));
            // Limpa mensagens de erro prévias
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage('');
            setErrorMessage('');
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Registra a mensagem de erro retornada
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage(error.message);
            setErrorMessage(error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Finaliza o estado de carregamento
            // Continua a instrução iniciada nas linhas anteriores: setIsLoading(false);
            setIsLoading(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Recarrega as sessões toda vez que a tela ganha foco
    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Continua a instrução iniciada nas linhas anteriores: loadSessions();
        loadSessions();
    // Continua a instrução iniciada nas linhas anteriores: }, [loadSessions]));
    }, [loadSessions]));

    // A API devolve apenas a próxima sessão de cada paciente.
    // Declara ou atualiza os dados usados por este trecho: const filteredSessions = useMemo(() => {
    const filteredSessions = useMemo(() => {
        // Declara ou atualiza os dados usados por este trecho: const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');
        // Devolve o resultado desta função: return sessions.filter((session) => (
        return sessions.filter((session) => (
            // Abre ou continua uma estrutura de dados ou chamada: (!normalizedSearch || session.patient.toLocaleLowerCase('pt-BR').includes(normalizedSearch))
            (!normalizedSearch || session.patient.toLocaleLowerCase('pt-BR').includes(normalizedSearch))
            // Continua a instrução iniciada nas linhas anteriores: && (
            && (
                // Atribui o valor calculado a partir desta expressão: selectedFilter === 'Todas'
                selectedFilter === 'Todas'
                // Continua a instrução iniciada nas linhas anteriores: || (session.dateIso && session.dateIso >= today && (
                || (session.dateIso && session.dateIso >= today && (
                    // Atribui o valor calculado a partir desta expressão: selectedFilter === 'Hoje' ? session.dateIso === today : session.dateIso <= lastDayOfWeek
                    selectedFilter === 'Hoje' ? session.dateIso === today : session.dateIso <= lastDayOfWeek
                // Fecha a estrutura aberta nas linhas anteriores.
                ))
            // Fecha a estrutura aberta nas linhas anteriores.
            )
        // Fecha a estrutura aberta nas linhas anteriores.
        ));
    // Continua a instrução iniciada nas linhas anteriores: }, [searchText, selectedFilter, sessions, today, lastDayOfWeek]);
    }, [searchText, selectedFilter, sessions, today, lastDayOfWeek]);

    // Declara ou atualiza os dados usados por este trecho: const groupedSessions = useMemo(() => {
    const groupedSessions = useMemo(() => {
        // Declara ou atualiza os dados usados por este trecho: const groups = [];
        const groups = [];
        // Repete este bloco conforme a condição indicada: for (const session of filteredSessions) {
        for (const session of filteredSessions) {
            // Declara ou atualiza os dados usados por este trecho: const previous = groups[groups.length - 1];
            const previous = groups[groups.length - 1];
            // Declara ou atualiza os dados usados por este trecho: const groupKey = session.dateIso || (session.concluded ? 'concluidas' : 'sem-agendamento');
            const groupKey = session.dateIso || (session.concluded ? 'concluidas' : 'sem-agendamento');
            // Controla este caminho condicional: if (previous?.key === groupKey) {
            if (previous?.key === groupKey) {
                // Continua a instrução iniciada nas linhas anteriores: previous.sessions.push(session);
                previous.sessions.push(session);
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Declara ou atualiza os dados usados por este trecho: const localDate = parseLocalDate(session.dateIso);
                const localDate = parseLocalDate(session.dateIso);
                // Declara ou atualiza os dados usados por este trecho: const title = !localDate ? session.concluded ? 'Concluídas' : 'Sem agendamento'
                const title = !localDate ? session.concluded ? 'Concluídas' : 'Sem agendamento'
                    // Continua a instrução iniciada nas linhas anteriores: : session.dateIso === today ? 'Hoje'
                    : session.dateIso === today ? 'Hoje'
                        // Continua a instrução iniciada nas linhas anteriores: : session.dateIso === localIsoDate(1) ? 'Amanhã'
                        : session.dateIso === localIsoDate(1) ? 'Amanhã'
                            // Continua a instrução iniciada nas linhas anteriores: : new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(localDate);
                            : new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(localDate);
                // Continua a instrução iniciada nas linhas anteriores: groups.push({ key: groupKey, dateIso: session.dateIso, title, date: session.date, sessions: [session] });
                groups.push({ key: groupKey, dateIso: session.dateIso, title, date: session.date, sessions: [session] });
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Devolve o resultado desta função: return groups;
        return groups;
    // Continua a instrução iniciada nas linhas anteriores: }, [filteredSessions, today]);
    }, [filteredSessions, today]);

    // Devolve o resultado desta função: return (
    return (
        // Contêiner principal com área segura
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Configuração da barra de status do dispositivo */}
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFE" />

            {/* Cabeçalho superior com perfil, logo e notificações */}
            <SessionsHeader navigation={navigation} />

            {/* Conteúdo rolável da tela */}
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Linha de título e botão de ação para criar nova sessão */}
                <View style={styles.titleRow}>
                    <Text style={styles.title}>Sessões</Text>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('NovaSessao')}
                        style={styles.newSessionButton}
                    >
                        <Feather name="plus" size={22} color="#FFFFFF" />
                        <Text style={styles.newSessionText}>Nova sessão</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="Abrir agenda e lista de espera"
                    onPress={() => navigation.navigate('AgendaFisioterapeuta')}
                    style={[styles.newSessionButton, styles.agendaButton]}
                >
                    <Feather name="list" size={19} color="#FFFFFF" />
                    <Text style={styles.newSessionText}>Agenda e lista de espera</Text>
                </TouchableOpacity>

                {/* Campo de pesquisa de pacientes/sessões */}
                <SearchField value={searchText} onChangeText={setSearchText} />

                {/* Filtros em formato de pílula (chips) */}
                <View style={styles.filters}>
                    {FILTER_OPTIONS.map((option) => {
                        // Verifica se este filtro é o que está selecionado
                        // Declara ou atualiza os dados usados por este trecho: const isSelected = selectedFilter === option;
                        const isSelected = selectedFilter === option;

                        // Devolve o resultado desta função: return (
                        return (
                            // Insere este elemento na interface: <TouchableOpacity
                            <TouchableOpacity
                                key={option}
                                activeOpacity={0.8}
                                onPress={() => setSelectedFilter(option)}
                                style={[styles.filter, isSelected && styles.filterActive]}
                            >
                                <Text style={[styles.filterText, isSelected && styles.filterTextActive]}>
                                    {option}
                                </Text>
                            </TouchableOpacity>
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    })}
                </View>

                {/* Indicador de carregamento */}
                {isLoading ? <ActivityIndicator color="#1471E6" style={styles.loader} /> : null}
                {/* Banner de erro com ação para tentar novamente */}
                {errorMessage ? (
                    <TouchableOpacity onPress={loadSessions} style={styles.errorBanner}>
                        <Text style={styles.errorText}>{errorMessage}</Text>
                        <Feather name="refresh-cw" size={16} color="#B42318" />
                    </TouchableOpacity>
                ) : null}

                {!isLoading && !errorMessage && !filteredSessions.length ? (
                    <Text style={styles.emptyText}>
                        {searchText.trim() ? 'Nenhum paciente encontrado.' : 'Nenhuma próxima sessão neste filtro.'}
                    </Text>
                ) : null}

                {/* Renderização das próximas sessões agrupadas pela data correta */}
                {groupedSessions.map((group) => (
                    // Insere este elemento na interface: <SessionPeriod
                    <SessionPeriod
                        key={group.key}
                        title={group.title}
                        date={group.date}
                        sessions={group.sessions}
                        featuredId={filteredSessions.find((session) => session.dateIso)?.id}
                        navigation={navigation}
                    />
                ))}
            </ScrollView>

            {/* Barra de navegação inferior ativa na aba Sessões */}
            <MenuFisioterapeuta activeTab="Sessoes" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente do cabeçalho superior com avatar, logo centralizada e sino de notificações
// Define uma função para agrupar este comportamento: function SessionsHeader({ navigation }) {
function SessionsHeader({ navigation }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.header}>
            {/* Ícone de perfil do usuário */}
            <TouchableOpacity
                accessibilityLabel="Abrir perfil do usuário"
                accessibilityRole="button"
                onPress={() => navigation.navigate('Perfil')}
                style={styles.profileButton}
            >
                <ProfileAvatar color="#0867CF" size={44} />
            </TouchableOpacity>
            {/* Logomarca centralizada */}
            <AppLogo style={styles.logo} />
            {/* Botão de notificações */}
            <TouchableOpacity
                accessibilityLabel="Abrir notificações"
                accessibilityRole="button"
                onPress={() => navigation.navigate('Notificacoes')}
                style={styles.bellButton}
            >
                <Feather name="bell" size={21} color="#0867CF" />
            </TouchableOpacity>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente do campo de texto com ícone de busca
// Define uma função para agrupar este comportamento: function SearchField({ value, onChangeText }) {
function SearchField({ value, onChangeText }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.searchField}>
            <Feather name="search" size={24} color="#526276" />
            <TextInput
                onChangeText={onChangeText}
                placeholder="Pesquisar sessões..."
                placeholderTextColor="#748299"
                style={styles.searchInput}
                value={value}
            />
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente para agrupar e exibir sessões de um determinado período (Hoje/Amanhã)
// Define uma função para agrupar este comportamento: function SessionPeriod({ title, date, sessions, featuredId }) {
function SessionPeriod({ title, date, sessions, featuredId, navigation }) {
    // Se não houver nenhuma sessão no período, não renderiza nada
    // Controla este caminho condicional: if (!sessions.length) return null;
    if (!sessions.length) return null;

    // Devolve o resultado desta função: return (
    return (
        <View>
            {/* Cabeçalho da seção com o nome do período e a data formatada */}
            <View style={styles.periodHeader}>
                <Text style={styles.periodTitle}>{title}</Text>
                {date ? <Text style={styles.periodDate}>{date}</Text> : null}
            </View>

            {/* Lista de cartões de sessão do período */}
            {sessions.map((session) => (
                // Insere este elemento na interface: <SessionCard key={session.id} session={session} featured={session.id === featuredId} />
                <SessionCard
                    key={`${session.id}-${session.dateIso || 'sem-data'}-${session.time || 'sem-hora'}`}
                    session={session}
                    featured={session.id === featuredId}
                    onPress={() => navigation.navigate('EvolucaoPaciente', {
                        patient: {
                            id: session.id,
                            name: session.patient,
                            initials: session.initials,
                            inTreatment: true,
                        },
                    })}
                />
            ))}
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente individual de cartão de sessão com horário, paciente e status
// Define uma função para agrupar este comportamento: function SessionCard({ session, featured }) {
function SessionCard({ session, featured, onPress }) {
    // Devolve o resultado desta função: return (
    return (
        <TouchableOpacity
            accessibilityHint="Abre o prontuário e a evolução do paciente"
            accessibilityLabel={`Abrir sessão de ${session.patient}`}
            accessibilityRole="button"
            activeOpacity={0.78}
            onPress={onPress}
            style={[styles.sessionCard, featured && styles.featuredCard]}
        >
            {/* Caixa com o horário da sessão ou confirmação de conclusão. */}
            <View style={[styles.timeBox, featured && styles.featuredTimeBox]}>
                {session.concluded ? (
                    // Insere este elemento na interface: <Feather name="check" size={22} color="#087C53" />
                    <Feather name="check" size={22} color="#087C53" />
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    <Text style={[styles.timeText, featured && styles.featuredTimeText]}>
                        {session.time || '--:--'}
                    </Text>
                )}
            </View>

            {/* Informações textuais da sessão e nome do paciente */}
            <View style={styles.sessionInfo}>
                <Text style={styles.patientName}>{session.patient}</Text>
                {session.status ? (
                    // Insere este elemento na interface: <Text style={[
                    <Text style={[
                        styles.status,
                        session.concluded ? styles.statusCompleted : !session.dateIso && styles.statusUnscheduled,
                        { color: session.statusColor },
                    ]}>
                        {session.status}
                    </Text>
                ) : null}
            </View>

            {/* Linha divisória interna do cartão */}
            <View style={styles.cardDivider} />
            {/* Detalhe de sessões e botão de acesso */}
            <View style={styles.cardFooter}>
                <Text style={styles.sessionDetail}>{session.detail}</Text>
                <View style={styles.cardAction}>
                    <Text style={styles.cardActionText}>Ver prontuário</Text>
                    <Feather name="chevron-right" size={16} color="#1471E6" />
                </View>
            </View>
        </TouchableOpacity>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Definições de estilos CSS-in-JS da tela
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Estilo do contêiner raiz
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFE',
        backgroundColor: '#F6FAFE',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo da barra de cabeçalho
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F0F4F7',
        backgroundColor: '#F0F4F7',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 64,
        height: 64,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Avatar circular do usuário
    // Continua a instrução iniciada nas linhas anteriores: avatar: {
    avatar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E5E9EC',
        backgroundColor: '#E5E9EC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 22,
        borderRadius: 22,
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Posicionamento absoluto central da logo
    // Continua a instrução iniciada nas linhas anteriores: logo: {
    logo: {
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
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
    profileButton: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    // Botão do sino de notificações
    bellButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento do conteúdo rolável
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 22,
        paddingBottom: 22,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 20,
        paddingTop: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de título e botão de ação
    // Continua a instrução iniciada nas linhas anteriores: titleRow: {
    titleRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: flexWrap: 'wrap',
        flexWrap: 'wrap',
        // Continua a instrução iniciada nas linhas anteriores: gap: 12,
        gap: 12,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do título da tela
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#09245A',
        color: '#09245A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 28,
        fontSize: 28,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão para criar nova sessão
    // Continua a instrução iniciada nas linhas anteriores: newSessionButton: {
    newSessionButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1268E8',
        backgroundColor: '#1268E8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: height: 49,
        height: 49,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    agendaButton: {
        marginTop: 12,
    },
    // Texto do botão de nova sessão
    // Continua a instrução iniciada nas linhas anteriores: newSessionText: {
    newSessionText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Campo de entrada da pesquisa
    // Continua a instrução iniciada nas linhas anteriores: searchField: {
    searchField: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD8E8',
        borderColor: '#CBD8E8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 54,
        height: 54,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 17,
        marginTop: 17,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 13,
        paddingHorizontal: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo do TextInput de pesquisa
    // Continua a instrução iniciada nas linhas anteriores: searchInput: {
    searchInput: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#334155',
        color: '#334155',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 13,
        marginLeft: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner dos botões de filtro
    // Continua a instrução iniciada nas linhas anteriores: filters: {
    filters: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 9,
        gap: 9,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 17,
        marginTop: 17,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de filtro individual inativa
    // Continua a instrução iniciada nas linhas anteriores: filter: {
    filter: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#C5D0DD',
        borderColor: '#C5D0DD',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 22,
        borderRadius: 22,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 42,
        height: 42,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: minWidth: 80,
        minWidth: 80,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo da pílula de filtro ativa
    // Continua a instrução iniciada nas linhas anteriores: filterActive: {
    filterActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#D9E8FF',
        backgroundColor: '#D9E8FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D9E8FF',
        borderColor: '#D9E8FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do filtro inativo
    // Continua a instrução iniciada nas linhas anteriores: filterText: {
    filterText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#536275',
        color: '#536275',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do filtro ativo
    // Continua a instrução iniciada nas linhas anteriores: filterTextActive: {
    filterTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#284260',
        color: '#284260',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho do agrupador de período
    // Continua a instrução iniciada nas linhas anteriores: periodHeader: {
    periodHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-start',
        alignItems: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: gap: 2,
        gap: 2,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 20,
        marginTop: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do período (Hoje/Amanhã)
    // Continua a instrução iniciada nas linhas anteriores: periodTitle: {
    periodTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#09245A',
        color: '#09245A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: textTransform: 'capitalize',
        textTransform: 'capitalize',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Data textual do período
    // Continua a instrução iniciada nas linhas anteriores: periodDate: {
    periodDate: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#728096',
        color: '#728096',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de sessão individual
    // Continua a instrução iniciada nas linhas anteriores: sessionCard: {
    sessionCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D6E0EB',
        borderColor: '#D6E0EB',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: flexWrap: 'wrap',
        flexWrap: 'wrap',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 110,
        minHeight: 110,
        // Continua a instrução iniciada nas linhas anteriores: padding: 13,
        padding: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Destaque visual para o primeiro cartão de sessão
    // Continua a instrução iniciada nas linhas anteriores: featuredCard: {
    featuredCard: {
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#1471E6',
        borderColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 2,
        borderWidth: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Caixa azul clara com o horário da sessão
    // Continua a instrução iniciada nas linhas anteriores: timeBox: {
    timeBox: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E6F0FF',
        backgroundColor: '#E6F0FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 9,
        borderRadius: 9,
        // Continua a instrução iniciada nas linhas anteriores: height: 39,
        height: 39,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 65,
        width: 65,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Caixa de horário destacada
    // Continua a instrução iniciada nas linhas anteriores: featuredTimeBox: {
    featuredTimeBox: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1471E6',
        backgroundColor: '#1471E6',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do horário
    // Continua a instrução iniciada nas linhas anteriores: timeText: {
    timeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1471E6',
        color: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do horário em destaque
    // Continua a instrução iniciada nas linhas anteriores: featuredTimeText: {
    featuredTimeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Informações centrais do cartão
    // Continua a instrução iniciada nas linhas anteriores: sessionInfo: {
    sessionInfo: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 12,
        marginLeft: 12,
        // Continua a instrução iniciada nas linhas anteriores: minWidth: 0,
        minWidth: 0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Nome do paciente da sessão
    // Continua a instrução iniciada nas linhas anteriores: patientName: {
    patientName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Tag de status da sessão
    // Continua a instrução iniciada nas linhas anteriores: status: {
    status: {
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-start',
        alignSelf: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F9EF',
        backgroundColor: '#E4F9EF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 9,
        paddingHorizontal: 9,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 4,
        paddingVertical: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusUnscheduled: {
    statusUnscheduled: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EEF2F6',
        backgroundColor: '#EEF2F6',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusCompleted: {
    statusCompleted: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E4F9EF',
        backgroundColor: '#E4F9EF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha divisória horizontal dentro do card
    // Continua a instrução iniciada nas linhas anteriores: cardDivider: {
    cardDivider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E0E7EF',
        backgroundColor: '#E0E7EF',
        // Continua a instrução iniciada nas linhas anteriores: height: 1,
        height: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 10,
        marginTop: 10,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rodapé do cartão com detalhes e ação
    cardFooter: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        width: '100%',
    },
    // Detalhe de sessões na parte inferior do card
    // Continua a instrução iniciada nas linhas anteriores: sessionDetail: {
    sessionDetail: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#68778E',
        color: '#68778E',
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ação rápida para acessar o prontuário
    cardAction: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 4,
    },
    // Texto do link de acesso
    cardActionText: {
        color: '#1471E6',
        fontSize: 12,
        fontWeight: '700',
    },
    // Espaçamento do indicador de carregamento
    // Continua a instrução iniciada nas linhas anteriores: loader: {
    loader: {
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 24,
        marginTop: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Banner exibido em caso de erro na requisição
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
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 20,
        marginTop: 20,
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
    // Continua a instrução iniciada nas linhas anteriores: emptyText: {
    emptyText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 28,
        marginTop: 28,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
