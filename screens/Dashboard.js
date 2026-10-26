// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importação do conjunto de ícones Feather do Expo
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importação de hooks de ciclo de vida e estado do React
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importação de componentes visuais fundamentais do React Native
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
// Componente de área segura para dispositivos com recorte (notch)
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Logomarca visual do aplicativo Mova
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Menu de navegação inferior específico do paciente/usuário comum
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Serviço de requisição para buscar métricas e sessões do painel do paciente
// Importa os módulos ou valores indicados: import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
// Importa os módulos ou valores indicados: import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
// Utilitário para leitura da sessão autenticada persistida no armazenamento local
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';
import ProfileAvatar from '../components/ProfileAvatar/ProfileAvatar';

// Função utilitária para converter e formatar datas de agendamento de forma amigável
// Define uma função para agrupar este comportamento: function formatAppointmentDay(date) {
function formatAppointmentDay(date) {
    // Se não houver data ou for marcado expressamente como 'hoje', retorna 'Hoje'
    // Controla este caminho condicional: if (!date || date === 'hoje') return 'Hoje';
    if (!date || date === 'hoje') return 'Hoje';
    // Obtém a data de hoje no formato ISO YYYY-MM-DD
    // Declara ou atualiza os dados usados por este trecho: const today = new Date().toISOString().slice(0, 10);
    const today = new Date().toISOString().slice(0, 10);
    // Se a data do agendamento bater com hoje
    // Controla este caminho condicional: if (date === today) return 'Hoje';
    if (date === today) return 'Hoje';
    // Calcula o dia de amanhã
    // Declara ou atualiza os dados usados por este trecho: const tomorrowDate = new Date();
    const tomorrowDate = new Date();
    // Continua a instrução iniciada nas linhas anteriores: tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    // Declara ou atualiza os dados usados por este trecho: const tomorrow = tomorrowDate.toISOString().slice(0, 10);
    const tomorrow = tomorrowDate.toISOString().slice(0, 10);
    // Se for amanhã, retorna 'Amanhã'
    // Controla este caminho condicional: if (date === tomorrow) return 'Amanhã';
    if (date === tomorrow) return 'Amanhã';

    // Para outras datas, extrai dia e mês e formata como DD/MM
    // Declara ou atualiza os dados usados por este trecho: const [, month, day] = String(date).split('-');
    const [, month, day] = String(date).split('-');
    // Devolve o resultado desta função: return day && month ? `${day}/${month}` : date;
    return day && month ? `${day}/${month}` : date;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Valores padrão e de fallback usados caso a API ainda não possua dados cadastrados
// Declara ou atualiza os dados usados por este trecho: const DEFAULT_PERFORMANCE = {
const DEFAULT_PERFORMANCE = {
    // Continua a instrução iniciada nas linhas anteriores: progressoGeral: 0,
    progressoGeral: 0,
    // Continua a instrução iniciada nas linhas anteriores: faseAtual: 'Aguardando plano',
    faseAtual: 'Aguardando plano',
    // Continua a instrução iniciada nas linhas anteriores: exerciciosConcluidos: 0,
    exerciciosConcluidos: 0,
    // Continua a instrução iniciada nas linhas anteriores: exerciciosTotal: 0,
    exerciciosTotal: 0,
    // Continua a instrução iniciada nas linhas anteriores: exerciciosPendentes: 0,
    exerciciosPendentes: 0,
    // Continua a instrução iniciada nas linhas anteriores: proximaConsulta: {
    proximaConsulta: {
        // Continua a instrução iniciada nas linhas anteriores: quando: 'Não agendada',
        quando: 'Não agendada',
        // Continua a instrução iniciada nas linhas anteriores: horario: '',
        horario: '',
        // Continua a instrução iniciada nas linhas anteriores: tipo: 'Fisioterapia',
        tipo: 'Fisioterapia',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Componente principal da tela de Dashboard do Paciente
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Dashboard({ navigation, route, userPerformance }) {
export default function Dashboard({ navigation, route, userPerformance }) {
    // Estado que gerencia a aba atualmente ativa no menu inferior
    // Declara ou atualiza os dados usados por este trecho: const [activeTab, setActiveTab] = useState('Home');
    const [activeTab, setActiveTab] = useState('Home');
    // Armazena o primeiro nome do paciente recebido via navegação ou fallback
    // Declara ou atualiza os dados usados por este trecho: const [nomeUsuario, setNomeUsuario] = useState(route?.params?.nome || 'João');
    const [nomeUsuario, setNomeUsuario] = useState(route?.params?.nome || 'João');
    // Armazena os dados consolidados do dashboard vindos da API
    // Declara ou atualiza os dados usados por este trecho: const [dashboardData, setDashboardData] = useState(null);
    const [dashboardData, setDashboardData] = useState(null);
    // Indicador de carregamento assíncrono da sessão e métricas
    // Declara ou atualiza os dados usados por este trecho: const [loadingSession, setLoadingSession] = useState(true);
    const [loadingSession, setLoadingSession] = useState(true);

    // Efeito para carregar a sessão persistida e as métricas do painel
    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Flag para prevenir atualizações de estado se o componente for desmontado
        // Declara ou atualiza os dados usados por este trecho: let isMounted = true;
        let isMounted = true;

        // Função interna assíncrona de carregamento
        // Define uma função para agrupar este comportamento: async function loadSessionAndDashboard() {
        async function loadSessionAndDashboard() {
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Recupera a sessão armazenada no SecureStore/AsyncStorage
                // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
                const session = await getSession();

                // Atualiza o nome de exibição do usuário autenticado
                // Controla este caminho condicional: if (isMounted && session?.user?.name) {
                if (isMounted && session?.user?.name) {
                    // Continua a instrução iniciada nas linhas anteriores: setNomeUsuario(session.user.name);
                    setNomeUsuario(session.user.name);
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Faz a chamada à API do paciente
                // Declara ou atualiza os dados usados por este trecho: const data = await getPatientDashboard();
                const data = await getPatientDashboard();
                // Controla este caminho condicional: if (isMounted && data) {
                if (isMounted && data) {
                    // Salva os dados consolidados no estado
                    // Continua a instrução iniciada nas linhas anteriores: setDashboardData(data);
                    setDashboardData(data);
                    // Programa avisos somente no aparelho, usando os dados que a
                    // dashboard já recebeu. Nenhuma notificação vai para o banco.
                    // Continua a instrução iniciada nas linhas anteriores: sincronizarLembretesDoPaciente(data).catch((error) => {
                    sincronizarLembretesDoPaciente(data).catch((error) => {
                        // Continua a instrução iniciada nas linhas anteriores: console.warn('[Notificações locais] Não foi possível sincronizar lembretes:', error.message);
                        console.warn('[Notificações locais] Não foi possível sincronizar lembretes:', error.message);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    });
                    // Atualiza o nome com a resposta da API se disponível
                    // Controla este caminho condicional: if (data.paciente?.nome) {
                    if (data.paciente?.nome) {
                        // Continua a instrução iniciada nas linhas anteriores: setNomeUsuario(data.paciente.nome);
                        setNomeUsuario(data.paciente.nome);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Em caso de falha de conexão, preserva os dados padrão para manter a UI estável
            // Continua a instrução iniciada nas linhas anteriores: } finally {
            } finally {
                // Conclui o carregamento da sessão
                // Controla este caminho condicional: if (isMounted) {
                if (isMounted) {
                    // Continua a instrução iniciada nas linhas anteriores: setLoadingSession(false);
                    setLoadingSession(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Executa a função de carregamento
        // Continua a instrução iniciada nas linhas anteriores: loadSessionAndDashboard();
        loadSessionAndDashboard();

        // Limpeza de cancelamento ao desmontar
        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isMounted = false;
            isMounted = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, []));
    }, []));

    // Processa e normaliza as métricas de desempenho usando useMemo para performance
    // Declara ou atualiza os dados usados por este trecho: const performance = useMemo(() => {
    const performance = useMemo(() => {
        // Se ainda não houver dados da API, mescla defaults com props externas
        // Controla este caminho condicional: if (!dashboardData) {
        if (!dashboardData) {
            // Devolve o resultado desta função: return { ...DEFAULT_PERFORMANCE, ...userPerformance };
            return { ...DEFAULT_PERFORMANCE, ...userPerformance };
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Extrai totais ou recorre aos valores de fallback
        // Declara ou atualiza os dados usados por este trecho: const totalExercicios = dashboardData.total_exercicios ?? DEFAULT_PERFORMANCE.exerciciosTotal;
        const totalExercicios = dashboardData.total_exercicios ?? DEFAULT_PERFORMANCE.exerciciosTotal;
        // Declara ou atualiza os dados usados por este trecho: const exerciciosConcluidos = dashboardData.exercicios_concluidos_plano ?? 0;
        const exerciciosConcluidos = dashboardData.exercicios_concluidos_plano ?? 0;
        // Declara ou atualiza os dados usados por este trecho: const proximas = dashboardData.proximas_sessoes || [];
        const proximas = dashboardData.proximas_sessoes || [];
        // Declara ou atualiza os dados usados por este trecho: const primeiraSessao = proximas[0];
        const primeiraSessao = proximas[0];

        // Retorna a estrutura consolidada
        // Devolve o resultado desta função: return {
        return {
            // Continua a instrução iniciada nas linhas anteriores: ...DEFAULT_PERFORMANCE,
            ...DEFAULT_PERFORMANCE,
            // Continua a instrução iniciada nas linhas anteriores: exerciciosTotal: totalExercicios,
            exerciciosTotal: totalExercicios,
            // Continua a instrução iniciada nas linhas anteriores: exerciciosConcluidos,
            exerciciosConcluidos,
            // Continua a instrução iniciada nas linhas anteriores: exerciciosPendentes: Math.max(0, totalExercicios - exerciciosConcluidos),
            exerciciosPendentes: Math.max(0, totalExercicios - exerciciosConcluidos),
            // Continua a instrução iniciada nas linhas anteriores: progressoGeral: dashboardData.progresso_plano ?? 0,
            progressoGeral: dashboardData.progresso_plano ?? 0,
            // Continua a instrução iniciada nas linhas anteriores: faseAtual: dashboardData.plano_atual?.nome || 'Aguardando plano',
            faseAtual: dashboardData.plano_atual?.nome || 'Aguardando plano',
            // Continua a instrução iniciada nas linhas anteriores: proximaConsulta: primeiraSessao ? {
            proximaConsulta: primeiraSessao ? {
                // Continua a instrução iniciada nas linhas anteriores: quando: formatAppointmentDay(primeiraSessao.data),
                quando: formatAppointmentDay(primeiraSessao.data),
                // Continua a instrução iniciada nas linhas anteriores: horario: primeiraSessao.hora || '10:00',
                horario: primeiraSessao.hora || '10:00',
                // Continua a instrução iniciada nas linhas anteriores: tipo: primeiraSessao.fisioterapeuta ? `Dr(a). ${primeiraSessao.fisioterapeuta}` : 'Fisioterapia',
                tipo: primeiraSessao.fisioterapeuta ? `Dr(a). ${primeiraSessao.fisioterapeuta}` : 'Fisioterapia',
            // Continua a instrução iniciada nas linhas anteriores: } : DEFAULT_PERFORMANCE.proximaConsulta,
            } : DEFAULT_PERFORMANCE.proximaConsulta,
            // Continua a instrução iniciada nas linhas anteriores: ...userPerformance,
            ...userPerformance,
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [dashboardData, userPerformance]);
    }, [dashboardData, userPerformance]);

    // Desestrutura a próxima consulta agendada
    // Declara ou atualiza os dados usados por este trecho: const { proximaConsulta } = performance;
    const { proximaConsulta } = performance;

    // Ação ao pressionar o botão de continuar tratamento: navega para Exercicios
    // Declara ou atualiza os dados usados por este trecho: const handleTreatmentPress = () => {
    const handleTreatmentPress = () => {
        // Continua a instrução iniciada nas linhas anteriores: navigation.navigate('Exercicios');
        navigation.navigate('Exercicios');
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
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
                        <ProfileAvatar color="#0867CF" size={36} />
                    </TouchableOpacity>

                    {/* Logo centralizada */}
                    <AppLogo style={styles.logo} />

                    {/* Botão de notificações */}
                    <TouchableOpacity
                        accessibilityLabel="Abrir notificações"
                        onPress={() => navigation.navigate('Notificacoes')}
                        style={styles.bellButton}
                    >
                        <Feather name="bell" size={19} color="#075FC5" />
                    </TouchableOpacity>
                </View>

                {/* Saudação com o nome do paciente */}
                <View style={styles.greetingSection}>
                    <Text style={styles.greetingTitle}>Olá, {nomeUsuario || 'João'}!</Text>
                    <Text style={styles.greetingSubtitle}>
                        {dashboardData?.alta_registrada
                            // Continua a instrução iniciada nas linhas anteriores: ? 'Sua alta foi registrada. Consulte suas orientações em Minha evolução.'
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
                            // Continua a instrução iniciada nas linhas anteriores: ? 'Seu relatório final está disponível em Minha evolução.'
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do componente Dashboard
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Contêiner com cor de fundo padrão clara
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6F9FD',
        backgroundColor: '#F6F9FD',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamentos internos da lista rolável
    // Continua a instrução iniciada nas linhas anteriores: scrollContent: {
    scrollContent: {
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 17,
        paddingHorizontal: 17,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 10,
        paddingTop: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 24,
        paddingBottom: 24,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho superior contendo os botões laterais e a logo
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: position: 'relative',
        position: 'relative',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão circular com o ícone de usuário
    // Continua a instrução iniciada nas linhas anteriores: avatarButton: {
    avatarButton: {
        // Continua a instrução iniciada nas linhas anteriores: width: 36,
        width: 36,
        // Continua a instrução iniciada nas linhas anteriores: height: 36,
        height: 36,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E6F1FC',
        backgroundColor: '#E6F1FC',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Posicionamento absoluto central da logo
    // Continua a instrução iniciada nas linhas anteriores: logo: {
    logo: {
        // Continua a instrução iniciada nas linhas anteriores: left: '50%',
        left: '50%',
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: transform: [{ translateX: -46 }],
        transform: [{ translateX: -46 }],
        // Continua a instrução iniciada nas linhas anteriores: width: 92,
        width: 92,
        // Continua a instrução iniciada nas linhas anteriores: height: 39,
        height: 39,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão do sino de notificações
    // Continua a instrução iniciada nas linhas anteriores: bellButton: {
    bellButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 36,
        height: 36,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 36,
        width: 36,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Seção de texto de boas-vindas
    // Continua a instrução iniciada nas linhas anteriores: greetingSection: {
    greetingSection: {
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 23,
        marginTop: 23,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 39,
        marginBottom: 39,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título de boas-vindas com o nome do usuário
    // Continua a instrução iniciada nas linhas anteriores: greetingTitle: {
    greetingTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#131B26',
        color: '#131B26',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 25,
        fontSize: 25,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.35,
        letterSpacing: -0.35,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo motivacional
    // Continua a instrução iniciada nas linhas anteriores: greetingSubtitle: {
    greetingSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#4B5563',
        color: '#4B5563',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
        lineHeight: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de destaque de progresso com elevação/sombra
    // Continua a instrução iniciada nas linhas anteriores: progressCard: {
    progressCard: {
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 228,
        minHeight: 228,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 20,
        paddingTop: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 17,
        paddingBottom: 17,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#A6B5C7',
        shadowColor: '#A6B5C7',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 5 },
        shadowOffset: { width: 0, height: 5 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.12,
        shadowOpacity: 0.12,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 11,
        shadowRadius: 11,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de cabeçalho do cartão de progresso
    // Continua a instrução iniciada nas linhas anteriores: progressHeader: {
    progressHeader: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo textual do progresso geral
    // Continua a instrução iniciada nas linhas anteriores: progressLabel: {
    progressLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#202A35',
        color: '#202A35',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo customizado do progresso
    // Continua a instrução iniciada nas linhas anteriores: progressRing: {
    progressRing: {
        // Continua a instrução iniciada nas linhas anteriores: width: 95,
        width: 95,
        // Continua a instrução iniciada nas linhas anteriores: height: 95,
        height: 95,
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
        alignSelf: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 23,
        marginTop: 23,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 18,
        marginBottom: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Segmento individual do anel de progresso
    // Continua a instrução iniciada nas linhas anteriores: progressSegment: {
    progressSegment: {
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0867CF',
        backgroundColor: '#0867CF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 7,
        borderRadius: 7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Segmento superior do anel
    // Continua a instrução iniciada nas linhas anteriores: segmentTop: {
    segmentTop: {
        // Continua a instrução iniciada nas linhas anteriores: width: 38,
        width: 38,
        // Continua a instrução iniciada nas linhas anteriores: height: 9,
        height: 9,
        // Continua a instrução iniciada nas linhas anteriores: top: 0,
        top: 0,
        // Continua a instrução iniciada nas linhas anteriores: transform: [{ rotate: '7deg' }],
        transform: [{ rotate: '7deg' }],
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Segmento lateral direito do anel
    // Continua a instrução iniciada nas linhas anteriores: segmentRight: {
    segmentRight: {
        // Continua a instrução iniciada nas linhas anteriores: width: 9,
        width: 9,
        // Continua a instrução iniciada nas linhas anteriores: height: 37,
        height: 37,
        // Continua a instrução iniciada nas linhas anteriores: right: 0,
        right: 0,
        // Continua a instrução iniciada nas linhas anteriores: transform: [{ rotate: '5deg' }],
        transform: [{ rotate: '5deg' }],
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Segmento inferior do anel
    // Continua a instrução iniciada nas linhas anteriores: segmentBottom: {
    segmentBottom: {
        // Continua a instrução iniciada nas linhas anteriores: width: 38,
        width: 38,
        // Continua a instrução iniciada nas linhas anteriores: height: 9,
        height: 9,
        // Continua a instrução iniciada nas linhas anteriores: bottom: 0,
        bottom: 0,
        // Continua a instrução iniciada nas linhas anteriores: transform: [{ rotate: '7deg' }],
        transform: [{ rotate: '7deg' }],
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Segmento lateral esquerdo do anel
    // Continua a instrução iniciada nas linhas anteriores: segmentLeft: {
    segmentLeft: {
        // Continua a instrução iniciada nas linhas anteriores: width: 9,
        width: 9,
        // Continua a instrução iniciada nas linhas anteriores: height: 37,
        height: 37,
        // Continua a instrução iniciada nas linhas anteriores: left: 0,
        left: 0,
        // Continua a instrução iniciada nas linhas anteriores: transform: [{ rotate: '5deg' }],
        transform: [{ rotate: '5deg' }],
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do valor percentual do progresso
    // Continua a instrução iniciada nas linhas anteriores: progressValue: {
    progressValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1F2937',
        color: '#1F2937',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 22,
        fontSize: 22,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto descritivo da fase atual de reabilitação
    // Continua a instrução iniciada nas linhas anteriores: phaseText: {
    phaseText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#374151',
        color: '#374151',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha com os dois cartões de resumo
    // Continua a instrução iniciada nas linhas anteriores: summaryRow: {
    summaryRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo base comum dos cartões de resumo
    // Continua a instrução iniciada nas linhas anteriores: summaryCard: {
    summaryCard: {
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 92,
        minHeight: 92,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: padding: 11,
        padding: 11,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de resumo de exercícios
    // Continua a instrução iniciada nas linhas anteriores: exerciseCard: {
    exerciseCard: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 0.96,
        flex: 0.96,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#A6B5C7',
        shadowColor: '#A6B5C7',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 4 },
        shadowOffset: { width: 0, height: 4 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.1,
        shadowOpacity: 0.1,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 10,
        shadowRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão com destaque azul para a próxima consulta
    // Continua a instrução iniciada nas linhas anteriores: appointmentCard: {
    appointmentCard: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1.04,
        flex: 1.04,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#2476DB',
        backgroundColor: '#2476DB',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo pequeno para abrigar o ícone
    // Continua a instrução iniciada nas linhas anteriores: smallIconCircle: {
    smallIconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: width: 27,
        width: 27,
        // Continua a instrução iniciada nas linhas anteriores: height: 27,
        height: 27,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E7F0FF',
        backgroundColor: '#E7F0FF',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Variação de fundo semitransparente para ícone no cartão azul
    // Continua a instrução iniciada nas linhas anteriores: calendarCircle: {
    calendarCircle: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(255, 255, 255, 0.19)',
        backgroundColor: 'rgba(255, 255, 255, 0.19)',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor em destaque dos exercícios
    // Continua a instrução iniciada nas linhas anteriores: exerciseValue: {
    exerciseValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1F2937',
        color: '#1F2937',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 21,
        fontSize: 21,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 23,
        lineHeight: 23,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Legenda dos exercícios
    // Continua a instrução iniciada nas linhas anteriores: exerciseCaption: {
    exerciseCaption: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#374151',
        color: '#374151',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 1,
        marginTop: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título da data da consulta
    // Continua a instrução iniciada nas linhas anteriores: appointmentTitle: {
    appointmentTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 1,
        marginTop: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Horário e tipo de consulta
    // Continua a instrução iniciada nas linhas anteriores: appointmentCaption: {
    appointmentCaption: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão incentivador de continuidade do tratamento
    // Continua a instrução iniciada nas linhas anteriores: treatmentCard: {
    treatmentCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DDE5EF',
        borderColor: '#DDE5EF',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 49,
        marginTop: 49,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#A6B5C7',
        shadowColor: '#A6B5C7',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 5 },
        shadowOffset: { width: 0, height: 5 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.1,
        shadowOpacity: 0.1,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 10,
        shadowRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do cartão de tratamento
    // Continua a instrução iniciada nas linhas anteriores: treatmentTitle: {
    treatmentTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#18202B',
        color: '#18202B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 21,
        fontSize: 21,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 5,
        marginBottom: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo do cartão de tratamento
    // Continua a instrução iniciada nas linhas anteriores: treatmentSubtitle: {
    treatmentSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#4B5563',
        color: '#4B5563',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
        lineHeight: 20,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 20,
        marginBottom: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de navegação para os exercícios
    // Continua a instrução iniciada nas linhas anteriores: treatmentButton: {
    treatmentButton: {
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 48,
        minHeight: 48,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 3,
        borderRadius: 3,
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#075FC5',
        backgroundColor: '#075FC5',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 7,
        gap: 7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de tratamento
    // Continua a instrução iniciada nas linhas anteriores: treatmentButtonText: {
    treatmentButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: flexShrink: 1,
        flexShrink: 1,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner do indicador de carregamento de sessão
    // Continua a instrução iniciada nas linhas anteriores: loadingSession: {
    loadingSession: {
        // Continua a instrução iniciada nas linhas anteriores: height: 20,
        height: 20,
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
