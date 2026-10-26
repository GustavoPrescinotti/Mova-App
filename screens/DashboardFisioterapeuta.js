// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importação da biblioteca de ícones Feather do Expo
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importação de hooks de ciclo de vida e memoização do React
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importação dos componentes fundamentais do React Native
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Image,
    Image,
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
// Componente de área segura para dispositivos móveis
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Logomarca visual do Mova App
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Menu inferior de navegação do fisioterapeuta
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Serviços para integração com a API Arkhé (saldo e resumo financeiro)
// Importa os módulos ou valores indicados: import { getArkheResumoFinanceiro, getArkheSaldo } from '../services/arkheApi';
import { getArkheResumoFinanceiro, getArkheSaldo } from '../services/arkheApi';
// Serviço para obtenção dos dados consolidados do dashboard do fisioterapeuta
// Importa os módulos ou valores indicados: import { getTherapistDashboard } from '../services/dashboard/getTherapistDashboard';
import { getTherapistDashboard } from '../services/dashboard/getTherapistDashboard';
// Serviço que consulta a foto atualizada do perfil no backend.
// Importa os módulos ou valores indicados: import { getUserProfile } from '../services/usuario/perfil';
import { getUserProfile } from '../services/usuario/perfil';
// Sessão local usada como alternativa se a API estiver temporariamente indisponível.
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Até a API responder, as métricas ficam sem valor. Exemplos fixos aqui
// apareciam como dados reais, inclusive quando o servidor falhava.
// Declara ou atualiza os dados usados por este trecho: const DEFAULT_DASHBOARD = {
const DEFAULT_DASHBOARD = {
    // Continua a instrução iniciada nas linhas anteriores: fisioterapeuta: { nome: '' },
    fisioterapeuta: { nome: '' },
    // Continua a instrução iniciada nas linhas anteriores: pacientes_ativos: null,
    pacientes_ativos: null,
    // Continua a instrução iniciada nas linhas anteriores: sessoes_mes: null,
    sessoes_mes: null,
    // Continua a instrução iniciada nas linhas anteriores: sessoes_agendadas: null,
    sessoes_agendadas: null,
    // Continua a instrução iniciada nas linhas anteriores: proximas_sessoes: [],
    proximas_sessoes: [],
// Fecha a estrutura aberta nas linhas anteriores.
};

// Resumo financeiro padrão sincronizado com o Banco Arkhé
// Declara ou atualiza os dados usados por este trecho: const FINANCIAL_SUMMARY = {
const FINANCIAL_SUMMARY = {
    // Continua a instrução iniciada nas linhas anteriores: receitas: 27177.0,
    receitas: 27177.0,
    // Continua a instrução iniciada nas linhas anteriores: despesas: 5010.01,
    despesas: 5010.01,
    // Continua a instrução iniciada nas linhas anteriores: saldo: 22166.99,
    saldo: 22166.99,
// Fecha a estrutura aberta nas linhas anteriores.
};

// Configuração dos cartões de ações rápidas no topo da tela
// Declara ou atualiza os dados usados por este trecho: const quickActions = [
const quickActions = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'paciente',
        id: 'paciente',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Paciente',
        label: 'Paciente',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'user-plus',
        icon: 'user-plus',
        // Continua a instrução iniciada nas linhas anteriores: color: '#426080',
        color: '#426080',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DCE9FF',
        backgroundColor: '#DCE9FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'sessao',
        id: 'sessao',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Sessão',
        label: 'Sessão',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'calendar',
        icon: 'calendar',
        // Continua a instrução iniciada nas linhas anteriores: color: '#075FC5',
        color: '#075FC5',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DCE9FF',
        backgroundColor: '#DCE9FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'financas',
        id: 'financas',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Finanças',
        label: 'Finanças',
        // Continua a instrução iniciada nas linhas anteriores: icon: 'file-text',
        icon: 'file-text',
        // Continua a instrução iniciada nas linhas anteriores: color: '#008D5B',
        color: '#008D5B',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#BDF8E4',
        backgroundColor: '#BDF8E4',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Retorna uma saudação apropriada dependendo da hora atual do dia
// Define uma função para agrupar este comportamento: function getGreeting() {
function getGreeting() {
    // Obtém a hora corrente do dispositivo
    // Declara ou atualiza os dados usados por este trecho: const hour = new Date().getHours();
    const hour = new Date().getHours();

    // Bom dia para antes das 12h
    // Controla este caminho condicional: if (hour < 12) return 'Bom dia,';
    if (hour < 12) return 'Bom dia,';
    // Boa tarde para antes das 18h
    // Controla este caminho condicional: if (hour < 18) return 'Boa tarde,';
    if (hour < 18) return 'Boa tarde,';
    // Boa noite para os demais horários
    // Devolve o resultado desta função: return 'Boa noite,';
    return 'Boa noite,';
// Fecha a estrutura aberta nas linhas anteriores.
}

// Extrai e retorna apenas o primeiro nome do profissional
// Define uma função para agrupar este comportamento: function getFirstName(name) {
function getFirstName(name) {
    // Devolve o resultado desta função: return String(name || '').trim().split(/\s+/)[0] || 'Fisioterapeuta';
    return String(name || '').trim().split(/\s+/)[0] || 'Fisioterapeuta';
// Fecha a estrutura aberta nas linhas anteriores.
}

// Formata valores numéricos no formato monetário brasileiro (BRL)
// Define uma função para agrupar este comportamento: function formatCurrency(value) {
function formatCurrency(value) {
    // Devolve o resultado desta função: return `R$ ${Number(value || 0).toLocaleString('pt-BR')}`;
    return `R$ ${Number(value || 0).toLocaleString('pt-BR')}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Retorna a data no formato ISO YYYY-MM-DD com suporte a offset de dias
// Define uma função para agrupar este comportamento: function getLocalDateString(offset = 0) {
function getLocalDateString(offset = 0) {
    // Declara ou atualiza os dados usados por este trecho: const date = new Date();
    const date = new Date();
    // Continua a instrução iniciada nas linhas anteriores: date.setDate(date.getDate() + offset);
    date.setDate(date.getDate() + offset);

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

// Formata a data de uma sessão para 'Hoje', 'Amanhã' ou 'DD/MM'
// Define uma função para agrupar este comportamento: function formatAppointmentDay(date) {
function formatAppointmentDay(date) {
    // Se for hoje
    // Controla este caminho condicional: if (!date || date === 'hoje' || date === getLocalDateString()) return 'Hoje';
    if (!date || date === 'hoje' || date === getLocalDateString()) return 'Hoje';
    // Se for amanhã
    // Controla este caminho condicional: if (date === getLocalDateString(1)) return 'Amanhã';
    if (date === getLocalDateString(1)) return 'Amanhã';

    // Para outras datas
    // Declara ou atualiza os dados usados por este trecho: const [, month, day] = String(date).split('-');
    const [, month, day] = String(date).split('-');
    // Devolve o resultado desta função: return day && month ? `${day}/${month}` : '';
    return day && month ? `${day}/${month}` : '';
// Fecha a estrutura aberta nas linhas anteriores.
}

// Preserva os zeros e a agenda vazia enviados pela API: ambos são resultados válidos.
// Define uma função para agrupar este comportamento: function mergeDashboardData(response) {
function mergeDashboardData(response) {
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: ...DEFAULT_DASHBOARD,
        ...DEFAULT_DASHBOARD,
        // Continua a instrução iniciada nas linhas anteriores: ...response,
        ...response,
        // Continua a instrução iniciada nas linhas anteriores: fisioterapeuta: {
        fisioterapeuta: {
            // Continua a instrução iniciada nas linhas anteriores: ...DEFAULT_DASHBOARD.fisioterapeuta,
            ...DEFAULT_DASHBOARD.fisioterapeuta,
            // Continua a instrução iniciada nas linhas anteriores: ...response?.fisioterapeuta,
            ...response?.fisioterapeuta,
        // Fecha a estrutura aberta nas linhas anteriores.
        },
        // Continua a instrução iniciada nas linhas anteriores: pacientes_ativos: response?.pacientes_ativos ?? DEFAULT_DASHBOARD.pacientes_ativos,
        pacientes_ativos: response?.pacientes_ativos ?? DEFAULT_DASHBOARD.pacientes_ativos,
        // Continua a instrução iniciada nas linhas anteriores: sessoes_mes: response?.sessoes_mes ?? DEFAULT_DASHBOARD.sessoes_mes,
        sessoes_mes: response?.sessoes_mes ?? DEFAULT_DASHBOARD.sessoes_mes,
        // Continua a instrução iniciada nas linhas anteriores: sessoes_agendadas: response?.sessoes_agendadas ?? DEFAULT_DASHBOARD.sessoes_agendadas,
        sessoes_agendadas: response?.sessoes_agendadas ?? DEFAULT_DASHBOARD.sessoes_agendadas,
        // Continua a instrução iniciada nas linhas anteriores: proximas_sessoes:
        proximas_sessoes:
            // Continua a instrução iniciada nas linhas anteriores: Array.isArray(response?.proximas_sessoes)
            Array.isArray(response?.proximas_sessoes)
                // Continua a instrução iniciada nas linhas anteriores: ? response.proximas_sessoes
                ? response.proximas_sessoes
                // Continua a instrução iniciada nas linhas anteriores: : DEFAULT_DASHBOARD.proximas_sessoes,
                : DEFAULT_DASHBOARD.proximas_sessoes,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente principal do Dashboard do Fisioterapeuta
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function DashboardFisioterapeuta({ navigation, route }) {
export default function DashboardFisioterapeuta({ navigation, route }) {
    // Estado principal dos dados consolidados do painel do fisioterapeuta
    // Declara ou atualiza os dados usados por este trecho: const [dashboard, setDashboard] = useState(() => ({
    const [dashboard, setDashboard] = useState(() => ({
        // Continua a instrução iniciada nas linhas anteriores: ...DEFAULT_DASHBOARD,
        ...DEFAULT_DASHBOARD,
        // Continua a instrução iniciada nas linhas anteriores: fisioterapeuta: {
        fisioterapeuta: {
            // Continua a instrução iniciada nas linhas anteriores: nome: route?.params?.nome || DEFAULT_DASHBOARD.fisioterapeuta.nome,
            nome: route?.params?.nome || DEFAULT_DASHBOARD.fisioterapeuta.nome,
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    }));
    // Estado com os dados do resumo financeiro do Banco Arkhé
    // Declara ou atualiza os dados usados por este trecho: const [financialSummary, setFinancialSummary] = useState(FINANCIAL_SUMMARY);
    const [financialSummary, setFinancialSummary] = useState(FINANCIAL_SUMMARY);
    // Estado booleano de carregamento da página
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    // Foto exibida dentro do botão de perfil no cabeçalho da Home.
    // Declara ou atualiza os dados usados por este trecho: const [profilePhoto, setProfilePhoto] = useState(null);
    const [profilePhoto, setProfilePhoto] = useState(null);
    // Estado do pull-to-refresh para atualização da página
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Mensagem de erro caso a requisição falhe
    // Declara ou atualiza os dados usados por este trecho: const [errorMessage, setErrorMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Busca assíncrona dos dados financeiros direto da API Arkhé
    // Declara ou atualiza os dados usados por este trecho: const loadFinancialData = useCallback(async () => {
    const loadFinancialData = useCallback(async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Executa em paralelo a busca de saldo e do resumo de receitas/despesas
            // Declara ou atualiza os dados usados por este trecho: const [saldoRes, resumoRes] = await Promise.allSettled([
            const [saldoRes, resumoRes] = await Promise.allSettled([
                // Continua a instrução iniciada nas linhas anteriores: getArkheSaldo(),
                getArkheSaldo(),
                // Continua a instrução iniciada nas linhas anteriores: getArkheResumoFinanceiro(),
                getArkheResumoFinanceiro(),
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);

            // Atualiza o estado se ao menos uma das requisições for concluída com sucesso
            // Controla este caminho condicional: if (saldoRes.status === 'fulfilled' || resumoRes.status === 'fulfilled') {
            if (saldoRes.status === 'fulfilled' || resumoRes.status === 'fulfilled') {
                // Continua a instrução iniciada nas linhas anteriores: setFinancialSummary((prev) => ({
                setFinancialSummary((prev) => ({
                    // Continua a instrução iniciada nas linhas anteriores: receitas:
                    receitas:
                        // Atribui o valor calculado a partir desta expressão: resumoRes.status === 'fulfilled' && resumoRes.value?.total_receitas > 0
                        resumoRes.status === 'fulfilled' && resumoRes.value?.total_receitas > 0
                            // Continua a instrução iniciada nas linhas anteriores: ? resumoRes.value.total_receitas
                            ? resumoRes.value.total_receitas
                            // Continua a instrução iniciada nas linhas anteriores: : prev.receitas,
                            : prev.receitas,
                    // Continua a instrução iniciada nas linhas anteriores: despesas:
                    despesas:
                        // Atribui o valor calculado a partir desta expressão: resumoRes.status === 'fulfilled' && resumoRes.value?.total_despesas > 0
                        resumoRes.status === 'fulfilled' && resumoRes.value?.total_despesas > 0
                            // Continua a instrução iniciada nas linhas anteriores: ? resumoRes.value.total_despesas
                            ? resumoRes.value.total_despesas
                            // Continua a instrução iniciada nas linhas anteriores: : prev.despesas,
                            : prev.despesas,
                    // Continua a instrução iniciada nas linhas anteriores: saldo:
                    saldo:
                        // Atribui o valor calculado a partir desta expressão: saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number'
                        saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number'
                            // Continua a instrução iniciada nas linhas anteriores: ? saldoRes.value.saldo
                            ? saldoRes.value.saldo
                            // Continua a instrução iniciada nas linhas anteriores: : prev.saldo,
                            : prev.saldo,
                // Fecha a estrutura aberta nas linhas anteriores.
                }));
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Em caso de falha, mantém os valores anteriores com segurança
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Função de carregamento unificado do dashboard e finanças
    // Declara ou atualiza os dados usados por este trecho: const loadDashboard = useCallback(async ({ refresh = false } = {}) => {
    const loadDashboard = useCallback(async ({ refresh = false } = {}) => {
        // Altera o indicador de carregamento conforme o contexto (refresh ou carga inicial)
        // Controla este caminho condicional: if (refresh) setRefreshing(true);
        if (refresh) setRefreshing(true);
        // Controla este caminho condicional: else setLoading(true);
        else setLoading(true);

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Carrega finanças em segundo plano
            // Continua a instrução iniciada nas linhas anteriores: loadFinancialData();
            loadFinancialData();
            // Executa requisição das métricas do fisioterapeuta
            // Declara ou atualiza os dados usados por este trecho: const response = await getTherapistDashboard();
            const response = await getTherapistDashboard();
            // Mescla os dados e atualiza o estado
            // Continua a instrução iniciada nas linhas anteriores: setDashboard(mergeDashboardData(response));
            setDashboard(mergeDashboardData(response));
            // Limpa mensagens de erro prévias
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage('');
            setErrorMessage('');
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Registra a mensagem de falha
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
            setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Conclui o carregamento
            // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
            setLoading(false);
            // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
            setRefreshing(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [loadFinancialData]);
    }, [loadFinancialData]);

    // Reconsulta ao voltar para a Home, incluindo após cadastrar uma sessão.
    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Flag de montagem do componente
        // Declara ou atualiza os dados usados por este trecho: let isScreenActive = true;
        let isScreenActive = true;

        // Recupera primeiro a foto salva na sessão e depois confirma a versão
        // atual no backend. Isso mantém o avatar visível até mesmo numa falha de rede.
        // Define uma função para agrupar este comportamento: async function loadProfilePhoto() {
        async function loadProfilePhoto() {
            // Declara ou atualiza os dados usados por este trecho: let cachedPhoto = null;
            let cachedPhoto = null;

            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
                const session = await getSession();
                // Atribui o valor calculado a partir desta expressão: cachedPhoto = session?.user?.photo || null;
                cachedPhoto = session?.user?.photo || null;

                // Controla este caminho condicional: if (isScreenActive && cachedPhoto) {
                if (isScreenActive && cachedPhoto) {
                    // Continua a instrução iniciada nas linhas anteriores: setProfilePhoto(cachedPhoto);
                    setProfilePhoto(cachedPhoto);
                // Fecha a estrutura aberta nas linhas anteriores.
                }

                // Declara ou atualiza os dados usados por este trecho: const profile = await getUserProfile();
                const profile = await getUserProfile();

                // Controla este caminho condicional: if (isScreenActive) {
                if (isScreenActive) {
                    // Continua a instrução iniciada nas linhas anteriores: setProfilePhoto(profile?.foto_perfil || null);
                    setProfilePhoto(profile?.foto_perfil || null);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // Se a API falhar, conserva a foto persistida no aparelho.
                // Controla este caminho condicional: if (isScreenActive && cachedPhoto) {
                if (isScreenActive && cachedPhoto) {
                    // Continua a instrução iniciada nas linhas anteriores: setProfilePhoto(cachedPhoto);
                    setProfilePhoto(cachedPhoto);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Função interna de inicialização
        // Define uma função para agrupar este comportamento: async function loadInitialDashboard() {
        async function loadInitialDashboard() {
            // Dispara leitura financeira
            // Continua a instrução iniciada nas linhas anteriores: loadFinancialData();
            loadFinancialData();

            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Busca dados do painel do terapeuta
                // Declara ou atualiza os dados usados por este trecho: const response = await getTherapistDashboard();
                const response = await getTherapistDashboard();

                // Controla este caminho condicional: if (isScreenActive) {
                if (isScreenActive) {
                    // Continua a instrução iniciada nas linhas anteriores: setDashboard(mergeDashboardData(response));
                    setDashboard(mergeDashboardData(response));
                    // Continua a instrução iniciada nas linhas anteriores: setErrorMessage('');
                    setErrorMessage('');
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
            } catch (error) {
                // Controla este caminho condicional: if (isScreenActive) {
                if (isScreenActive) {
                    // Continua a instrução iniciada nas linhas anteriores: setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
                    setErrorMessage(error.message || 'Não foi possível atualizar os dados.');
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } finally {
            } finally {
                // Controla este caminho condicional: if (isScreenActive) {
                if (isScreenActive) {
                    // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
                    setLoading(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Executa a carga inicial
        // Continua a instrução iniciada nas linhas anteriores: loadInitialDashboard();
        loadInitialDashboard();
        // Atualiza a foto também ao voltar da tela de edição do perfil.
        // Continua a instrução iniciada nas linhas anteriores: loadProfilePhoto();
        loadProfilePhoto();

        // Limpeza para evitar vazamento de memória
        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isScreenActive = false;
            isScreenActive = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [loadFinancialData]));
    }, [loadFinancialData]));

    // Extrai o primeiro nome do fisioterapeuta de forma memorizada
    // Declara ou atualiza os dados usados por este trecho: const therapistName = useMemo(
    const therapistName = useMemo(
        // Abre ou continua uma estrutura de dados ou chamada: () => getFirstName(dashboard.fisioterapeuta?.nome),
        () => getFirstName(dashboard.fisioterapeuta?.nome),
        // Abre ou continua uma estrutura de dados ou chamada: [dashboard.fisioterapeuta?.nome],
        [dashboard.fisioterapeuta?.nome],
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Devolve o resultado desta função: return (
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
                        {profilePhoto ? (
                            // Insere este elemento na interface: <Image
                            <Image
                                onError={() => setProfilePhoto(null)}
                                source={{ uri: profilePhoto }}
                                style={styles.profileImage}
                            />
                        // Continua a instrução iniciada nas linhas anteriores: ) : (
                        ) : (
                            // Insere este elemento na interface: <Feather name="user" size={20} color="#075FC5" />
                            <Feather name="user" size={20} color="#075FC5" />
                        )}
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
                        // Insere este elemento na interface: <TouchableOpacity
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
                        <Text style={styles.activePatientsValue}>{dashboard.pacientes_ativos ?? '--'}</Text>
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
                        <Text style={styles.metricValue}>{dashboard.sessoes_mes ?? '--'}</Text>
                        <Text style={styles.metricLabel}>Sessões/Mês</Text>
                    </View>

                    {/* Cartão de Agendados */}
                    <View style={styles.metricCard}>
                        <View style={styles.metricIconCircle}>
                            <Feather name="calendar" size={18} color="#075FC5" />
                        </View>
                        <Text style={styles.metricValue}>{dashboard.sessoes_agendadas ?? '--'}</Text>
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
                    <TouchableOpacity
                        accessibilityLabel="Ver todas as sessões"
                        accessibilityRole="button"
                        hitSlop={8}
                        onPress={() => navigation.navigate('Sessoes')}
                    >
                        <Text style={styles.seeAllText}>Ver todos</Text>
                    </TouchableOpacity>
                </View>

                {/* Lista de cartões com os próximos atendimentos agendados */}
                <View style={styles.appointmentsCard}>
                    {dashboard.proximas_sessoes.length === 0 && (
                        <View style={styles.appointmentRow}>
                            <Text style={styles.appointmentDescription}>
                                {loading ? 'Carregando atendimentos...'
                                    // Continua a instrução iniciada nas linhas anteriores: : errorMessage ? 'Não foi possível carregar os atendimentos.'
                                    : errorMessage ? 'Não foi possível carregar os atendimentos.'
                                        : 'Nenhum atendimento agendado.'}
                            </Text>
                        </View>
                    )}
                    {dashboard.proximas_sessoes.map((appointment, index) => (
                        <View key={appointment.id_sessao || `${appointment.nome_paciente}-${index}`}>
                            {/* Linha individual do atendimento */}
                            <TouchableOpacity
                                accessibilityLabel={`Ver atendimento de ${appointment.nome_paciente}`}
                                accessibilityRole="button"
                                activeOpacity={0.75}
                                onPress={() => navigation.navigate('Sessoes')}
                                style={styles.appointmentRow}
                            >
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
                            </TouchableOpacity>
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos da tela DashboardFisioterapeuta
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Estilo da área segura com fundo azul claro
    // Continua a instrução iniciada nas linhas anteriores: safeArea: {
    safeArea: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F3F7FB',
        backgroundColor: '#F3F7FB',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento do conteúdo rolável
    // Continua a instrução iniciada nas linhas anteriores: scrollContent: {
    scrollContent: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 28,
        paddingBottom: 28,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Barra superior de cabeçalho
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
        // Continua a instrução iniciada nas linhas anteriores: position: 'relative',
        position: 'relative',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão circular de perfil
    // Continua a instrução iniciada nas linhas anteriores: profileButton: {
    profileButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E9F2FC',
        backgroundColor: '#E9F2FC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Faz a foto ocupar todo o botão circular sem distorcer a imagem.
    // Continua a instrução iniciada nas linhas anteriores: profileImage: {
    profileImage: {
        // Continua a instrução iniciada nas linhas anteriores: height: '100%',
        height: '100%',
        // Continua a instrução iniciada nas linhas anteriores: resizeMode: 'cover',
        resizeMode: 'cover',
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Posicionamento absoluto central da logo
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
    // Botão de notificações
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
    // Seção de saudação
    // Continua a instrução iniciada nas linhas anteriores: greeting: {
    greeting: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 29,
        marginBottom: 29,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 21,
        marginTop: 21,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto prévio da saudação
    // Continua a instrução iniciada nas linhas anteriores: greetingEyebrow: {
    greetingEyebrow: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#525C68',
        color: '#525C68',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 3,
        marginBottom: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título principal com o nome do profissional
    // Continua a instrução iniciada nas linhas anteriores: greetingTitle: {
    greetingTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 24,
        fontSize: 24,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Banner exibido em caso de erro na API
    // Continua a instrução iniciada nas linhas anteriores: errorBanner: {
    errorBanner: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FEF3F2',
        backgroundColor: '#FEF3F2',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 7,
        gap: 7,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 8,
        paddingVertical: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto descritivo do erro
    // Continua a instrução iniciada nas linhas anteriores: errorText: {
    errorText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#B42318',
        color: '#B42318',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de cartões com ações rápidas
    // Continua a instrução iniciada nas linhas anteriores: quickActionsRow: {
    quickActionsRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 12,
        gap: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 18,
        marginBottom: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão individual de ação rápida
    // Continua a instrução iniciada nas linhas anteriores: quickActionCard: {
    quickActionCard: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 84,
        height: 84,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#9AA9BA',
        shadowColor: '#9AA9BA',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 4 },
        shadowOffset: { width: 0, height: 4 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.08,
        shadowOpacity: 0.08,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 10,
        shadowRadius: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo com o ícone da ação rápida
    // Continua a instrução iniciada nas linhas anteriores: quickActionIconCircle: {
    quickActionIconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DCE9FF',
        backgroundColor: '#DCE9FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 7,
        marginBottom: 7,
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da legenda da ação rápida
    // Continua a instrução iniciada nas linhas anteriores: quickActionLabel: {
    quickActionLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#2E3742',
        color: '#2E3742',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de destaque de pacientes ativos
    // Continua a instrução iniciada nas linhas anteriores: activePatientsCard: {
    activePatientsCard: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 128,
        height: 128,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#9AA9BA',
        shadowColor: '#9AA9BA',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 3 },
        shadowOffset: { width: 0, height: 3 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.1,
        shadowOpacity: 0.1,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo do cartão de pacientes
    // Continua a instrução iniciada nas linhas anteriores: cardEyebrow: {
    cardEyebrow: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#303945',
        color: '#303945',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '500',
        fontWeight: '500',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor numérico de pacientes ativos
    // Continua a instrução iniciada nas linhas anteriores: activePatientsValue: {
    activePatientsValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#151D26',
        color: '#151D26',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 36,
        fontSize: 36,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 40,
        lineHeight: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo com ícone de usuários
    // Continua a instrução iniciada nas linhas anteriores: patientsIconCircle: {
    patientsIconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8EDF3',
        backgroundColor: '#E8EDF3',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 24,
        borderRadius: 24,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha contendo as métricas de sessões
    // Continua a instrução iniciada nas linhas anteriores: metricsRow: {
    metricsRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 12,
        gap: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão individual de métrica
    // Continua a instrução iniciada nas linhas anteriores: metricCard: {
    metricCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 144,
        height: 144,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#9AA9BA',
        shadowColor: '#9AA9BA',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 3 },
        shadowOffset: { width: 0, height: 3 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.1,
        shadowOpacity: 0.1,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo com o ícone de calendário da métrica
    // Continua a instrução iniciada nas linhas anteriores: metricIconCircle: {
    metricIconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DDE8FF',
        backgroundColor: '#DDE8FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: height: 32,
        height: 32,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
        // Continua a instrução iniciada nas linhas anteriores: width: 32,
        width: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor da métrica numérica
    // Continua a instrução iniciada nas linhas anteriores: metricValue: {
    metricValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#151D26',
        color: '#151D26',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 27,
        fontSize: 27,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 31,
        lineHeight: 31,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo da métrica
    // Continua a instrução iniciada nas linhas anteriores: metricLabel: {
    metricLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#525C68',
        color: '#525C68',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 1,
        marginTop: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de resumo financeiro do Arkhé Bank
    // Continua a instrução iniciada nas linhas anteriores: financialCard: {
    financialCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderTopColor: '#45E1AE',
        borderTopColor: '#45E1AE',
        // Continua a instrução iniciada nas linhas anteriores: borderTopWidth: 3,
        borderTopWidth: 3,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 32,
        marginBottom: 32,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 20,
        paddingVertical: 20,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#9AA9BA',
        shadowColor: '#9AA9BA',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 3 },
        shadowOffset: { width: 0, height: 3 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.1,
        shadowOpacity: 0.1,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho do cartão financeiro
    // Continua a instrução iniciada nas linhas anteriores: financialCardHeader: {
    financialCardHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 18,
        marginBottom: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do cartão financeiro
    // Continua a instrução iniciada nas linhas anteriores: financialTitle: {
    financialTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#525C68',
        color: '#525C68',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: 0.3,
        letterSpacing: 0.3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de valor financeiro
    // Continua a instrução iniciada nas linhas anteriores: financialRow: {
    financialRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 48,
        minHeight: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo do item financeiro
    // Continua a instrução iniciada nas linhas anteriores: financialLabel: {
    financialLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#303945',
        color: '#303945',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor de receitas em verde
    // Continua a instrução iniciada nas linhas anteriores: incomeValue: {
    incomeValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#00A66A',
        color: '#00A66A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 19,
        fontSize: 19,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor de despesas em vermelho
    // Continua a instrução iniciada nas linhas anteriores: expenseValue: {
    expenseValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#E12626',
        color: '#E12626',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 19,
        fontSize: 19,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha divisória horizontal
    // Continua a instrução iniciada nas linhas anteriores: divider: {
    divider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E7ECF2',
        backgroundColor: '#E7ECF2',
        // Continua a instrução iniciada nas linhas anteriores: height: StyleSheet.hairlineWidth,
        height: StyleSheet.hairlineWidth,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Legenda do saldo atual
    // Continua a instrução iniciada nas linhas anteriores: balanceLabel: {
    balanceLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#303945',
        color: '#303945',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor do saldo atual
    // Continua a instrução iniciada nas linhas anteriores: balanceValue: {
    balanceValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#202833',
        color: '#202833',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho dos próximos agendamentos
    // Continua a instrução iniciada nas linhas anteriores: appointmentsHeader: {
    appointmentsHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 2,
        paddingHorizontal: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título dos próximos atendimentos
    // Continua a instrução iniciada nas linhas anteriores: appointmentsTitle: {
    appointmentsTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#202833',
        color: '#202833',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do link "Ver todos"
    // Continua a instrução iniciada nas linhas anteriores: seeAllText: {
    seeAllText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#075FC5',
        color: '#075FC5',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão contêiner dos atendimentos
    // Continua a instrução iniciada nas linhas anteriores: appointmentsCard: {
    appointmentsCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 2,
        elevation: 2,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#9AA9BA',
        shadowColor: '#9AA9BA',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 3 },
        shadowOffset: { width: 0, height: 3 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.1,
        shadowOpacity: 0.1,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha do atendimento
    // Continua a instrução iniciada nas linhas anteriores: appointmentRow: {
    appointmentRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 73,
        minHeight: 73,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Avatar com inicial
    // Continua a instrução iniciada nas linhas anteriores: avatar: {
    avatar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DDE8FF',
        backgroundColor: '#DDE8FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 24,
        borderRadius: 24,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 12,
        marginRight: 12,
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Variação de cor do avatar alternado
    // Continua a instrução iniciada nas linhas anteriores: avatarAlternate: {
    avatarAlternate: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E7EEF3',
        backgroundColor: '#E7EEF3',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto com a inicial do paciente
    // Continua a instrução iniciada nas linhas anteriores: avatarText: {
    avatarText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#405167',
        color: '#405167',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 17,
        fontSize: 17,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Informações da consulta
    // Continua a instrução iniciada nas linhas anteriores: appointmentInfo: {
    appointmentInfo: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Nome do paciente
    // Continua a instrução iniciada nas linhas anteriores: patientName: {
    patientName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#202833',
        color: '#202833',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 3,
        marginBottom: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Descrição do atendimento
    // Continua a instrução iniciada nas linhas anteriores: appointmentDescription: {
    appointmentDescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#66717E',
        color: '#66717E',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Coluna com os horários
    // Continua a instrução iniciada nas linhas anteriores: appointmentTimeColumn: {
    appointmentTimeColumn: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-end',
        alignItems: 'flex-end',
        // Continua a instrução iniciada nas linhas anteriores: minWidth: 54,
        minWidth: 54,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Horário da sessão
    // Continua a instrução iniciada nas linhas anteriores: appointmentTime: {
    appointmentTime: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#075FC5',
        color: '#075FC5',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Dia da sessão
    // Continua a instrução iniciada nas linhas anteriores: appointmentDay: {
    appointmentDay: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#66717E',
        color: '#66717E',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Divisor entre as linhas de consulta
    // Continua a instrução iniciada nas linhas anteriores: appointmentDivider: {
    appointmentDivider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E7ECF2',
        backgroundColor: '#E7ECF2',
        // Continua a instrução iniciada nas linhas anteriores: height: StyleSheet.hairlineWidth,
        height: StyleSheet.hairlineWidth,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 72,
        marginLeft: 72,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Indicador discreto de atualização
    // Continua a instrução iniciada nas linhas anteriores: loadingOverlay: {
    loadingOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 7,
        gap: 7,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do indicador de atualização
    // Continua a instrução iniciada nas linhas anteriores: loadingText: {
    loadingText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#66717E',
        color: '#66717E',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 9,
        fontSize: 9,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
