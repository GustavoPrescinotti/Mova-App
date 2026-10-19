import { Text } from '../components/AccessibleText';
// Importação da biblioteca de ícones Feather do Expo
import { Feather } from '@expo/vector-icons';
// Importação de hooks de ciclo de vida e memoização do React
import React, { useCallback, useEffect, useMemo, useState } from 'react';
// Importação dos componentes fundamentais do React Native
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Componente de área segura para dispositivos móveis
import { SafeAreaView } from 'react-native-safe-area-context';
// Logomarca visual do Mova App
import AppLogo from '../components/AppLogo/AppLogo';
// Menu inferior de navegação do fisioterapeuta
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Serviços para integração com a API Arkhé (saldo e resumo financeiro)
import { getArkheResumoFinanceiro, getArkheSaldo } from '../services/arkheApi';
// Serviço para obtenção dos dados consolidados do dashboard do fisioterapeuta
import { getTherapistDashboard } from '../services/dashboard/getTherapistDashboard';

// Estrutura padrão com dados iniciais/fallback do dashboard
const DEFAULT_DASHBOARD = {
    fisioterapeuta: { nome: 'Smith' },
    pacientes_ativos: 142,
    sessoes_mes: 324,
    sessoes_agendadas: 45,
    proximas_sessoes: [
        {
            id_sessao: '356',
            nome_paciente: 'Ana Souza',
            descricao: 'Reabilitação Motora',
            hora: '08:00',
            data: '2026-10-04',
        },
        {
            id_sessao: '359',
            nome_paciente: 'Bruno Lima',
            descricao: 'Fisioterapia Esportiva',
            hora: '09:00',
            data: '2026-10-04',
        },
        {
            id_sessao: '362',
            nome_paciente: 'Carla Mendes',
            descricao: 'Avaliação Postural',
            hora: '10:00',
            data: '2026-10-04',
        },
    ],
};

// Resumo financeiro padrão sincronizado com o Banco Arkhé
const FINANCIAL_SUMMARY = {
    receitas: 27177.0,
    despesas: 5010.01,
    saldo: 22166.99,
};

// Configuração dos cartões de ações rápidas no topo da tela
const quickActions = [
    {
        id: 'paciente',
        label: 'Paciente',
        icon: 'user-plus',
        color: '#426080',
        backgroundColor: '#DCE9FF',
    },
    {
        id: 'sessao',
        label: 'Sessão',
        icon: 'calendar',
        color: '#075FC5',
        backgroundColor: '#DCE9FF',
    },
    {
        id: 'financas',
        label: 'Finanças',
        icon: 'file-text',
        color: '#008D5B',
        backgroundColor: '#BDF8E4',
    },
];

// Retorna uma saudação apropriada dependendo da hora atual do dia
function getGreeting() {
    // Obtém a hora corrente do dispositivo
    const hour = new Date().getHours();

    // Bom dia para antes das 12h
    if (hour < 12) return 'Bom dia,';
    // Boa tarde para antes das 18h
    if (hour < 18) return 'Boa tarde,';
    // Boa noite para os demais horários
    return 'Boa noite,';
}

// Extrai e retorna apenas o primeiro nome do profissional
function getFirstName(name) {
    return String(name || '').trim().split(/\s+/)[0] || 'Fisioterapeuta';
}

// Formata valores numéricos no formato monetário brasileiro (BRL)
function formatCurrency(value) {
    return `R$ ${Number(value || 0).toLocaleString('pt-BR')}`;
}

// Retorna a data no formato ISO YYYY-MM-DD com suporte a offset de dias
function getLocalDateString(offset = 0) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Formata a data de uma sessão para 'Hoje', 'Amanhã' ou 'DD/MM'
function formatAppointmentDay(date) {
    // Se for hoje
    if (!date || date === 'hoje' || date === getLocalDateString()) return 'Hoje';
    // Se for amanhã
    if (date === getLocalDateString(1)) return 'Amanhã';

    // Para outras datas
    const [, month, day] = String(date).split('-');
    return day && month ? `${day}/${month}` : '';
}

// Mescla com segurança os dados da API com os dados padrão para evitar telas em branco
function mergeDashboardData(response) {
    return {
        ...DEFAULT_DASHBOARD,
        ...response,
        fisioterapeuta: {
            ...DEFAULT_DASHBOARD.fisioterapeuta,
            ...response?.fisioterapeuta,
        },
        pacientes_ativos: response?.pacientes_ativos ?? DEFAULT_DASHBOARD.pacientes_ativos,
        sessoes_mes: response?.sessoes_mes ?? DEFAULT_DASHBOARD.sessoes_mes,
        sessoes_agendadas: response?.sessoes_agendadas ?? DEFAULT_DASHBOARD.sessoes_agendadas,
        proximas_sessoes:
            Array.isArray(response?.proximas_sessoes) && response.proximas_sessoes.length > 0
                ? response.proximas_sessoes
                : DEFAULT_DASHBOARD.proximas_sessoes,
    };
}

// Componente principal do Dashboard do Fisioterapeuta
export default function DashboardFisioterapeuta({ navigation, route }) {
    // Estado principal dos dados consolidados do painel do fisioterapeuta
    const [dashboard, setDashboard] = useState(() => ({
        ...DEFAULT_DASHBOARD,
        fisioterapeuta: {
            nome: route?.params?.nome || DEFAULT_DASHBOARD.fisioterapeuta.nome,
        },
    }));
    // Estado com os dados do resumo financeiro do Banco Arkhé
    const [financialSummary, setFinancialSummary] = useState(FINANCIAL_SUMMARY);
    // Estado booleano de carregamento da página
    const [loading, setLoading] = useState(true);
    // Estado do pull-to-refresh para atualização da página
    const [refreshing, setRefreshing] = useState(false);
    // Mensagem de erro caso a requisição falhe
    const [errorMessage, setErrorMessage] = useState('');

    // Busca assíncrona dos dados financeiros direto da API Arkhé
    const loadFinancialData = useCallback(async () => {
        try {
            // Executa em paralelo a busca de saldo e do resumo de receitas/despesas
            const [saldoRes, resumoRes] = await Promise.allSettled([
                getArkheSaldo(),
                getArkheResumoFinanceiro(),
            ]);

            // Atualiza o estado se ao menos uma das requisições for concluída com sucesso
            if (saldoRes.status === 'fulfilled' || resumoRes.status === 'fulfilled') {
                setFinancialSummary((prev) => ({
                    receitas:
                        resumoRes.status === 'fulfilled' && resumoRes.value?.total_receitas > 0
                            ? resumoRes.value.total_receitas
                            : prev.receitas,
                    despesas:
                        resumoRes.status === 'fulfilled' && resumoRes.value?.total_despesas > 0
                            ? resumoRes.value.total_despesas
                            : prev.despesas,
                    saldo:
                        saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number'
                            ? saldoRes.value.saldo
                            : prev.saldo,
                }));
            }
        } catch {
            // Em caso de falha, mantém os valores anteriores com segurança
        }
    }, []);

    // Função de carregamento unificado do dashboard e finanças
    const loadDashboard = useCallback(async ({ refresh = false } = {}) => {
        // Altera o indicador de carregamento conforme o contexto (refresh ou carga inicial)
        if (refresh) setRefreshing(true);
        else setLoading(true);

        try {
            // Carrega finanças em segundo plano
            loadFinancialData();
            // Executa requisição das métricas do fisioterapeuta
            const response = await getTherapistDashboard();
            // Mescla os dados e atualiza o estado
            setDashboard(mergeDashboardData(response));
            // Limpa mensagens de erro prévias
            setErrorMessage('');
        } catch (error) {
            // Registra a mensagem de falha
            setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
        } finally {
            // Conclui o carregamento
            setLoading(false);
            setRefreshing(false);
        }
    }, [loadFinancialData]);

    // Efeito para carregar os dados ao montar a tela
    useEffect(() => {
        // Flag de montagem do componente
        let isScreenActive = true;

        // Função interna de inicialização
        async function loadInitialDashboard() {
            // Dispara leitura financeira
            loadFinancialData();

            try {
                // Busca dados do painel do terapeuta
                const response = await getTherapistDashboard();

                if (isScreenActive) {
                    setDashboard(mergeDashboardData(response));
                    setErrorMessage('');
                }
            } catch (error) {
                if (isScreenActive) {
                    setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
                }
            } finally {
                if (isScreenActive) {
                    setLoading(false);
                }
            }
        }

        // Executa a carga inicial
        loadInitialDashboard();

        // Limpeza para evitar vazamento de memória
        return () => {
            isScreenActive = false;
        };
    }, [loadFinancialData]);

    // Extrai o primeiro nome do fisioterapeuta de forma memorizada
    const therapistName = useMemo(
        () => getFirstName(dashboard.fisioterapeuta?.nome),
        [dashboard.fisioterapeuta?.nome],
    );

    return (
        // Contêiner principal com área segura no topo
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            {/* Barra de status */}
            <StatusBar barStyle="dark-content" backgroundColor="#F3F7FB" />

            {/* Conteúdo rolável com controle de pull-to-refresh */}
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={(
                    <RefreshControl
                        colors={['#1671E8']}
                        refreshing={refreshing}
                        tintColor="#1671E8"
                        onRefresh={() => loadDashboard({ refresh: true })}
                    />
                )}
                showsVerticalScrollIndicator={false}
            >
                {/* Cabeçalho superior com botão de perfil, logo e notificações */}
                <View style={styles.header}>
                    <TouchableOpacity
                        accessibilityLabel="Abrir perfil"
                        onPress={() => navigation.navigate('Perfil', { isFisioterapeuta: true, nome: dashboard.fisioterapeuta?.nome })}
                        style={styles.profileButton}
                    >
                        <Feather name="user" size={20} color="#075FC5" />
                    </TouchableOpacity>

                    <AppLogo style={styles.logo} />

                    <TouchableOpacity
                        accessibilityLabel="Notificações"
                        onPress={() => navigation.navigate('Notificacoes')}
                        style={styles.notificationButton}
                    >
                        <Feather name="bell" size={20} color="#075FC5" />
                    </TouchableOpacity>
                </View>

                {/* Saudação baseada na hora e nome do terapeuta */}
                <View style={styles.greeting}>
                    <Text style={styles.greetingEyebrow}>{getGreeting()}</Text>
                    <Text style={styles.greetingTitle}>Olá, Dr(a). {therapistName}</Text>
                </View>

                {/* Banner de erro com opção de recarregar tocando nele */}
                {errorMessage ? (
                    <TouchableOpacity style={styles.errorBanner} onPress={() => loadDashboard()}>
                        <Feather name="alert-circle" size={15} color="#B42318" />
                        <Text numberOfLines={2} style={styles.errorText}>{errorMessage}</Text>
                        <Feather name="refresh-cw" size={14} color="#B42318" />
                    </TouchableOpacity>
                ) : null}

                {/* Linha com os cartões de atalhos rápidos (Cadastrar Paciente, Nova Sessão, Finanças) */}
                <View style={styles.quickActionsRow}>
                    {quickActions.map((action) => (
                        <TouchableOpacity
                            key={action.id}
                            activeOpacity={0.8}
                            onPress={() => {
                                if (action.id === 'paciente') navigation.navigate('CadastrarPaciente');
                                else if (action.id === 'sessao') navigation.navigate('NovaSessao');
                                else if (action.id === 'financas') navigation.navigate('Financeiro');
                            }}
                            style={styles.quickActionCard}
                        >
                            {/* Círculo do ícone do atalho */}
                            <View
                                style={[
                                    styles.quickActionIconCircle,
                                    { backgroundColor: action.backgroundColor },
                                ]}
                            >
                                <Feather name={action.icon} size={20} color={action.color} />
                            </View>
                            {/* Legenda do atalho */}
                            <Text style={styles.quickActionLabel}>{action.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Cartão de destaque com o total de pacientes ativos */}
                <View style={styles.activePatientsCard}>
                    <View>
                        <Text style={styles.cardEyebrow}>Pacientes Ativos</Text>
                        <Text style={styles.activePatientsValue}>{dashboard.pacientes_ativos}</Text>
                    </View>
                    <View style={styles.patientsIconCircle}>
                        <Feather name="users" size={24} color="#202833" />
                    </View>
                </View>

                {/* Linha com duas métricas (Sessões no Mês e Sessões Agendadas) */}
                <View style={styles.metricsRow}>
                    {/* Cartão de Sessões no Mês */}
                    <View style={styles.metricCard}>
                        <View style={styles.metricIconCircle}>
                            <Feather name="calendar" size={18} color="#075FC5" />
                        </View>
                        <Text style={styles.metricValue}>{dashboard.sessoes_mes}</Text>
                        <Text style={styles.metricLabel}>Sessões/Mês</Text>
                    </View>

                    {/* Cartão de Agendados */}
                    <View style={styles.metricCard}>
                        <View style={styles.metricIconCircle}>
                            <Feather name="calendar" size={18} color="#075FC5" />
                        </View>
                        <Text style={styles.metricValue}>{dashboard.sessoes_agendadas}</Text>
                        <Text style={styles.metricLabel}>Agendados</Text>
                    </View>
                </View>

                {/* Cartão de Resumo Financeiro integrado com o Banco Arkhé */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('Financeiro')}
                    style={styles.financialCard}
                >
                    {/* Cabeçalho do resumo financeiro */}
                    <View style={styles.financialCardHeader}>
                        <Text style={styles.financialTitle}>RESUMO FINANCEIRO (ARKHÉ BANK)</Text>
                        <Feather name="chevron-right" size={16} color="#707E94" />
                    </View>

                    {/* Linha de Receitas */}
                    <View style={styles.financialRow}>
                        <Text style={styles.financialLabel}>Receitas</Text>
                        <Text style={styles.incomeValue}>{formatCurrency(financialSummary.receitas)}</Text>
                    </View>
                    <View style={styles.divider} />
                    {/* Linha de Despesas */}
                    <View style={styles.financialRow}>
                        <Text style={styles.financialLabel}>Despesas</Text>
                        <Text style={styles.expenseValue}>- {formatCurrency(financialSummary.despesas)}</Text>
                    </View>
                    <View style={styles.divider} />
                    {/* Linha do Saldo Atual */}
                    <View style={styles.financialRow}>
                        <Text style={styles.balanceLabel}>Saldo Atual</Text>
                        <Text style={styles.balanceValue}>{formatCurrency(financialSummary.saldo)}</Text>
                    </View>
                </TouchableOpacity>

                {/* Cabeçalho da seção de Próximos Atendimentos */}
                <View style={styles.appointmentsHeader}>
                    <Text style={styles.appointmentsTitle}>Próximos Atendimentos</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>Ver todos</Text>
                    </TouchableOpacity>
                </View>

                {/* Lista de cartões com os próximos atendimentos agendados */}
                <View style={styles.appointmentsCard}>
                    {dashboard.proximas_sessoes.map((appointment, index) => (
                        <View key={appointment.id_sessao || `${appointment.nome_paciente}-${index}`}>
                            {/* Linha individual do atendimento */}
                            <View style={styles.appointmentRow}>
                                {/* Avatar com a inicial do paciente */}
                                <View style={[styles.avatar, index % 2 === 1 && styles.avatarAlternate]}>
                                    <Text style={styles.avatarText}>
                                        {getFirstName(appointment.nome_paciente).charAt(0)}
                                    </Text>
                                </View>
                                {/* Informações do paciente e procedimento */}
                                <View style={styles.appointmentInfo}>
                                    <Text numberOfLines={1} style={styles.patientName}>
                                        {appointment.nome_paciente}
                                    </Text>
                                    <Text numberOfLines={1} style={styles.appointmentDescription}>
                                        {appointment.descricao || 'Sessão de fisioterapia'}
                                    </Text>
                                </View>
                                {/* Coluna com horário e dia formatado */}
                                <View style={styles.appointmentTimeColumn}>
                                    <Text style={styles.appointmentTime}>{appointment.hora || '--:--'}</Text>
                                    <Text style={styles.appointmentDay}>{formatAppointmentDay(appointment.data)}</Text>
                                </View>
                            </View>
                            {/* Linha divisória entre os atendimentos */}
                            {index < dashboard.proximas_sessoes.length - 1 && <View style={styles.appointmentDivider} />}
                        </View>
                    ))}
                </View>

                {/* Indicador sutil de carregamento no rodapé */}
                {loading && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator color="#1671E8" size="small" />
                        <Text style={styles.loadingText}>Atualizando painel...</Text>
                    </View>
                )}
            </ScrollView>

            {/* Menu inferior persistente com a aba Home selecionada */}
            <MenuFisioterapeuta activeTab="Home" navigation={navigation} />
        </SafeAreaView>
    );
}

// Estilos da tela DashboardFisioterapeuta
const styles = StyleSheet.create({
    // Estilo da área segura com fundo azul claro
    safeArea: {
        backgroundColor: '#F3F7FB',
        flex: 1,
    },
    // Espaçamento do conteúdo rolável
    scrollContent: {
        paddingBottom: 28,
        paddingHorizontal: 16,
    },
    // Barra superior de cabeçalho
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        position: 'relative',
    },
    // Botão circular de perfil
    profileButton: {
        alignItems: 'center',
        backgroundColor: '#E9F2FC',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Posicionamento absoluto central da logo
    logo: {
        height: 43,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    // Botão de notificações
    notificationButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Seção de saudação
    greeting: {
        marginBottom: 29,
        marginTop: 21,
    },
    // Texto prévio da saudação
    greetingEyebrow: {
        color: '#525C68',
        fontSize: 14,
        marginBottom: 3,
    },
    // Título principal com o nome do profissional
    greetingTitle: {
        color: '#101820',
        fontSize: 24,
        fontWeight: '800',
    },
    // Banner exibido em caso de erro na API
    errorBanner: {
        alignItems: 'center',
        backgroundColor: '#FEF3F2',
        borderRadius: 8,
        flexDirection: 'row',
        gap: 7,
        marginBottom: 10,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    // Texto descritivo do erro
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 10,
    },
    // Linha de cartões com ações rápidas
    quickActionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 48,
    },
    // Cartão individual de ação rápida
    quickActionCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        elevation: 2,
        flex: 1,
        height: 84,
        justifyContent: 'center',
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
    },
    // Círculo com o ícone da ação rápida
    quickActionIconCircle: {
        alignItems: 'center',
        backgroundColor: '#DCE9FF',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        marginBottom: 7,
        width: 40,
    },
    // Texto da legenda da ação rápida
    quickActionLabel: {
        color: '#2E3742',
        fontSize: 11,
        fontWeight: '600',
    },
    // Cartão de destaque de pacientes ativos
    activePatientsCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        elevation: 2,
        flexDirection: 'row',
        height: 128,
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingHorizontal: 20,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    // Subtítulo do cartão de pacientes
    cardEyebrow: {
        color: '#303945',
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 8,
    },
    // Valor numérico de pacientes ativos
    activePatientsValue: {
        color: '#151D26',
        fontSize: 36,
        fontWeight: '700',
        lineHeight: 40,
    },
    // Círculo com ícone de usuários
    patientsIconCircle: {
        alignItems: 'center',
        backgroundColor: '#E8EDF3',
        borderRadius: 24,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    // Linha contendo as métricas de sessões
    metricsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    // Cartão individual de métrica
    metricCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        elevation: 2,
        flex: 1,
        height: 144,
        justifyContent: 'center',
        paddingHorizontal: 24,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    // Círculo com o ícone de calendário da métrica
    metricIconCircle: {
        alignItems: 'center',
        backgroundColor: '#DDE8FF',
        borderRadius: 16,
        height: 32,
        justifyContent: 'center',
        marginBottom: 10,
        width: 32,
    },
    // Valor da métrica numérica
    metricValue: {
        color: '#151D26',
        fontSize: 27,
        fontWeight: '700',
        lineHeight: 31,
    },
    // Rótulo da métrica
    metricLabel: {
        color: '#525C68',
        fontSize: 11,
        marginTop: 1,
    },
    // Cartão de resumo financeiro do Arkhé Bank
    financialCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderTopColor: '#45E1AE',
        borderTopWidth: 3,
        elevation: 2,
        marginBottom: 32,
        paddingHorizontal: 20,
        paddingVertical: 20,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    // Cabeçalho do cartão financeiro
    financialCardHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 18,
    },
    // Título do cartão financeiro
    financialTitle: {
        color: '#525C68',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    // Linha de valor financeiro
    financialRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        minHeight: 48,
    },
    // Rótulo do item financeiro
    financialLabel: {
        color: '#303945',
        fontSize: 13,
    },
    // Valor de receitas em verde
    incomeValue: {
        color: '#00A66A',
        fontSize: 19,
        fontWeight: '600',
    },
    // Valor de despesas em vermelho
    expenseValue: {
        color: '#E12626',
        fontSize: 19,
        fontWeight: '600',
    },
    // Linha divisória horizontal
    divider: {
        backgroundColor: '#E7ECF2',
        height: StyleSheet.hairlineWidth,
    },
    // Legenda do saldo atual
    balanceLabel: {
        color: '#303945',
        fontSize: 13,
        fontWeight: '700',
    },
    // Valor do saldo atual
    balanceValue: {
        color: '#202833',
        fontSize: 20,
        fontWeight: '700',
    },
    // Cabeçalho dos próximos agendamentos
    appointmentsHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingHorizontal: 2,
    },
    // Título dos próximos atendimentos
    appointmentsTitle: {
        color: '#202833',
        fontSize: 18,
        fontWeight: '700',
    },
    // Texto do link "Ver todos"
    seeAllText: {
        color: '#075FC5',
        fontSize: 12,
        fontWeight: '600',
    },
    // Cartão contêiner dos atendimentos
    appointmentsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        elevation: 2,
        overflow: 'hidden',
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    // Linha do atendimento
    appointmentRow: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: 73,
        paddingHorizontal: 12,
    },
    // Avatar com inicial
    avatar: {
        alignItems: 'center',
        backgroundColor: '#DDE8FF',
        borderRadius: 24,
        height: 48,
        justifyContent: 'center',
        marginRight: 12,
        width: 48,
    },
    // Variação de cor do avatar alternado
    avatarAlternate: {
        backgroundColor: '#E7EEF3',
    },
    // Texto com a inicial do paciente
    avatarText: {
        color: '#405167',
        fontSize: 17,
        fontWeight: '600',
    },
    // Informações da consulta
    appointmentInfo: {
        flex: 1,
    },
    // Nome do paciente
    patientName: {
        color: '#202833',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 3,
    },
    // Descrição do atendimento
    appointmentDescription: {
        color: '#66717E',
        fontSize: 11,
    },
    // Coluna com os horários
    appointmentTimeColumn: {
        alignItems: 'flex-end',
        minWidth: 54,
    },
    // Horário da sessão
    appointmentTime: {
        color: '#075FC5',
        fontSize: 13,
        fontWeight: '700',
    },
    // Dia da sessão
    appointmentDay: {
        color: '#66717E',
        fontSize: 10,
        marginTop: 2,
    },
    // Divisor entre as linhas de consulta
    appointmentDivider: {
        backgroundColor: '#E7ECF2',
        height: StyleSheet.hairlineWidth,
        marginLeft: 72,
    },
    // Indicador discreto de atualização
    loadingOverlay: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 7,
        justifyContent: 'center',
        marginTop: 12,
    },
    // Texto do indicador de atualização
    loadingText: {
        color: '#66717E',
        fontSize: 9,
    },
});
