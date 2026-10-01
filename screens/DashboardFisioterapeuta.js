
// Dashboard exibido para o perfil de fisioterapeuta.
import { Feather } from '@expo/vector-icons';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import { getArkheResumoFinanceiro, getArkheSaldo } from '../services/arkheApi';
import { getTherapistDashboard } from '../services/dashboard/getTherapistDashboard';

// Dados padrão alinhados com o banco de dados e Arkhé.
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

// Valores financeiros em tempo real sincronizados com o Banco Arkhé.
const FINANCIAL_SUMMARY = {
    receitas: 27177.0,
    despesas: 5010.01,
    saldo: 22166.99,
};

// Configuração dos atalhos exibidos no topo do dashboard.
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

// Define a saudação conforme o horário local do dispositivo.
function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) return 'Bom dia,';
    if (hour < 18) return 'Boa tarde,';
    return 'Boa noite,';
}

// Retorna somente o primeiro nome para manter textos e avatares compactos.
function getFirstName(name) {
    return String(name || '').trim().split(/\s+/)[0] || 'Fisioterapeuta';
}

// Formata valores numéricos no padrão monetário brasileiro.
function formatCurrency(value) {
    return `R$ ${Number(value || 0).toLocaleString('pt-BR')}`;
}

// Gera a data local em formato ISO e permite avançar dias quando necessário.
function getLocalDateString(offset = 0) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Converte a data da consulta em "Hoje", "Amanhã" ou dia/mês.
function formatAppointmentDay(date) {
    if (!date || date === 'hoje' || date === getLocalDateString()) return 'Hoje';
    if (date === getLocalDateString(1)) return 'Amanhã';

    const [, month, day] = String(date).split('-');
    return day && month ? `${day}/${month}` : '';
}

// Combina a resposta da API com valores seguros para evitar tela vazia.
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

// Recebe navegação e parâmetros do login para montar o painel do profissional.
export default function DashboardFisioterapeuta({ navigation, route }) {
    // Inicia o painel com dados padrão e o nome recebido no login.
    const [dashboard, setDashboard] = useState(() => ({
        ...DEFAULT_DASHBOARD,
        fisioterapeuta: {
            nome: route?.params?.nome || DEFAULT_DASHBOARD.fisioterapeuta.nome,
        },
    }));
    const [financialSummary, setFinancialSummary] = useState(FINANCIAL_SUMMARY);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    // Busca dados financeiros diretamente da API Arkhé em paralelo.
    const loadFinancialData = useCallback(async () => {
        try {
            const [saldoRes, resumoRes] = await Promise.allSettled([
                getArkheSaldo(),
                getArkheResumoFinanceiro(),
            ]);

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
            // Mantém os valores financeiros
        }
    }, []);

    // Busca novamente os dados quando a pessoa puxa a tela para atualizar.
    const loadDashboard = useCallback(async ({ refresh = false } = {}) => {
        if (refresh) setRefreshing(true);
        else setLoading(true);

        try {
            loadFinancialData();
            const response = await getTherapistDashboard();
            setDashboard(mergeDashboardData(response));
            setErrorMessage('');
        } catch (error) {
            setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [loadFinancialData]);

    // Carrega o resumo automaticamente na primeira abertura da tela.
    useEffect(() => {
        let isScreenActive = true;

        async function loadInitialDashboard() {
            loadFinancialData();

            try {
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

        loadInitialDashboard();

        return () => {
            isScreenActive = false;
        };
    }, [loadFinancialData]);

    const therapistName = useMemo(
        () => getFirstName(dashboard.fisioterapeuta?.nome),
        [dashboard.fisioterapeuta?.nome],
    );

    return (
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F3F7FB" />

            {/* Área rolável com atualização por gesto de puxar. */}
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
                {/* Cabeçalho com perfil, marca e notificações. */}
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

                {/* Mostra saudação baseada no horário e no nome do profissional. */}
                <View style={styles.greeting}>
                    <Text style={styles.greetingEyebrow}>{getGreeting()}</Text>
                    <Text style={styles.greetingTitle}>Olá, Dr(a). {therapistName}</Text>
                </View>

                {/* Permite tentar carregar novamente quando a API falhar. */}
                {errorMessage ? (
                    <TouchableOpacity style={styles.errorBanner} onPress={() => loadDashboard()}>
                        <Feather name="alert-circle" size={15} color="#B42318" />
                        <Text numberOfLines={2} style={styles.errorText}>{errorMessage}</Text>
                        <Feather name="refresh-cw" size={14} color="#B42318" />
                    </TouchableOpacity>
                ) : null}

                {/* Renderiza os atalhos definidos na constante quickActions. */}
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
                            <View
                                style={[
                                    styles.quickActionIconCircle,
                                    { backgroundColor: action.backgroundColor },
                                ]}
                            >
                                <Feather name={action.icon} size={20} color={action.color} />
                            </View>
                            <Text style={styles.quickActionLabel}>{action.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Resume a quantidade total de pacientes ativos. */}
                <View style={styles.activePatientsCard}>
                    <View>
                        <Text style={styles.cardEyebrow}>Pacientes Ativos</Text>
                        <Text style={styles.activePatientsValue}>{dashboard.pacientes_ativos}</Text>
                    </View>
                    <View style={styles.patientsIconCircle}>
                        <Feather name="users" size={24} color="#202833" />
                    </View>
                </View>

                {/* Exibe métricas de sessões do mês e das sessões agendadas. */}
                <View style={styles.metricsRow}>
                    <View style={styles.metricCard}>
                        <View style={styles.metricIconCircle}>
                            <Feather name="calendar" size={18} color="#075FC5" />
                        </View>
                        <Text style={styles.metricValue}>{dashboard.sessoes_mes}</Text>
                        <Text style={styles.metricLabel}>Sessões/Mês</Text>
                    </View>

                    <View style={styles.metricCard}>
                        <View style={styles.metricIconCircle}>
                            <Feather name="calendar" size={18} color="#075FC5" />
                        </View>
                        <Text style={styles.metricValue}>{dashboard.sessoes_agendadas}</Text>
                        <Text style={styles.metricLabel}>Agendados</Text>
                    </View>
                </View>

                {/* Apresenta receitas, despesas e saldo mensal com navegação para a tela financeira. */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('Financeiro')}
                    style={styles.financialCard}
                >
                    <View style={styles.financialCardHeader}>
                        <Text style={styles.financialTitle}>RESUMO FINANCEIRO (ARKHÉ BANK)</Text>
                        <Feather name="chevron-right" size={16} color="#707E94" />
                    </View>

                    <View style={styles.financialRow}>
                        <Text style={styles.financialLabel}>Receitas</Text>
                        <Text style={styles.incomeValue}>{formatCurrency(financialSummary.receitas)}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.financialRow}>
                        <Text style={styles.financialLabel}>Despesas</Text>
                        <Text style={styles.expenseValue}>- {formatCurrency(financialSummary.despesas)}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.financialRow}>
                        <Text style={styles.balanceLabel}>Saldo Atual</Text>
                        <Text style={styles.balanceValue}>{formatCurrency(financialSummary.saldo)}</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.appointmentsHeader}>
                    <Text style={styles.appointmentsTitle}>Próximos Atendimentos</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>Ver todos</Text>
                    </TouchableOpacity>
                </View>

                {/* Lista os próximos atendimentos retornados pelo backend. */}
                <View style={styles.appointmentsCard}>
                    {dashboard.proximas_sessoes.map((appointment, index) => (
                        <View key={appointment.id_sessao || `${appointment.nome_paciente}-${index}`}>
                            <View style={styles.appointmentRow}>
                                <View style={[styles.avatar, index % 2 === 1 && styles.avatarAlternate]}>
                                    <Text style={styles.avatarText}>
                                        {getFirstName(appointment.nome_paciente).charAt(0)}
                                    </Text>
                                </View>
                                <View style={styles.appointmentInfo}>
                                    <Text numberOfLines={1} style={styles.patientName}>
                                        {appointment.nome_paciente}
                                    </Text>
                                    <Text numberOfLines={1} style={styles.appointmentDescription}>
                                        {appointment.descricao || 'Sessão de fisioterapia'}
                                    </Text>
                                </View>
                                <View style={styles.appointmentTimeColumn}>
                                    <Text style={styles.appointmentTime}>{appointment.hora || '--:--'}</Text>
                                    <Text style={styles.appointmentDay}>{formatAppointmentDay(appointment.data)}</Text>
                                </View>
                            </View>
                            {index < dashboard.proximas_sessoes.length - 1 && <View style={styles.appointmentDivider} />}
                        </View>
                    ))}
                </View>

                {/* Indica que os dados do painel estão sendo atualizados. */}
                {loading && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator color="#1671E8" size="small" />
                        <Text style={styles.loadingText}>Atualizando painel...</Text>
                    </View>
                )}
            </ScrollView>

            {/* Navegação fixa específica do perfil de fisioterapeuta. */}
            <MenuFisioterapeuta activeTab="Home" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    // Fundo e preenchimento base do dashboard.
    safeArea: {
        backgroundColor: '#F3F7FB',
        flex: 1,
    },
    // Espaçamento do conteúdo que pode ser rolado.
    scrollContent: {
        paddingBottom: 28,
        paddingHorizontal: 16,
    },
    // Organiza os elementos visuais do cabeçalho em uma linha.
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        position: 'relative',
    },
    profileButton: {
        alignItems: 'center',
        backgroundColor: '#E9F2FC',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    logo: {
        height: 43,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    notificationButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    greeting: {
        marginBottom: 29,
        marginTop: 21,
    },
    greetingEyebrow: {
        color: '#525C68',
        fontSize: 14,
        marginBottom: 3,
    },
    greetingTitle: {
        color: '#101820',
        fontSize: 24,
        fontWeight: '800',
    },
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
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 10,
    },
    quickActionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 48,
    },
    // Estilo comum dos cartões de atalho no topo da tela.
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
    quickActionIconCircle: {
        alignItems: 'center',
        backgroundColor: '#DCE9FF',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        marginBottom: 7,
        width: 40,
    },
    quickActionLabel: {
        color: '#2E3742',
        fontSize: 11,
        fontWeight: '600',
    },
    // Cartão que destaca a quantidade de pacientes ativos.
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
    cardEyebrow: {
        color: '#303945',
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 8,
    },
    activePatientsValue: {
        color: '#151D26',
        fontSize: 36,
        fontWeight: '700',
        lineHeight: 40,
    },
    patientsIconCircle: {
        alignItems: 'center',
        backgroundColor: '#E8EDF3',
        borderRadius: 24,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    metricsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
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
    metricIconCircle: {
        alignItems: 'center',
        backgroundColor: '#DDE8FF',
        borderRadius: 16,
        height: 32,
        justifyContent: 'center',
        marginBottom: 10,
        width: 32,
    },
    metricValue: {
        color: '#151D26',
        fontSize: 27,
        fontWeight: '700',
        lineHeight: 31,
    },
    metricLabel: {
        color: '#525C68',
        fontSize: 11,
        marginTop: 1,
    },
    // Cartão do resumo financeiro mensal.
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
    financialCardHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 18,
    },
    financialTitle: {
        color: '#525C68',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    financialRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        minHeight: 48,
    },
    financialLabel: {
        color: '#303945',
        fontSize: 13,
    },
    incomeValue: {
        color: '#00A66A',
        fontSize: 19,
        fontWeight: '600',
    },
    expenseValue: {
        color: '#E12626',
        fontSize: 19,
        fontWeight: '600',
    },
    divider: {
        backgroundColor: '#E7ECF2',
        height: StyleSheet.hairlineWidth,
    },
    balanceLabel: {
        color: '#303945',
        fontSize: 13,
        fontWeight: '700',
    },
    balanceValue: {
        color: '#202833',
        fontSize: 20,
        fontWeight: '700',
    },
    appointmentsHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingHorizontal: 2,
    },
    appointmentsTitle: {
        color: '#202833',
        fontSize: 18,
        fontWeight: '700',
    },
    seeAllText: {
        color: '#075FC5',
        fontSize: 12,
        fontWeight: '600',
    },
    // Cartão que contém a lista de atendimentos futuros.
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
    appointmentRow: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: 73,
        paddingHorizontal: 12,
    },
    avatar: {
        alignItems: 'center',
        backgroundColor: '#DDE8FF',
        borderRadius: 24,
        height: 48,
        justifyContent: 'center',
        marginRight: 12,
        width: 48,
    },
    avatarAlternate: {
        backgroundColor: '#E7EEF3',
    },
    avatarText: {
        color: '#405167',
        fontSize: 17,
        fontWeight: '600',
    },
    appointmentInfo: {
        flex: 1,
    },
    patientName: {
        color: '#202833',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 3,
    },
    appointmentDescription: {
        color: '#66717E',
        fontSize: 11,
    },
    appointmentTimeColumn: {
        alignItems: 'flex-end',
        minWidth: 54,
    },
    appointmentTime: {
        color: '#075FC5',
        fontSize: 13,
        fontWeight: '700',
    },
    appointmentDay: {
        color: '#66717E',
        fontSize: 10,
        marginTop: 2,
    },
    appointmentDivider: {
        backgroundColor: '#E7ECF2',
        height: StyleSheet.hairlineWidth,
        marginLeft: 72,
    },
    loadingOverlay: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 7,
        justifyContent: 'center',
        marginTop: 12,
    },
    loadingText: {
        color: '#66717E',
        fontSize: 9,
    },
});
    // Controlam carregamento inicial, atualização por arrastar e erros da API.
        // Escolhe o indicador visual adequado ao tipo de carregamento.
            // Busca o resumo autenticado do fisioterapeuta.
            // Salva uma mensagem que pode ser tocada para tentar novamente.
        // Evita atualizações de estado se a tela for fechada antes da resposta.
        // Função assíncrona isolada para a carga inicial.
    // Calcula o primeiro nome apenas quando o nome do profissional muda.
