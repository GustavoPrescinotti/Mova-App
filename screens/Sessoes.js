// Importação de ícones da biblioteca Feather do Expo
import { Feather } from '@expo/vector-icons';
// Importação de hooks fundamentais do React
import React, { useCallback, useMemo, useState } from 'react';
// Importação de componentes estruturais e visuais do React Native
import {
    ActivityIndicator,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
// Hook para detectar quando a tela ganha foco na navegação
import { useFocusEffect } from '@react-navigation/native';
// Componente de área segura para lidar com entalhes e barras do dispositivo
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente que exibe a logomarca do Mova App
import AppLogo from '../components/AppLogo/AppLogo';
// Menu inferior de navegação do perfil fisioterapeuta
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Serviço para consulta da listagem de sessões do fisioterapeuta
import { listSessions } from '../services/fisioterapeuta/sessoes';

// Opções de filtro temporal disponíveis na interface
const FILTER_OPTIONS = ['Hoje', 'Semana', 'Todas'];
// Períodos de agrupamento para exibição das sessões
const PERIODS = ['Hoje', 'Amanhã'];

// Função utilitária para gerar data ISO local com deslocamento em dias
function localIsoDate(offset = 0) {
    // Instancia a data atual
    const date = new Date();
    // Ajusta o dia somando ou subtraindo o offset especificado
    date.setDate(date.getDate() + offset);
    // Retorna a string no formato YYYY-MM-DD
    return date.toISOString().slice(0, 10);
}

// Função utilitária para formatar a data por extenso em português
function formatDate(date) {
    // Retorna vazio caso a data não seja fornecida
    if (!date) return '';
    // Formata dia com 2 dígitos e mês por extenso
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'long',
    }).format(new Date(`${date}T12:00:00`));
}

// Mapeia os dados da sessão retornados pela API para o formato esperado pelo componente visual
function mapSessionGroup(item, index) {
    // Extrai o objeto da próxima sessão agendada
    const nextSession = item.proxima_sessao;
    // Obtém a data da próxima sessão
    const date = nextSession?.data;
    // Define se o período é 'Hoje' ou 'Amanhã' baseado na data atual
    const period = date === localIsoDate(0) ? 'Hoje' : 'Amanhã';

    // Retorna o objeto estruturado para exibição em lista
    return {
        id: item.id_paciente,
        period,
        date: formatDate(date),
        time: String(nextSession?.hora || '--:--').slice(0, 5),
        patient: item.nome_paciente,
        status: nextSession ? 'Próxima' : 'Sem agenda',
        detail: `${item.sessoes_ativas} ativas • ${item.sessoes_realizadas} realizadas`,
        statusColor: nextSession ? '#1471E6' : '#64748B',
        featured: index === 0 && Boolean(nextSession),
    };
}

// Componente principal da tela de listagem de Sessões
export default function Sessoes({ navigation }) {
    // Estado do filtro selecionado (Hoje, Semana, Todas)
    const [selectedFilter, setSelectedFilter] = useState('Hoje');
    // Estado do texto de pesquisa digitado pelo usuário
    const [searchText, setSearchText] = useState('');
    // Lista de sessões recuperadas do backend
    const [sessions, setSessions] = useState([]);
    // Indicador visual de carregamento
    const [isLoading, setIsLoading] = useState(true);
    // Mensagem de erro caso a requisição falhe
    const [errorMessage, setErrorMessage] = useState('');

    // Função de carregamento das sessões via API
    const loadSessions = useCallback(async () => {
        // Ativa o estado de carregamento
        setIsLoading(true);
        try {
            // Executa a requisição assíncrona para buscar as sessões
            const response = await listSessions();
            // Mapeia e armazena os dados no estado local
            setSessions((response.sessoes || []).map(mapSessionGroup));
            // Limpa mensagens de erro prévias
            setErrorMessage('');
        } catch (error) {
            // Registra a mensagem de erro retornada
            setErrorMessage(error.message);
        } finally {
            // Finaliza o estado de carregamento
            setIsLoading(false);
        }
    }, []);

    // Recarrega as sessões toda vez que a tela ganha foco
    useFocusEffect(useCallback(() => {
        loadSessions();
    }, [loadSessions]));

    // Filtra as sessões com base no termo de busca digitado
    const filteredSessions = useMemo(() => {
        // Normaliza o termo de busca em minúsculas
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');

        // Se a busca estiver vazia, retorna todas as sessões
        if (!normalizedSearch) return sessions;

        // Filtra pelo nome do paciente
        return sessions.filter((session) => (
            session.patient.toLocaleLowerCase('pt-BR').includes(normalizedSearch)
        ));
    }, [searchText, sessions]);

    return (
        // Contêiner principal com área segura
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Configuração da barra de status do dispositivo */}
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFE" />

            {/* Cabeçalho superior com perfil, logo e notificações */}
            <SessionsHeader />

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

                {/* Campo de pesquisa de pacientes/sessões */}
                <SearchField value={searchText} onChangeText={setSearchText} />

                {/* Filtros em formato de pílula (chips) */}
                <View style={styles.filters}>
                    {FILTER_OPTIONS.map((option) => {
                        // Verifica se este filtro é o que está selecionado
                        const isSelected = selectedFilter === option;

                        return (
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

                {/* Renderização das sessões agrupadas por período */}
                {PERIODS.map((period) => (
                    <SessionPeriod
                        key={period}
                        period={period}
                        sessions={filteredSessions.filter((session) => session.period === period)}
                    />
                ))}
            </ScrollView>

            {/* Barra de navegação inferior ativa na aba Sessões */}
            <MenuFisioterapeuta activeTab="Sessoes" navigation={navigation} />
        </SafeAreaView>
    );
}

// Componente do cabeçalho superior com avatar, logo centralizada e sino de notificações
function SessionsHeader() {
    return (
        <View style={styles.header}>
            {/* Ícone de perfil do usuário */}
            <View style={styles.avatar}>
                <Feather name="user" size={20} color="#0867CF" />
            </View>
            {/* Logomarca centralizada */}
            <AppLogo style={styles.logo} />
            {/* Botão de notificações */}
            <TouchableOpacity accessibilityLabel="Notificações" style={styles.bellButton}>
                <Feather name="bell" size={21} color="#0867CF" />
            </TouchableOpacity>
        </View>
    );
}

// Componente do campo de texto com ícone de busca
function SearchField({ value, onChangeText }) {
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
    );
}

// Componente para agrupar e exibir sessões de um determinado período (Hoje/Amanhã)
function SessionPeriod({ period, sessions }) {
    // Se não houver nenhuma sessão no período, não renderiza nada
    if (!sessions.length) return null;

    return (
        <View>
            {/* Cabeçalho da seção com o nome do período e a data formatada */}
            <View style={styles.periodHeader}>
                <Text style={styles.periodTitle}>{period}</Text>
                <Text style={styles.periodDate}>{sessions[0].date}</Text>
            </View>

            {/* Lista de cartões de sessão do período */}
            {sessions.map((session) => (
                <SessionCard key={session.id} session={session} />
            ))}
        </View>
    );
}

// Componente individual de cartão de sessão com horário, paciente e status
function SessionCard({ session }) {
    return (
        <TouchableOpacity
            activeOpacity={0.85}
            style={[styles.sessionCard, session.featured && styles.featuredCard]}
        >
            {/* Caixa com o horário da sessão */}
            <View style={[styles.timeBox, session.featured && styles.featuredTimeBox]}>
                <Text style={[styles.timeText, session.featured && styles.featuredTimeText]}>
                    {session.time}
                </Text>
            </View>

            {/* Informações textuais da sessão e nome do paciente */}
            <View style={styles.sessionInfo}>
                <Text style={styles.patientName}>{session.patient}</Text>
                {session.status ? (
                    <Text style={[styles.status, { color: session.statusColor }]}>
                        {session.status}
                    </Text>
                ) : null}
            </View>

            {/* Ícone de seta para detalhes */}
            <Feather
                name="chevron-right"
                size={24}
                color={session.featured ? '#1471E6' : '#617087'}
            />

            {/* Linha divisória interna do cartão */}
            <View style={styles.cardDivider} />
            {/* Detalhe de sessões ativas e realizadas */}
            <Text style={styles.sessionDetail}>{session.detail}</Text>
        </TouchableOpacity>
    );
}

// Definições de estilos CSS-in-JS da tela
const styles = StyleSheet.create({
    // Estilo do contêiner raiz
    container: {
        backgroundColor: '#F6FAFE',
        flex: 1,
    },
    // Estilo da barra de cabeçalho
    header: {
        alignItems: 'center',
        backgroundColor: '#F0F4F7',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    // Avatar circular do usuário
    avatar: {
        alignItems: 'center',
        backgroundColor: '#E5E9EC',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    // Posicionamento absoluto central da logo
    logo: {
        height: 48,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    // Botão do sino de notificações
    bellButton: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    // Espaçamento do conteúdo rolável
    content: {
        paddingBottom: 22,
        paddingHorizontal: 26,
        paddingTop: 20,
    },
    // Linha de título e botão de ação
    titleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    // Estilo do título da tela
    title: {
        color: '#09245A',
        fontSize: 28,
        fontWeight: '800',
    },
    // Botão para criar nova sessão
    newSessionButton: {
        alignItems: 'center',
        backgroundColor: '#1268E8',
        borderRadius: 12,
        flexDirection: 'row',
        gap: 8,
        height: 49,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    // Texto do botão de nova sessão
    newSessionText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '800',
    },
    // Campo de entrada da pesquisa
    searchField: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD8E8',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        height: 54,
        marginTop: 17,
        paddingHorizontal: 13,
    },
    // Estilo do TextInput de pesquisa
    searchInput: {
        color: '#334155',
        flex: 1,
        fontSize: 15,
        height: '100%',
        marginLeft: 13,
    },
    // Contêiner dos botões de filtro
    filters: {
        flexDirection: 'row',
        gap: 9,
        marginTop: 17,
    },
    // Pílula de filtro individual inativa
    filter: {
        alignItems: 'center',
        borderColor: '#C5D0DD',
        borderRadius: 22,
        borderWidth: 1,
        height: 42,
        justifyContent: 'center',
        minWidth: 80,
        paddingHorizontal: 12,
    },
    // Estilo da pílula de filtro ativa
    filterActive: {
        backgroundColor: '#D9E8FF',
        borderColor: '#D9E8FF',
    },
    // Texto do filtro inativo
    filterText: {
        color: '#536275',
        fontSize: 13,
    },
    // Texto do filtro ativo
    filterTextActive: {
        color: '#284260',
        fontWeight: '700',
    },
    // Cabeçalho do agrupador de período
    periodHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        marginTop: 20,
    },
    // Título do período (Hoje/Amanhã)
    periodTitle: {
        color: '#09245A',
        fontSize: 18,
        fontWeight: '800',
    },
    // Data textual do período
    periodDate: {
        color: '#728096',
        fontSize: 12,
    },
    // Cartão de sessão individual
    sessionCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D6E0EB',
        borderRadius: 14,
        borderWidth: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
        minHeight: 110,
        padding: 13,
    },
    // Destaque visual para o primeiro cartão de sessão
    featuredCard: {
        borderColor: '#1471E6',
        borderWidth: 2,
    },
    // Caixa azul clara com o horário da sessão
    timeBox: {
        alignItems: 'center',
        backgroundColor: '#E6F0FF',
        borderRadius: 9,
        height: 39,
        justifyContent: 'center',
        width: 65,
    },
    // Caixa de horário destacada
    featuredTimeBox: {
        backgroundColor: '#1471E6',
    },
    // Texto do horário
    timeText: {
        color: '#1471E6',
        fontSize: 15,
        fontWeight: '800',
    },
    // Texto do horário em destaque
    featuredTimeText: {
        color: '#FFFFFF',
    },
    // Informações centrais do cartão
    sessionInfo: {
        flex: 1,
        marginLeft: 12,
    },
    // Nome do paciente da sessão
    patientName: {
        color: '#10264A',
        fontSize: 15,
        fontWeight: '800',
    },
    // Tag de status da sessão
    status: {
        alignSelf: 'flex-start',
        backgroundColor: '#E4F9EF',
        borderRadius: 14,
        fontSize: 11,
        fontWeight: '700',
        marginTop: 8,
        overflow: 'hidden',
        paddingHorizontal: 9,
        paddingVertical: 4,
    },
    // Linha divisória horizontal dentro do card
    cardDivider: {
        backgroundColor: '#E0E7EF',
        height: 1,
        marginTop: 10,
        width: '100%',
    },
    // Detalhe de sessões na parte inferior do card
    sessionDetail: {
        color: '#68778E',
        fontSize: 12,
        marginTop: 10,
        width: '100%',
    },
    // Espaçamento do indicador de carregamento
    loader: {
        marginTop: 24,
    },
    // Banner exibido em caso de erro na requisição
    errorBanner: {
        alignItems: 'center',
        backgroundColor: '#FEF3F2',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 10,
        marginTop: 20,
        padding: 12,
    },
    // Texto da mensagem de erro
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 12,
    },
});
