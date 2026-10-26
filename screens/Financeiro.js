// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones vetoriais das bibliotecas Feather e MaterialCommunityIcons do Expo
// Importa os módulos ou valores indicados: import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Importação de hooks essenciais do React
// Importa os módulos ou valores indicados: import React, { useCallback, useEffect, useState } from 'react';
import React, { useCallback, useEffect, useState } from 'react';
// Importação dos componentes fundamentais do React Native
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: KeyboardAvoidingView,
    KeyboardAvoidingView,
    // Continua a instrução iniciada nas linhas anteriores: Modal,
    Modal,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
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
// Componente de área segura para dispositivos com recorte (notch)
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Logomarca visual do aplicativo Mova
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Menu de navegação inferior voltado para o perfil de Fisioterapeuta
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import ProfileAvatar from '../components/ProfileAvatar/ProfileAvatar';
// Funções de integração com a API do Banco Arkhé (saldo, conta, extrato e Pix)
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: consultarCobrancaPixArkhe,
    consultarCobrancaPixArkhe,
    // Continua a instrução iniciada nas linhas anteriores: criarCobrancaPixArkhe,
    criarCobrancaPixArkhe,
    // Continua a instrução iniciada nas linhas anteriores: getArkheConta,
    getArkheConta,
    // Continua a instrução iniciada nas linhas anteriores: getArkheMovimentacoes,
    getArkheMovimentacoes,
    // Continua a instrução iniciada nas linhas anteriores: getArkheResumoFinanceiro,
    getArkheResumoFinanceiro,
    // Continua a instrução iniciada nas linhas anteriores: getArkheSaldo,
    getArkheSaldo,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/arkheApi';
} from '../services/arkheApi';

// Lista de transações padrão utilizadas como fallback em caso de rede indisponível
// Declara ou atualiza os dados usados por este trecho: const DEFAULT_TRANSACTIONS = [
const DEFAULT_TRANSACTIONS = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'tx-1',
        id: 'tx-1',
        // Continua a instrução iniciada nas linhas anteriores: title: 'Sessão de Rafael',
        title: 'Sessão de Rafael',
        // Continua a instrução iniciada nas linhas anteriores: date: 'Oct 24',
        date: 'Oct 24',
        // Continua a instrução iniciada nas linhas anteriores: category: 'Clínico',
        category: 'Clínico',
        // Continua a instrução iniciada nas linhas anteriores: type: 'income',
        type: 'income',
        // Continua a instrução iniciada nas linhas anteriores: amount: 150.0,
        amount: 150.0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'tx-2',
        id: 'tx-2',
        // Continua a instrução iniciada nas linhas anteriores: title: 'Suprimentos médicos',
        title: 'Suprimentos médicos',
        // Continua a instrução iniciada nas linhas anteriores: date: 'Oct 22',
        date: 'Oct 22',
        // Continua a instrução iniciada nas linhas anteriores: category: 'Equipamento',
        category: 'Equipamento',
        // Continua a instrução iniciada nas linhas anteriores: type: 'expense',
        type: 'expense',
        // Continua a instrução iniciada nas linhas anteriores: amount: 320.0,
        amount: 320.0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'tx-3',
        id: 'tx-3',
        // Continua a instrução iniciada nas linhas anteriores: title: 'Sessão de Gustavo',
        title: 'Sessão de Gustavo',
        // Continua a instrução iniciada nas linhas anteriores: date: 'Oct 20',
        date: 'Oct 20',
        // Continua a instrução iniciada nas linhas anteriores: category: 'Pacote',
        category: 'Pacote',
        // Continua a instrução iniciada nas linhas anteriores: type: 'income',
        type: 'income',
        // Continua a instrução iniciada nas linhas anteriores: amount: 450.0,
        amount: 450.0,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Formata valores numéricos para o padrão monetário brasileiro (com 2 casas decimais)
// Define uma função para agrupar este comportamento: function formatCurrency(val) {
function formatCurrency(val) {
    // Declara ou atualiza os dados usados por este trecho: const num = Number(val || 0);
    const num = Number(val || 0);
    // Devolve o resultado desta função: return num.toLocaleString('pt-BR', {
    return num.toLocaleString('pt-BR', {
        // Continua a instrução iniciada nas linhas anteriores: minimumFractionDigits: 2,
        minimumFractionDigits: 2,
        // Continua a instrução iniciada nas linhas anteriores: maximumFractionDigits: 2,
        maximumFractionDigits: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Converte strings de data da API em formato amigável para o extrato (ex: 24 de out.)
// Define uma função para agrupar este comportamento: function formatTransactionDate(dateStr) {
function formatTransactionDate(dateStr) {
    // Retorna 'Hoje' caso não haja data informada
    // Controla este caminho condicional: if (!dateStr) return 'Hoje';
    if (!dateStr) return 'Hoje';
    // Normaliza separadores de espaço para T
    // Declara ou atualiza os dados usados por este trecho: const cleanStr = String(dateStr).replace(' ', 'T');
    const cleanStr = String(dateStr).replace(' ', 'T');
    // Declara ou atualiza os dados usados por este trecho: const date = new Date(cleanStr);
    const date = new Date(cleanStr);
    // Se a data for inválida, extrai apenas o primeiro segmento
    // Controla este caminho condicional: if (isNaN(date.getTime())) return String(dateStr).split(' ')[0] || 'Recente';
    if (isNaN(date.getTime())) return String(dateStr).split(' ')[0] || 'Recente';
    // Formata dia com 2 dígitos e mês abreviado em português
    // Devolve o resultado desta função: return date.toLocaleDateString('pt-BR', {
    return date.toLocaleDateString('pt-BR', {
        // Continua a instrução iniciada nas linhas anteriores: day: '2-digit',
        day: '2-digit',
        // Continua a instrução iniciada nas linhas anteriores: month: 'short',
        month: 'short',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente principal da tela de Gestão Financeira integrada ao Banco Arkhé
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Financeiro({ navigation }) {
export default function Financeiro({ navigation }) {
    // Dados cadastrais da conta corrente no Arkhé Bank (agência, número da conta)
    // Declara ou atualiza os dados usados por este trecho: const [conta, setConta] = useState(null);
    const [conta, setConta] = useState(null);
    // Saldo atual em conta
    // Declara ou atualiza os dados usados por este trecho: const [balance, setBalance] = useState(22166.99);
    const [balance, setBalance] = useState(22166.99);
    // Total de receitas no mês vigente
    // Declara ou atualiza os dados usados por este trecho: const [monthlyIncome, setMonthlyIncome] = useState(27177.0);
    const [monthlyIncome, setMonthlyIncome] = useState(27177.0);
    // Total de despesas no mês vigente
    // Declara ou atualiza os dados usados por este trecho: const [monthlyExpenses, setMonthlyExpenses] = useState(5010.01);
    const [monthlyExpenses, setMonthlyExpenses] = useState(5010.01);
    // Lista de transações/extrato bancário
    // Declara ou atualiza os dados usados por este trecho: const [transactions, setTransactions] = useState(DEFAULT_TRANSACTIONS);
    const [transactions, setTransactions] = useState(DEFAULT_TRANSACTIONS);
    // Indicador de status de conexão ativa com o Banco Arkhé
    // Declara ou atualiza os dados usados por este trecho: const [isBankOnline, setIsBankOnline] = useState(false);
    const [isBankOnline, setIsBankOnline] = useState(false);
    // Indicador de carregamento inicial
    // Declara ou atualiza os dados usados por este trecho: const [loading, setLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    // Indicador de atualização por pull-to-refresh
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Alternador para exibir todas as transações ou apenas as 5 mais recentes
    // Declara ou atualiza os dados usados por este trecho: const [showAll, setShowAll] = useState(false);
    const [showAll, setShowAll] = useState(false);

    // Controle de visibilidade da cobrança Pix.
    // Declara ou atualiza os dados usados por este trecho: const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Estados do formulário de cobrança Pix Arkhé
    // Declara ou atualiza os dados usados por este trecho: const [pixAmount, setPixAmount] = useState('');
    const [pixAmount, setPixAmount] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [pixGenerating, setPixGenerating] = useState(false);
    const [pixGenerating, setPixGenerating] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [pixChecking, setPixChecking] = useState(false);
    const [pixChecking, setPixChecking] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [pixCharge, setPixCharge] = useState(null);
    const [pixCharge, setPixCharge] = useState(null);

    // Função para buscar dados em tempo real da API do Banco Arkhé
    // Declara ou atualiza os dados usados por este trecho: const fetchBankData = useCallback(async () => {
    const fetchBankData = useCallback(async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Executa em paralelo as requisições de saldo, conta, resumo e extrato
            // Declara ou atualiza os dados usados por este trecho: const [saldoRes, contaRes, resumoRes, movRes] = await Promise.allSettled([
            const [saldoRes, contaRes, resumoRes, movRes] = await Promise.allSettled([
                // Continua a instrução iniciada nas linhas anteriores: getArkheSaldo(),
                getArkheSaldo(),
                // Continua a instrução iniciada nas linhas anteriores: getArkheConta(),
                getArkheConta(),
                // Continua a instrução iniciada nas linhas anteriores: getArkheResumoFinanceiro(),
                getArkheResumoFinanceiro(),
                // Continua a instrução iniciada nas linhas anteriores: getArkheMovimentacoes(),
                getArkheMovimentacoes(),
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);

            // Atualiza o saldo bancário
            // Controla este caminho condicional: if (saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number') {
            if (saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number') {
                // Continua a instrução iniciada nas linhas anteriores: setBalance(saldoRes.value.saldo);
                setBalance(saldoRes.value.saldo);
                // Continua a instrução iniciada nas linhas anteriores: setIsBankOnline(true);
                setIsBankOnline(true);
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Atualiza as informações da conta
            // Controla este caminho condicional: if (contaRes.status === 'fulfilled' && contaRes.value?.numero_conta) {
            if (contaRes.status === 'fulfilled' && contaRes.value?.numero_conta) {
                // Continua a instrução iniciada nas linhas anteriores: setConta(contaRes.value);
                setConta(contaRes.value);
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Atualiza o resumo de receitas e despesas do mês
            // Controla este caminho condicional: if (resumoRes.status === 'fulfilled') {
            if (resumoRes.status === 'fulfilled') {
                // Declara ou atualiza os dados usados por este trecho: const totalReceitas = Number(resumoRes.value?.total_receitas || 0);
                const totalReceitas = Number(resumoRes.value?.total_receitas || 0);
                // Declara ou atualiza os dados usados por este trecho: const totalDespesas = Number(resumoRes.value?.total_despesas || 0);
                const totalDespesas = Number(resumoRes.value?.total_despesas || 0);
                // Controla este caminho condicional: if (totalReceitas > 0) setMonthlyIncome(totalReceitas);
                if (totalReceitas > 0) setMonthlyIncome(totalReceitas);
                // Controla este caminho condicional: if (totalDespesas > 0) setMonthlyExpenses(totalDespesas);
                if (totalDespesas > 0) setMonthlyExpenses(totalDespesas);
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Atualiza as movimentações reais do extrato bancário
            // Controla este caminho condicional: if (movRes.status === 'fulfilled') {
            if (movRes.status === 'fulfilled') {
                // Declara ou atualiza os dados usados por este trecho: const apiMovs = movRes.value?.movimentacoes || [];
                const apiMovs = movRes.value?.movimentacoes || [];
                // Controla este caminho condicional: if (apiMovs.length > 0) {
                if (apiMovs.length > 0) {
                    // Declara ou atualiza os dados usados por este trecho: const normalized = apiMovs.map((m) => {
                    const normalized = apiMovs.map((m) => {
                        // Declara ou atualiza os dados usados por este trecho: const isEntrada = m.tipo === 'entrada';
                        const isEntrada = m.tipo === 'entrada';
                        // Declara ou atualiza os dados usados por este trecho: const contraparte =
                        const contraparte =
                            // Continua a instrução iniciada nas linhas anteriores: m.nome_contraparte ||
                            m.nome_contraparte ||
                            // Abre ou continua uma estrutura de dados ou chamada: (isEntrada ? m.nome_pagador : m.nome_recebedor) ||
                            (isEntrada ? m.nome_pagador : m.nome_recebedor) ||
                            // Continua a instrução iniciada nas linhas anteriores: 'Arkhé';
                            'Arkhé';
                        // Declara ou atualiza os dados usados por este trecho: const title = isEntrada
                        const title = isEntrada
                            // Continua a instrução iniciada nas linhas anteriores: ? `Pix de ${contraparte}`
                            ? `Pix de ${contraparte}`
                            // Continua a instrução iniciada nas linhas anteriores: : `Pix para ${contraparte}`;
                            : `Pix para ${contraparte}`;
                        // Declara ou atualiza os dados usados por este trecho: const category =
                        const category =
                            // Atribui o valor calculado a partir desta expressão: m.origem === 'pix_qrcode'
                            m.origem === 'pix_qrcode'
                                // Continua a instrução iniciada nas linhas anteriores: ? 'Pix QR Code'
                                ? 'Pix QR Code'
                                // Continua a instrução iniciada nas linhas anteriores: : 'Pix Transferência';
                                : 'Pix Transferência';

                        // Devolve o resultado desta função: return {
                        return {
                            // Continua a instrução iniciada nas linhas anteriores: id: String(m.id_movimentacao || Math.random()),
                            id: String(m.id_movimentacao || Math.random()),
                            // Continua a instrução iniciada nas linhas anteriores: title,
                            title,
                            // Continua a instrução iniciada nas linhas anteriores: date: formatTransactionDate(m.data_movimentacao),
                            date: formatTransactionDate(m.data_movimentacao),
                            // Continua a instrução iniciada nas linhas anteriores: category,
                            category,
                            // Continua a instrução iniciada nas linhas anteriores: type: isEntrada ? 'income' : 'expense',
                            type: isEntrada ? 'income' : 'expense',
                            // Continua a instrução iniciada nas linhas anteriores: amount: Number(m.valor || 0),
                            amount: Number(m.valor || 0),
                        // Fecha a estrutura aberta nas linhas anteriores.
                        };
                    // Fecha a estrutura aberta nas linhas anteriores.
                    });
                    // Continua a instrução iniciada nas linhas anteriores: setTransactions(normalized);
                    setTransactions(normalized);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Em caso de erro temporário, mantém os dados em memória e sinaliza offline
            // Continua a instrução iniciada nas linhas anteriores: setIsBankOnline(false);
            setIsBankOnline(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Ação acionada pelo gesto de puxar a tela para atualizar
    // Declara ou atualiza os dados usados por este trecho: const onRefresh = useCallback(async () => {
    const onRefresh = useCallback(async () => {
        // Continua a instrução iniciada nas linhas anteriores: setRefreshing(true);
        setRefreshing(true);
        // Aguarda a conclusão da operação assíncrona: await fetchBankData();
        await fetchBankData();
        // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
        setRefreshing(false);
    // Continua a instrução iniciada nas linhas anteriores: }, [fetchBankData]);
    }, [fetchBankData]);

    // Efeito para carregar os dados financeiros na montagem do componente
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let isScreenActive = true;
        let isScreenActive = true;

        // Define uma função para agrupar este comportamento: async function init() {
        async function init() {
            // Aguarda a conclusão da operação assíncrona: await fetchBankData();
            await fetchBankData();
            // Controla este caminho condicional: if (isScreenActive) {
            if (isScreenActive) {
                // Continua a instrução iniciada nas linhas anteriores: setLoading(false);
                setLoading(false);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: init();
        init();

        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isScreenActive = false;
            isScreenActive = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [fetchBankData]);
    }, [fetchBankData]);

    // Função para criar uma cobrança Pix dinâmica pelo Arkhé Bank
    // Declara ou atualiza os dados usados por este trecho: const handleGeneratePix = async () => {
    const handleGeneratePix = async () => {
        // Converte o valor digitado substituindo vírgula por ponto
        // Declara ou atualiza os dados usados por este trecho: const val = parseFloat(pixAmount.replace(',', '.'));
        const val = parseFloat(pixAmount.replace(',', '.'));
        // Controla este caminho condicional: if (isNaN(val) || val <= 0) {
        if (isNaN(val) || val <= 0) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Valor Inválido', 'Informe um valor válido maior que zero.');
            Alert.alert('Valor Inválido', 'Informe um valor válido maior que zero.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: setPixGenerating(true);
        setPixGenerating(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Chama o endpoint de cobrança Pix da API Arkhé
            // Declara ou atualiza os dados usados por este trecho: const cobranca = await criarCobrancaPixArkhe(val);
            const cobranca = await criarCobrancaPixArkhe(val);
            // Salva a cobrança retornada com o código Copia e Cola
            // Continua a instrução iniciada nas linhas anteriores: setPixCharge(cobranca);
            setPixCharge(cobranca);
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Pix Gerado!', 'Código de cobrança Arkhé criado com sucesso.');
            Alert.alert('Pix Gerado!', 'Código de cobrança Arkhé criado com sucesso.');
        // Continua a instrução iniciada nas linhas anteriores: } catch (err) {
        } catch (err) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro ao Gerar Pix', err.message || 'Falha na comunicação com o banco Arkhé.');
            Alert.alert('Erro ao Gerar Pix', err.message || 'Falha na comunicação com o banco Arkhé.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setPixGenerating(false);
            setPixGenerating(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Consulta se o Pix gerado já foi compensado e liquidado no banco
    // Declara ou atualiza os dados usados por este trecho: const handleCheckPixStatus = async () => {
    const handleCheckPixStatus = async () => {
        // Controla este caminho condicional: if (!pixCharge?.id_cobranca) return;
        if (!pixCharge?.id_cobranca) return;
        // Continua a instrução iniciada nas linhas anteriores: setPixChecking(true);
        setPixChecking(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const statusData = await consultarCobrancaPixArkhe(pixCharge.id_cobranca);
            const statusData = await consultarCobrancaPixArkhe(pixCharge.id_cobranca);
            // Status 1 indica que a cobrança foi paga
            // Controla este caminho condicional: if (statusData?.status === 1) {
            if (statusData?.status === 1) {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Pagamento Confirmado!', 'O Pix foi pago com sucesso no Banco Arkhé.');
                Alert.alert('Pagamento Confirmado!', 'O Pix foi pago com sucesso no Banco Arkhé.');
                // Continua a instrução iniciada nas linhas anteriores: setPixCharge(null);
                setPixCharge(null);
                // Continua a instrução iniciada nas linhas anteriores: setPixAmount('');
                setPixAmount('');
                // Continua a instrução iniciada nas linhas anteriores: setIsModalOpen(false);
                setIsModalOpen(false);
                // Continua a instrução iniciada nas linhas anteriores: fetchBankData();
                fetchBankData();
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Status do Pix', 'Cobrança ainda pendente de pagamento.');
                Alert.alert('Status do Pix', 'Cobrança ainda pendente de pagamento.');
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch (err) {
        } catch (err) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Erro na Consulta', err.message || 'Não foi possível consultar o status.');
            Alert.alert('Erro na Consulta', err.message || 'Não foi possível consultar o status.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setPixChecking(false);
            setPixChecking(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Filtra transações a exibir com base no estado 'showAll'
    // Declara ou atualiza os dados usados por este trecho: const displayedTransactions = showAll ? transactions : transactions.slice(0, 5);
    const displayedTransactions = showAll ? transactions : transactions.slice(0, 5);

    // Devolve o resultado desta função: return (
    return (
        // Contêiner principal com tratamento de topo seguro
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            {/* Barra de status */}
            <StatusBar backgroundColor="#F6FAFD" barStyle="dark-content" />

            {/* Cabeçalho superior com botão de perfil, logo e notificações */}
            <View style={styles.header}>
                <TouchableOpacity
                    accessibilityLabel="Voltar ao painel"
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('DashboardFisioterapeuta')}
                    style={styles.profileButton}
                >
                    <ProfileAvatar color="#075FC5" size={40} />
                </TouchableOpacity>

                <AppLogo style={styles.logo} />

                <TouchableOpacity
                    accessibilityLabel="Notificações"
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Notificacoes')}
                    style={styles.notificationButton}
                >
                    <Feather color="#075FC5" name="bell" size={20} />
                </TouchableOpacity>
            </View>

            {/* Conteúdo rolável com suporte a pull-to-refresh */}
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={(
                    <RefreshControl
                        colors={['#0058BC']}
                        onRefresh={onRefresh}
                        refreshing={refreshing}
                        tintColor="#0058BC"
                    />
                )}
                showsVerticalScrollIndicator={false}
            >
                {/* Linha de título com o botão para gerar uma cobrança Pix real. */}
                <View style={styles.titleRow}>
                    <View>
                        <Text style={styles.screenTitle}>
                            Visão Geral{'\n'}Financeira
                        </Text>
                        {/* Indicador de status da conexão bancária Arkhé */}
                        <View style={styles.bankBadge}>
                            <View
                                style={[
                                    styles.bankDot,
                                    isBankOnline ? styles.bankDotOnline : styles.bankDotSyncing,
                                ]}
                            />
                            <Text style={styles.bankBadgeText}>
                                {loading
                                    // Continua a instrução iniciada nas linhas anteriores: ? 'Sincronizando com Arkhé Bank...'
                                    ? 'Sincronizando com Arkhé Bank...'
                                    // Continua a instrução iniciada nas linhas anteriores: : conta
                                    : conta
                                        // Continua a instrução iniciada nas linhas anteriores: ? `Arkhé Bank (248) • Ag. ${conta.agencia} • C/C ${conta.numero_conta}`
                                        ? `Arkhé Bank (248) • Ag. ${conta.agencia} • C/C ${conta.numero_conta}`
                                        // Continua a instrução iniciada nas linhas anteriores: : isBankOnline
                                        : isBankOnline
                                            // Continua a instrução iniciada nas linhas anteriores: ? 'Arkhé Bank Conectado'
                                            ? 'Arkhé Bank Conectado'
                                            : 'Arkhé Bank'}
                            </Text>
                        </View>
                    </View>

                    {/* Abre somente a cobrança Pix integrada ao Arkhé. */}
                    <TouchableOpacity
                        accessibilityLabel="Cobrar com Pix"
                        activeOpacity={0.85}
                        onPress={() => setIsModalOpen(true)}
                        style={styles.newTransactionButton}
                    >
                        <Feather color="#FFFFFF" name="plus" size={17} />
                        <Text style={styles.newTransactionText}>
                            Cobrar com{'\n'}Pix
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Cartão de Destaque com o Saldo Atual em Conta */}
                <View style={styles.heroCard}>
                    {/* Marca d'água estilizada de carteira digital */}
                    <View pointerEvents="none" style={styles.watermarkContainer}>
                        <View style={styles.watermarkCard}>
                            <View style={styles.watermarkFlap}>
                                <View style={styles.watermarkDot} />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.heroLabel}>Saldo Atual (Arkhé)</Text>
                    <Text style={styles.heroBalance}>R$ {formatCurrency(balance)}</Text>

                    {/* Emblema de crescimento positivo */}
                    <View style={styles.trendingBadge}>
                        <Feather color="#009766" name="trending-up" size={14} />
                        <Text style={styles.trendingText}>+15% este mês</Text>
                    </View>
                </View>

                {/* Linha com os dois cartões de métricas do mês (Receita e Despesas) */}
                <View style={styles.metricsRow}>
                    {/* Cartão de Receita Mensal */}
                    <View style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <Text style={styles.metricLabel}>Receita Mensal</Text>
                            <Feather color="#009766" name="arrow-up" size={18} />
                        </View>
                        <Text style={styles.metricValue}>
                            R$ {formatCurrency(monthlyIncome)}
                        </Text>
                    </View>

                    {/* Cartão de Despesas Mensais */}
                    <View style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <Text style={styles.metricLabel}>Despesas Mensais</Text>
                            <Feather color="#BA1A1A" name="arrow-down" size={18} />
                        </View>
                        <Text style={styles.metricValue}>
                            R$ {formatCurrency(monthlyExpenses)}
                        </Text>
                    </View>
                </View>

                {/* Cabeçalho da seção de Transações Recentes */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Transações Recentes</Text>
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => setShowAll((prev) => !prev)}
                    >
                        <Text style={styles.seeAllText}>
                            {showAll ? 'Ver menos' : 'Ver tudo'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Cartão contêiner com a lista de transações do extrato */}
                <View style={styles.transactionsCard}>
                    {displayedTransactions.map((item, index) => (
                        <View key={item.id}>
                            {/* Linha individual da movimentação */}
                            <View style={styles.transactionRow}>
                                {/* Ícone indicando entrada ou saída */}
                                <View
                                    style={[
                                        styles.transactionIconContainer,
                                        item.type === 'income'
                                            ? styles.incomeIconBg
                                            : styles.expenseIconBg,
                                    ]}
                                >
                                    {item.type === 'income' ? (
                                        // Insere este elemento na interface: <Feather color="#075FC5" name="user" size={18} />
                                        <Feather color="#075FC5" name="user" size={18} />
                                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                                    ) : (
                                        // Insere este elemento na interface: <MaterialCommunityIcons
                                        <MaterialCommunityIcons
                                            color="#BA1A1A"
                                            name="bandage"
                                            size={20}
                                        />
                                    )}
                                </View>

                                {/* Informações de título e data da transação */}
                                <View style={styles.transactionInfo}>
                                    <Text numberOfLines={1} style={styles.transactionTitle}>
                                        {item.title}
                                    </Text>
                                    <Text numberOfLines={1} style={styles.transactionSubtitle}>
                                        {item.date} • {item.category}
                                    </Text>
                                </View>

                                {/* Valor da transação com sinal e cor condicional */}
                                <Text
                                    style={[
                                        styles.transactionAmount,
                                        item.type === 'income'
                                            ? styles.incomeAmount
                                            : styles.expenseAmount,
                                    ]}
                                >
                                    {item.type === 'income' ? '+' : '-'}R$ {formatCurrency(item.amount)}
                                </Text>
                            </View>

                            {/* Linha divisória entre as transações */}
                            {index < displayedTransactions.length - 1 && (
                                // Insere este elemento na interface: <View style={styles.transactionDivider} />
                                <View style={styles.transactionDivider} />
                            )}
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Modal exclusivo para gerar uma cobrança Pix no Arkhé. */}
            <Modal
                animationType="fade"
                onRequestClose={() => setIsModalOpen(false)}
                transparent
                visible={isModalOpen}
            >
                <KeyboardAvoidingView
                    behavior={Platform.select({ android: 'height', ios: 'padding' })}
                    style={styles.modalOverlay}
                >
                    <View style={styles.modalContent}>
                        {/* Cabeçalho do modal */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Cobrar com Pix</Text>
                            <TouchableOpacity
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                onPress={() => setIsModalOpen(false)}
                            >
                                <Feather color="#535F70" name="x" size={22} />
                            </TouchableOpacity>
                        </View>

                        {/* Esta é a única ação financeira criada por esta tela. */}
                        <View>
                                <Text style={styles.inputLabel}>Valor da Cobrança Pix (R$)</Text>
                                <TextInput
                                    keyboardType="decimal-pad"
                                    onChangeText={setPixAmount}
                                    placeholder="Ex: 150,00"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={pixAmount}
                                />

                                {/* Se o Pix já foi gerado, exibe o código para cópia e botão de verificação */}
                                {pixCharge ? (
                                    <View style={styles.pixCodeContainer}>
                                        <Text style={styles.pixCodeHeader}>
                                            Código Pix Gerado (Copia e Cola):
                                        </Text>
                                        <Text
                                            selectable
                                            style={styles.pixCodeText}
                                        >
                                            {pixCharge.codigo_pagamento}
                                        </Text>

                                        {/* Botão para consultar se o pagamento já foi recebido */}
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            disabled={pixChecking}
                                            onPress={handleCheckPixStatus}
                                            style={styles.checkPixButton}
                                        >
                                            {pixChecking ? (
                                                // Insere este elemento na interface: <ActivityIndicator color="#0058BC" size="small" />
                                                <ActivityIndicator color="#0058BC" size="small" />
                                            // Continua a instrução iniciada nas linhas anteriores: ) : (
                                            ) : (
                                                <>
                                                    <Feather color="#0058BC" name="refresh-cw" size={15} />
                                                    <Text style={styles.checkPixButtonText}>
                                                        Verificar Pagamento
                                                    </Text>
                                                </>
                                            )}
                                        </TouchableOpacity>
                                    </View>
                                // Continua a instrução iniciada nas linhas anteriores: ) : (
                                ) : (
                                    /* Botão inicial para gerar a cobrança no banco */
                                    // Insere este elemento na interface: <TouchableOpacity
                                    <TouchableOpacity
                                        activeOpacity={0.85}
                                        disabled={pixGenerating}
                                        onPress={handleGeneratePix}
                                        style={styles.saveTransactionButton}
                                    >
                                        {pixGenerating ? (
                                            // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" size="small" />
                                            <ActivityIndicator color="#FFFFFF" size="small" />
                                        // Continua a instrução iniciada nas linhas anteriores: ) : (
                                        ) : (
                                            <Text style={styles.saveTransactionButtonText}>
                                                Gerar Cobrança no Arkhé
                                            </Text>
                                        )}
                                    </TouchableOpacity>
                                )}
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* Menu Inferior do Fisioterapeuta com a aba Financeiro selecionada */}
            <MenuFisioterapeuta activeTab="Financeiro" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Folha de estilos da tela Financeiro
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Área segura da tela com fundo azul claro
    // Continua a instrução iniciada nas linhas anteriores: safeArea: {
    safeArea: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFD',
        backgroundColor: '#F6FAFD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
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
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão circular de perfil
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
    // Logomarca central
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
    // Botão do sino de notificações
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
    // Espaçamento interno do conteúdo rolável
    // Continua a instrução iniciada nas linhas anteriores: scrollContent: {
    scrollContent: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 28,
        paddingBottom: 28,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 8,
        paddingTop: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha do título com botão de ação
    // Continua a instrução iniciada nas linhas anteriores: titleRow: {
    titleRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título da tela
    // Continua a instrução iniciada nas linhas anteriores: screenTitle: {
    screenTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 27,
        fontSize: 27,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.5,
        letterSpacing: -0.5,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 33,
        lineHeight: 33,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Emblema com status do banco
    // Continua a instrução iniciada nas linhas anteriores: bankBadge: {
    bankBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ponto de status do banco
    // Continua a instrução iniciada nas linhas anteriores: bankDot: {
    bankDot: {
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 4,
        borderRadius: 4,
        // Continua a instrução iniciada nas linhas anteriores: height: 8,
        height: 8,
        // Continua a instrução iniciada nas linhas anteriores: width: 8,
        width: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ponto verde quando online
    // Continua a instrução iniciada nas linhas anteriores: bankDotOnline: {
    bankDotOnline: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#009766',
        backgroundColor: '#009766',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ponto azul quando sincronizando
    // Continua a instrução iniciada nas linhas anteriores: bankDotSyncing: {
    bankDotSyncing: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do emblema do banco
    // Continua a instrução iniciada nas linhas anteriores: bankBadgeText: {
    bankBadgeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão para abrir a cobrança Pix.
    // Continua a instrução iniciada nas linhas anteriores: newTransactionButton: {
    newTransactionButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 13,
        paddingHorizontal: 13,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 9,
        paddingVertical: 9,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de cobrança Pix.
    // Continua a instrução iniciada nas linhas anteriores: newTransactionText: {
    newTransactionText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 15,
        lineHeight: 15,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão principal com o saldo bancário
    // Continua a instrução iniciada nas linhas anteriores: heroCard: {
    heroCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 1,
        elevation: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 18,
        marginTop: 18,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
        // Continua a instrução iniciada nas linhas anteriores: position: 'relative',
        position: 'relative',
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#000000',
        shadowColor: '#000000',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 2 },
        shadowOffset: { width: 0, height: 2 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.04,
        shadowOpacity: 0.04,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner da marca d'água de carteira
    // Continua a instrução iniciada nas linhas anteriores: watermarkContainer: {
    watermarkContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 94,
        height: 94,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: right: 16,
        right: 16,
        // Continua a instrução iniciada nas linhas anteriores: top: 16,
        top: 16,
        // Continua a instrução iniciada nas linhas anteriores: width: 94,
        width: 94,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Corpo da carteira da marca d'água
    // Continua a instrução iniciada nas linhas anteriores: watermarkCard: {
    watermarkCard: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-end',
        alignItems: 'flex-end',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E5EFF9',
        backgroundColor: '#E5EFF9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: height: 84,
        height: 84,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingRight: 6,
        paddingRight: 6,
        // Continua a instrução iniciada nas linhas anteriores: width: 84,
        width: 84,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Aba da carteira
    // Continua a instrução iniciada nas linhas anteriores: watermarkFlap: {
    watermarkFlap: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomLeftRadius: 13,
        borderBottomLeftRadius: 13,
        // Continua a instrução iniciada nas linhas anteriores: borderTopLeftRadius: 13,
        borderTopLeftRadius: 13,
        // Continua a instrução iniciada nas linhas anteriores: height: 42,
        height: 42,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 52,
        width: 52,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ponto decorativo da aba
    // Continua a instrução iniciada nas linhas anteriores: watermarkDot: {
    watermarkDot: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E5EFF9',
        backgroundColor: '#E5EFF9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 7,
        borderRadius: 7,
        // Continua a instrução iniciada nas linhas anteriores: height: 14,
        height: 14,
        // Continua a instrução iniciada nas linhas anteriores: width: 14,
        width: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo do saldo atual
    // Continua a instrução iniciada nas linhas anteriores: heroLabel: {
    heroLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#44474C',
        color: '#44474C',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '500',
        fontWeight: '500',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor em destaque do saldo
    // Continua a instrução iniciada nas linhas anteriores: heroBalance: {
    heroBalance: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 34,
        fontSize: 34,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.5,
        letterSpacing: -0.5,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Emblema de tendência positiva
    // Continua a instrução iniciada nas linhas anteriores: trendingBadge: {
    trendingBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-start',
        alignSelf: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#D7F8E8',
        backgroundColor: '#D7F8E8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 5,
        gap: 5,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 5,
        paddingVertical: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do percentual de crescimento
    // Continua a instrução iniciada nas linhas anteriores: trendingText: {
    trendingText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#009766',
        color: '#009766',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha contendo os dois cartões de métricas
    // Continua a instrução iniciada nas linhas anteriores: metricsRow: {
    metricsRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 12,
        gap: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 22,
        marginBottom: 22,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão individual de métrica financeira
    // Continua a instrução iniciada nas linhas anteriores: metricCard: {
    metricCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 1,
        elevation: 1,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: padding: 16,
        padding: 16,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#000000',
        shadowColor: '#000000',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 2 },
        shadowOffset: { width: 0, height: 2 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.03,
        shadowOpacity: 0.03,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 6,
        shadowRadius: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho interno do cartão de métrica
    // Continua a instrução iniciada nas linhas anteriores: metricHeader: {
    metricHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo da métrica
    // Continua a instrução iniciada nas linhas anteriores: metricLabel: {
    metricLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#44474C',
        color: '#44474C',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor monetário da métrica
    // Continua a instrução iniciada nas linhas anteriores: metricValue: {
    metricValue: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 22,
        fontSize: 22,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.3,
        letterSpacing: -0.3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho da seção de transações
    // Continua a instrução iniciada nas linhas anteriores: sectionHeader: {
    sectionHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título da seção
    // Continua a instrução iniciada nas linhas anteriores: sectionTitle: {
    sectionTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 21,
        fontSize: 21,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.3,
        letterSpacing: -0.3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão "Ver tudo"
    // Continua a instrução iniciada nas linhas anteriores: seeAllText: {
    seeAllText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão contêiner com a lista de transações
    // Continua a instrução iniciada nas linhas anteriores: transactionsCard: {
    transactionsCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 1,
        elevation: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 6,
        paddingVertical: 6,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#000000',
        shadowColor: '#000000',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 2 },
        shadowOffset: { width: 0, height: 2 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.03,
        shadowOpacity: 0.03,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 6,
        shadowRadius: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de cada transação
    // Continua a instrução iniciada nas linhas anteriores: transactionRow: {
    transactionRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo com o ícone da movimentação
    // Continua a instrução iniciada nas linhas anteriores: transactionIconContainer: {
    transactionIconContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 21,
        borderRadius: 21,
        // Continua a instrução iniciada nas linhas anteriores: height: 42,
        height: 42,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 42,
        width: 42,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Fundo azul claro para receitas
    // Continua a instrução iniciada nas linhas anteriores: incomeIconBg: {
    incomeIconBg: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DCE9FF',
        backgroundColor: '#DCE9FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Fundo vermelho claro para despesas
    // Continua a instrução iniciada nas linhas anteriores: expenseIconBg: {
    expenseIconBg: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFDAD6',
        backgroundColor: '#FFDAD6',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Informações da transação
    // Continua a instrução iniciada nas linhas anteriores: transactionInfo: {
    transactionInfo: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 13,
        marginLeft: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título da transação
    // Continua a instrução iniciada nas linhas anteriores: transactionTitle: {
    transactionTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo com data e categoria
    // Continua a instrução iniciada nas linhas anteriores: transactionSubtitle: {
    transactionSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#74777F',
        color: '#74777F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Valor da movimentação
    // Continua a instrução iniciada nas linhas anteriores: transactionAmount: {
    transactionAmount: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cor verde para valor de entrada
    // Continua a instrução iniciada nas linhas anteriores: incomeAmount: {
    incomeAmount: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#009766',
        color: '#009766',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cor vermelha para valor de saída
    // Continua a instrução iniciada nas linhas anteriores: expenseAmount: {
    expenseAmount: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#BA1A1A',
        color: '#BA1A1A',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Divisor entre as transações
    // Continua a instrução iniciada nas linhas anteriores: transactionDivider: {
    transactionDivider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F4F9',
        backgroundColor: '#F1F4F9',
        // Continua a instrução iniciada nas linhas anteriores: height: 1,
        height: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Camada escurecida sobreposta pelo modal
    // Continua a instrução iniciada nas linhas anteriores: modalOverlay: {
    modalOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(0, 0, 0, 0.45)',
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Conteúdo branco do modal
    // Continua a instrução iniciada nas linhas anteriores: modalContent: {
    modalContent: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 420,
        maxWidth: 420,
        // Continua a instrução iniciada nas linhas anteriores: padding: 22,
        padding: 22,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho do modal
    // Continua a instrução iniciada nas linhas anteriores: modalHeader: {
    modalHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do modal
    // Continua a instrução iniciada nas linhas anteriores: modalTitle: {
    modalTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Caixa com o código Pix gerado
    // Continua a instrução iniciada nas linhas anteriores: pixCodeContainer: {
    pixCodeContainer: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: padding: 14,
        padding: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho do código Pix
    // Continua a instrução iniciada nas linhas anteriores: pixCodeHeader: {
    pixCodeHeader: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#334155',
        color: '#334155',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto com o código Copia e Cola
    // Continua a instrução iniciada nas linhas anteriores: pixCodeText: {
    pixCodeText: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EDF2F7',
        backgroundColor: '#EDF2F7',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 6,
        borderRadius: 6,
        // Continua a instrução iniciada nas linhas anteriores: color: '#0F172A',
        color: '#0F172A',
        // Continua a instrução iniciada nas linhas anteriores: fontFamily: 'monospace',
        fontFamily: 'monospace',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: padding: 10,
        padding: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão para checar se o Pix foi pago
    // Continua a instrução iniciada nas linhas anteriores: checkPixButton: {
    checkPixButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#0058BC',
        borderColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de checar Pix
    // Continua a instrução iniciada nas linhas anteriores: checkPixButtonText: {
    checkPixButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo dos campos de entrada do modal
    // Continua a instrução iniciada nas linhas anteriores: inputLabel: {
    inputLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#44474C',
        color: '#44474C',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Campo de entrada de texto do modal
    // Continua a instrução iniciada nas linhas anteriores: modalInput: {
    modalInput: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFD',
        backgroundColor: '#F6FAFD',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#DFE3E6',
        borderColor: '#DFE3E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: color: '#171C1F',
        color: '#171C1F',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de salvar no rodapé do modal
    // Continua a instrução iniciada nas linhas anteriores: saveTransactionButton: {
    saveTransactionButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 6,
        marginTop: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de salvar
    // Continua a instrução iniciada nas linhas anteriores: saveTransactionButtonText: {
    saveTransactionButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
