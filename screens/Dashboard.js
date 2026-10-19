import { Text } from '../components/AccessibleText';
// Importação do conjunto de ícones Feather do Expo
import { Feather } from '@expo/vector-icons';
// Importação de hooks de ciclo de vida e estado do React
import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
// Importação de componentes visuais fundamentais do React Native
import {
    ActivityIndicator,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Componente de área segura para dispositivos com recorte (notch)
import { SafeAreaView } from 'react-native-safe-area-context';
// Logomarca visual do aplicativo Mova
import AppLogo from '../components/AppLogo/AppLogo';
// Menu de navegação inferior específico do paciente/usuário comum
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Serviço de requisição para buscar métricas e sessões do painel do paciente
import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
// Utilitário para leitura da sessão autenticada persistida no armazenamento local
import { getSession } from '../services/usuario/usuarioStorage';

// Função utilitária para converter e formatar datas de agendamento de forma amigável
function formatAppointmentDay(date) {
    // Se não houver data ou for marcado expressamente como 'hoje', retorna 'Hoje'
    if (!date || date === 'hoje') return 'Hoje';
    // Obtém a data de hoje no formato ISO YYYY-MM-DD
    const today = new Date().toISOString().slice(0, 10);
    // Se a data do agendamento bater com hoje
    if (date === today) return 'Hoje';
    // Calcula o dia de amanhã
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrow = tomorrowDate.toISOString().slice(0, 10);
    // Se for amanhã, retorna 'Amanhã'
    if (date === tomorrow) return 'Amanhã';

    // Para outras datas, extrai dia e mês e formata como DD/MM
    const [, month, day] = String(date).split('-');
    return day && month ? `${day}/${month}` : date;
}

// Valores padrão e de fallback usados caso a API ainda não possua dados cadastrados
const DEFAULT_PERFORMANCE = {
    progressoGeral: 0,
    faseAtual: 'Aguardando plano',
    exerciciosConcluidos: 0,
    exerciciosTotal: 0,
    exerciciosPendentes: 0,
    proximaConsulta: {
        quando: 'Não agendada',
        horario: '',
        tipo: 'Fisioterapia',
    },
};

// Componente principal da tela de Dashboard do Paciente
export default function Dashboard({ navigation, route, userPerformance }) {
    // Estado que gerencia a aba atualmente ativa no menu inferior
    const [activeTab, setActiveTab] = useState('Home');
    // Armazena o primeiro nome do paciente recebido via navegação ou fallback
    const [nomeUsuario, setNomeUsuario] = useState(route?.params?.nome || 'João');
    // Armazena os dados consolidados do dashboard vindos da API
    const [dashboardData, setDashboardData] = useState(null);
    // Indicador de carregamento assíncrono da sessão e métricas
    const [loadingSession, setLoadingSession] = useState(true);

    // Efeito para carregar a sessão persistida e as métricas do painel
    useFocusEffect(useCallback(() => {
        // Flag para prevenir atualizações de estado se o componente for desmontado
        let isMounted = true;

        // Função interna assíncrona de carregamento
        async function loadSessionAndDashboard() {
            try {
                // Recupera a sessão armazenada no SecureStore/AsyncStorage
                const session = await getSession();

                // Atualiza o nome de exibição do usuário autenticado
                if (isMounted && session?.user?.name) {
                    setNomeUsuario(session.user.name);
                }

                // Faz a chamada à API do paciente
                const data = await getPatientDashboard();
                if (isMounted && data) {
                    // Salva os dados consolidados no estado
                    setDashboardData(data);
                    // Programa avisos somente no aparelho, usando os dados que a
                    // dashboard já recebeu. Nenhuma notificação vai para o banco.
                    sincronizarLembretesDoPaciente(data).catch((error) => {
                        console.warn('[Notificações locais] Não foi possível sincronizar lembretes:', error.message);
                    });
                    // Atualiza o nome com a resposta da API se disponível
                    if (data.paciente?.nome) {
                        setNomeUsuario(data.paciente.nome);
                    }
                }
            } catch {
                // Em caso de falha de conexão, preserva os dados padrão para manter a UI estável
            } finally {
                // Conclui o carregamento da sessão
                if (isMounted) {
                    setLoadingSession(false);
                }
            }
        }

        // Executa a função de carregamento
        loadSessionAndDashboard();

        // Limpeza de cancelamento ao desmontar
        return () => {
            isMounted = false;
        };
    }, []));

    // Processa e normaliza as métricas de desempenho usando useMemo para performance
    const performance = useMemo(() => {
        // Se ainda não houver dados da API, mescla defaults com props externas
        if (!dashboardData) {
            return { ...DEFAULT_PERFORMANCE, ...userPerformance };
        }

        // Extrai totais ou recorre aos valores de fallback
        const totalExercicios = dashboardData.total_exercicios ?? DEFAULT_PERFORMANCE.exerciciosTotal;
        const exerciciosConcluidos = dashboardData.exercicios_concluidos_plano ?? 0;
        const proximas = dashboardData.proximas_sessoes || [];
        const primeiraSessao = proximas[0];

        // Retorna a estrutura consolidada
        return {
            ...DEFAULT_PERFORMANCE,
            exerciciosTotal: totalExercicios,
            exerciciosConcluidos,
            exerciciosPendentes: Math.max(0, totalExercicios - exerciciosConcluidos),
            progressoGeral: dashboardData.progresso_plano ?? 0,
            faseAtual: dashboardData.plano_atual?.nome || 'Aguardando plano',
            proximaConsulta: primeiraSessao ? {
                quando: formatAppointmentDay(primeiraSessao.data),
                horario: primeiraSessao.hora || '10:00',
                tipo: primeiraSessao.fisioterapeuta ? `Dr(a). ${primeiraSessao.fisioterapeuta}` : 'Fisioterapia',
            } : DEFAULT_PERFORMANCE.proximaConsulta,
            ...userPerformance,
        };
    }, [dashboardData, userPerformance]);

    // Desestrutura a próxima consulta agendada
    const { proximaConsulta } = performance;

    // Ação ao pressionar o botão de continuar tratamento: navega para Exercicios
    const handleTreatmentPress = () => {
        navigation.navigate('Exercicios');
    };

    return (
        // Contêiner principal com tratamento de topo seguro
        <SafeAreaView edges={['top']} style={styles.container}>
            {/* Barra de status customizada */}
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            {/* Conteúdo rolável da página */}
            <ScrollView
                bounces={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Cabeçalho superior contendo avatar, logo e sino */}
                <View style={styles.header}>
                    {/* Botão de avatar para abrir o perfil */}
                    <TouchableOpacity
                        accessibilityLabel="Abrir perfil"
                        onPress={() => navigation?.navigate('Perfil', { nome: nomeUsuario })}
                        style={styles.avatarButton}
                    >
                        <Feather name="user" size={19} color="#0867CF" />
                    </TouchableOpacity>

                    {/* Logo centralizada */}
                    <AppLogo style={styles.logo} />

                    {/* Botão de notificações */}
                    <TouchableOpacity accessibilityLabel="Notificações" style={styles.bellButton}>
                        <Feather name="bell" size={19} color="#075FC5" />
                    </TouchableOpacity>
                </View>

                {/* Saudação com o nome do paciente */}
                <View style={styles.greetingSection}>
                    <Text style={styles.greetingTitle}>Olá, {nomeUsuario || 'João'}!</Text>
                    <Text style={styles.greetingSubtitle}>
                        {dashboardData?.alta_registrada
                            ? 'Sua alta foi registrada. Consulte suas orientações em Minha evolução.'
                            : 'Acompanhe seu plano e registre como você está se sentindo.'}
                    </Text>
                </View>

                {/* Cartão de Progresso Geral */}
                <View style={styles.progressCard}>
                    {/* Título do progresso com ícone */}
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>{dashboardData?.alta_registrada && dashboardData?.plano_atual?.estado !== 'manutencao' ? 'Tratamento concluído' : 'Progresso do plano'}</Text>
                        <Feather name="trending-up" size={20} color="#0867CF" />
                    </View>

                    {/* Anel indicador com porcentagem central */}
                    <View style={styles.progressRing}>
                        <View style={[styles.progressSegment, styles.segmentTop]} />
                        <View style={[styles.progressSegment, styles.segmentRight]} />
                        <View style={[styles.progressSegment, styles.segmentBottom]} />
                        <View style={[styles.progressSegment, styles.segmentLeft]} />
                        <Text style={styles.progressValue}>{dashboardData?.alta_registrada && dashboardData?.plano_atual?.estado !== 'manutencao' ? 'Alta' : `${performance.progressoGeral}%`}</Text>
                    </View>

                    {/* Descrição da fase atual do paciente */}
                    <Text style={styles.phaseText}>{performance.faseAtual}</Text>
                </View>

                {/* Linha de resumo com dois cartões: Exercícios de hoje e Próxima consulta */}
                <View style={styles.summaryRow}>
                    {/* Cartão de exercícios concluídos/totais */}
                    <View style={[styles.summaryCard, styles.exerciseCard]}>
                        <View style={styles.smallIconCircle}>
                            <Feather name="activity" size={17} color="#0867CF" />
                        </View>
                        <Text style={styles.exerciseValue}>
                            {performance.exerciciosConcluidos}/{performance.exerciciosTotal}
                        </Text>
                        <Text style={styles.exerciseCaption}>Exercícios do plano</Text>
                    </View>

                    {/* Cartão da próxima consulta */}
                    <View style={[styles.summaryCard, styles.appointmentCard]}>
                        <View style={[styles.smallIconCircle, styles.calendarCircle]}>
                            <Feather name="calendar" size={17} color="#FFFFFF" />
                        </View>
                        <Text style={styles.appointmentTitle}>{proximaConsulta.quando}</Text>
                        <Text style={styles.appointmentCaption}>
                            {proximaConsulta.horario} - {proximaConsulta.tipo}
                        </Text>
                    </View>
                </View>

                {/* Cartão de incentivo com botão de navegação para a tela de exercícios */}
                <View style={styles.treatmentCard}>
                    <Text style={styles.treatmentTitle}>{dashboardData?.alta_registrada && dashboardData?.plano_atual?.estado !== 'manutencao' ? 'Orientações após a alta' : 'Continue seu tratamento'}</Text>
                    <Text style={styles.treatmentSubtitle}>
                        {dashboardData?.alta_registrada && dashboardData?.plano_atual?.estado !== 'manutencao'
                            ? 'Seu relatório final está disponível em Minha evolução.'
                            : `Você tem ${performance.exerciciosPendentes} exercícios do plano ainda não concluídos.`}
                    </Text>

                    {/* Botão de ação direta para os exercícios */}
                    <TouchableOpacity
                        style={styles.treatmentButton}
                        activeOpacity={0.85}
                        onPress={handleTreatmentPress}
                    >
                        <Text style={styles.treatmentButtonText}>Ver exercícios</Text>
                        <Feather name="arrow-right" size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        accessibilityLabel="Abrir diário de evolução e relatório de alta"
                        onPress={() => navigation.navigate('MinhaEvolucao')}
                        style={[styles.treatmentButton, { marginTop: 10 }]}
                    >
                        <Text style={styles.treatmentButtonText}>Minha evolução</Text>
                        <Feather name="book-open" size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        accessibilityLabel="Abrir minha agenda"
                        onPress={() => navigation.navigate('MinhaAgenda')}
                        style={[styles.treatmentButton, { marginTop: 10 }]}
                    >
                        <Text style={styles.treatmentButtonText}>Minha agenda e lista de espera</Text>
                        <Feather name="calendar" size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* Indicador de carregamento discreto enquanto a sessão é verificada */}
                {loadingSession && (
                    <View style={styles.loadingSession}>
                        <ActivityIndicator size="small" color="#0867CF" />
                    </View>
                )}
            </ScrollView>

            {/* Menu inferior persistente para o paciente */}
            <MenuUsuario
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                navigation={navigation}
            />
        </SafeAreaView>
    );
}

// Estilos visuais do componente Dashboard
const styles = StyleSheet.create({
    // Contêiner com cor de fundo padrão clara
    container: {
        flex: 1,
        backgroundColor: '#F6F9FD',
    },
    // Espaçamentos internos da lista rolável
    scrollContent: {
        paddingHorizontal: 17,
        paddingTop: 10,
        paddingBottom: 24,
    },
    // Cabeçalho superior contendo os botões laterais e a logo
    header: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
    },
    // Botão circular com o ícone de usuário
    avatarButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#E6F1FC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    // Posicionamento absoluto central da logo
    logo: {
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -46 }],
        width: 92,
        height: 39,
    },
    // Botão do sino de notificações
    bellButton: {
        alignItems: 'center',
        height: 36,
        justifyContent: 'center',
        width: 36,
    },
    // Seção de texto de boas-vindas
    greetingSection: {
        marginTop: 23,
        marginBottom: 39,
    },
    // Título de boas-vindas com o nome do usuário
    greetingTitle: {
        color: '#131B26',
        fontSize: 25,
        fontWeight: '700',
        letterSpacing: -0.35,
        marginBottom: 10,
    },
    // Subtítulo motivacional
    greetingSubtitle: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
    },
    // Cartão de destaque de progresso com elevação/sombra
    progressCard: {
        minHeight: 228,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 17,
        shadowColor: '#A6B5C7',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.12,
        shadowRadius: 11,
        elevation: 2,
    },
    // Linha de cabeçalho do cartão de progresso
    progressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    // Rótulo textual do progresso geral
    progressLabel: {
        color: '#202A35',
        fontSize: 13,
        fontWeight: '700',
    },
    // Círculo customizado do progresso
    progressRing: {
        width: 95,
        height: 95,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 23,
        marginBottom: 18,
    },
    // Segmento individual do anel de progresso
    progressSegment: {
        position: 'absolute',
        backgroundColor: '#0867CF',
        borderRadius: 7,
    },
    // Segmento superior do anel
    segmentTop: {
        width: 38,
        height: 9,
        top: 0,
        transform: [{ rotate: '7deg' }],
    },
    // Segmento lateral direito do anel
    segmentRight: {
        width: 9,
        height: 37,
        right: 0,
        transform: [{ rotate: '5deg' }],
    },
    // Segmento inferior do anel
    segmentBottom: {
        width: 38,
        height: 9,
        bottom: 0,
        transform: [{ rotate: '7deg' }],
    },
    // Segmento lateral esquerdo do anel
    segmentLeft: {
        width: 9,
        height: 37,
        left: 0,
        transform: [{ rotate: '5deg' }],
    },
    // Texto do valor percentual do progresso
    progressValue: {
        color: '#1F2937',
        fontSize: 22,
        fontWeight: '700',
    },
    // Texto descritivo da fase atual de reabilitação
    phaseText: {
        color: '#374151',
        fontSize: 11,
        textAlign: 'center',
    },
    // Linha com os dois cartões de resumo
    summaryRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
    },
    // Estilo base comum dos cartões de resumo
    summaryCard: {
        minHeight: 92,
        borderRadius: 12,
        padding: 11,
    },
    // Cartão de resumo de exercícios
    exerciseCard: {
        flex: 0.96,
        backgroundColor: '#FFFFFF',
        shadowColor: '#A6B5C7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
    },
    // Cartão com destaque azul para a próxima consulta
    appointmentCard: {
        flex: 1.04,
        backgroundColor: '#2476DB',
    },
    // Círculo pequeno para abrigar o ícone
    smallIconCircle: {
        width: 27,
        height: 27,
        borderRadius: 14,
        backgroundColor: '#E7F0FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
    },
    // Variação de fundo semitransparente para ícone no cartão azul
    calendarCircle: {
        backgroundColor: 'rgba(255, 255, 255, 0.19)',
    },
    // Valor em destaque dos exercícios
    exerciseValue: {
        color: '#1F2937',
        fontSize: 21,
        fontWeight: '800',
        lineHeight: 23,
    },
    // Legenda dos exercícios
    exerciseCaption: {
        color: '#374151',
        fontSize: 10,
        marginTop: 1,
    },
    // Título da data da consulta
    appointmentTitle: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
        marginTop: 1,
    },
    // Horário e tipo de consulta
    appointmentCaption: {
        color: '#FFFFFF',
        fontSize: 10,
        marginTop: 2,
    },
    // Cartão incentivador de continuidade do tratamento
    treatmentCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DDE5EF',
        borderWidth: 1,
        borderRadius: 12,
        padding: 20,
        marginTop: 49,
        shadowColor: '#A6B5C7',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
    },
    // Título do cartão de tratamento
    treatmentTitle: {
        color: '#18202B',
        fontSize: 21,
        fontWeight: '700',
        marginBottom: 5,
    },
    // Subtítulo do cartão de tratamento
    treatmentSubtitle: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 20,
    },
    // Botão de navegação para os exercícios
    treatmentButton: {
        minHeight: 48,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 3,
        backgroundColor: '#075FC5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    // Texto do botão de tratamento
    treatmentButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
        flexShrink: 1,
        textAlign: 'center',
    },
    // Contêiner do indicador de carregamento de sessão
    loadingSession: {
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
    },
});
