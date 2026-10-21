import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones vetoriais das bibliotecas Feather e MaterialCommunityIcons do Expo
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Importação de hooks essenciais do React
import React, { useCallback, useEffect, useState } from 'react';
// Importação dos componentes fundamentais do React Native
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    RefreshControl,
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
// Menu de navegação inferior voltado para o perfil de Fisioterapeuta
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Funções de integração com a API do Banco Arkhé (saldo, conta, extrato e Pix)
import {
    consultarCobrancaPixArkhe,
    criarCobrancaPixArkhe,
    getArkheConta,
    getArkheMovimentacoes,
    getArkheResumoFinanceiro,
    getArkheSaldo,
} from '../services/arkheApi';

// Lista de transações padrão utilizadas como fallback em caso de rede indisponível
const DEFAULT_TRANSACTIONS = [
    {
        id: 'tx-1',
        title: 'Sessão de Rafael',
        date: 'Oct 24',
        category: 'Clínico',
        type: 'income',
        amount: 150.0,
    },
    {
        id: 'tx-2',
        title: 'Suprimentos médicos',
        date: 'Oct 22',
        category: 'Equipamento',
        type: 'expense',
        amount: 320.0,
    },
    {
        id: 'tx-3',
        title: 'Sessão de Gustavo',
        date: 'Oct 20',
        category: 'Pacote',
        type: 'income',
        amount: 450.0,
    },
];

// Formata valores numéricos para o padrão monetário brasileiro (com 2 casas decimais)
function formatCurrency(val) {
    const num = Number(val || 0);
    return num.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

// Converte strings de data da API em formato amigável para o extrato (ex: 24 de out.)
function formatTransactionDate(dateStr) {
    // Retorna 'Hoje' caso não haja data informada
    if (!dateStr) return 'Hoje';
    // Normaliza separadores de espaço para T
    const cleanStr = String(dateStr).replace(' ', 'T');
    const date = new Date(cleanStr);
    // Se a data for inválida, extrai apenas o primeiro segmento
    if (isNaN(date.getTime())) return String(dateStr).split(' ')[0] || 'Recente';
    // Formata dia com 2 dígitos e mês abreviado em português
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
    });
}

// Componente principal da tela de Gestão Financeira integrada ao Banco Arkhé
export default function Financeiro({ navigation }) {
    // Dados cadastrais da conta corrente no Arkhé Bank (agência, número da conta)
    const [conta, setConta] = useState(null);
    // Saldo atual em conta
    const [balance, setBalance] = useState(22166.99);
    // Total de receitas no mês vigente
    const [monthlyIncome, setMonthlyIncome] = useState(27177.0);
    // Total de despesas no mês vigente
    const [monthlyExpenses, setMonthlyExpenses] = useState(5010.01);
    // Lista de transações/extrato bancário
    const [transactions, setTransactions] = useState(DEFAULT_TRANSACTIONS);
    // Indicador de status de conexão ativa com o Banco Arkhé
    const [isBankOnline, setIsBankOnline] = useState(false);
    // Indicador de carregamento inicial
    const [loading, setLoading] = useState(true);
    // Indicador de atualização por pull-to-refresh
    const [refreshing, setRefreshing] = useState(false);
    // Alternador para exibir todas as transações ou apenas as 5 mais recentes
    const [showAll, setShowAll] = useState(false);

    // Controle de visibilidade do modal de ações financeiras
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Aba ativa no modal: 'pix' para cobrança instantânea ou 'manual' para registro avulso
    const [modalTab, setModalTab] = useState('pix');

    // Estados do formulário de lançamento manual
    const [txType, setTxType] = useState('income');
    const [txTitle, setTxTitle] = useState('');
    const [txAmount, setTxAmount] = useState('');
    const [txCategory, setTxCategory] = useState('');

    // Estados do formulário de cobrança Pix Arkhé
    const [pixAmount, setPixAmount] = useState('');
    const [pixGenerating, setPixGenerating] = useState(false);
    const [pixChecking, setPixChecking] = useState(false);
    const [pixCharge, setPixCharge] = useState(null);

    // Função para buscar dados em tempo real da API do Banco Arkhé
    const fetchBankData = useCallback(async () => {
        try {
            // Executa em paralelo as requisições de saldo, conta, resumo e extrato
            const [saldoRes, contaRes, resumoRes, movRes] = await Promise.allSettled([
                getArkheSaldo(),
                getArkheConta(),
                getArkheResumoFinanceiro(),
                getArkheMovimentacoes(),
            ]);

            // Atualiza o saldo bancário
            if (saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number') {
                setBalance(saldoRes.value.saldo);
                setIsBankOnline(true);
            }

            // Atualiza as informações da conta
            if (contaRes.status === 'fulfilled' && contaRes.value?.numero_conta) {
                setConta(contaRes.value);
            }

            // Atualiza o resumo de receitas e despesas do mês
            if (resumoRes.status === 'fulfilled') {
                const totalReceitas = Number(resumoRes.value?.total_receitas || 0);
                const totalDespesas = Number(resumoRes.value?.total_despesas || 0);
                if (totalReceitas > 0) setMonthlyIncome(totalReceitas);
                if (totalDespesas > 0) setMonthlyExpenses(totalDespesas);
            }

            // Atualiza as movimentações reais do extrato bancário
            if (movRes.status === 'fulfilled') {
                const apiMovs = movRes.value?.movimentacoes || [];
                if (apiMovs.length > 0) {
                    const normalized = apiMovs.map((m) => {
                        const isEntrada = m.tipo === 'entrada';
                        const contraparte =
                            m.nome_contraparte ||
                            (isEntrada ? m.nome_pagador : m.nome_recebedor) ||
                            'Arkhé';
                        const title = isEntrada
                            ? `Pix de ${contraparte}`
                            : `Pix para ${contraparte}`;
                        const category =
                            m.origem === 'pix_qrcode'
                                ? 'Pix QR Code'
                                : 'Pix Transferência';

                        return {
                            id: String(m.id_movimentacao || Math.random()),
                            title,
                            date: formatTransactionDate(m.data_movimentacao),
                            category,
                            type: isEntrada ? 'income' : 'expense',
                            amount: Number(m.valor || 0),
                        };
                    });
                    setTransactions(normalized);
                }
            }
        } catch {
            // Em caso de erro temporário, mantém os dados em memória e sinaliza offline
            setIsBankOnline(false);
        }
    }, []);

    // Ação acionada pelo gesto de puxar a tela para atualizar
    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await fetchBankData();
        setRefreshing(false);
    }, [fetchBankData]);

    // Efeito para carregar os dados financeiros na montagem do componente
    useEffect(() => {
        let isScreenActive = true;

        async function init() {
            await fetchBankData();
            if (isScreenActive) {
                setLoading(false);
            }
        }

        init();

        return () => {
            isScreenActive = false;
        };
    }, [fetchBankData]);

    // Função para criar uma cobrança Pix dinâmica pelo Arkhé Bank
    const handleGeneratePix = async () => {
        // Converte o valor digitado substituindo vírgula por ponto
        const val = parseFloat(pixAmount.replace(',', '.'));
        if (isNaN(val) || val <= 0) {
            Alert.alert('Valor Inválido', 'Informe um valor válido maior que zero.');
            return;
        }

        setPixGenerating(true);
        try {
            // Chama o endpoint de cobrança Pix da API Arkhé
            const cobranca = await criarCobrancaPixArkhe(val);
            // Salva a cobrança retornada com o código Copia e Cola
            setPixCharge(cobranca);
            Alert.alert('Pix Gerado!', 'Código de cobrança Arkhé criado com sucesso.');
        } catch (err) {
            Alert.alert('Erro ao Gerar Pix', err.message || 'Falha na comunicação com o banco Arkhé.');
        } finally {
            setPixGenerating(false);
        }
    };

    // Consulta se o Pix gerado já foi compensado e liquidado no banco
    const handleCheckPixStatus = async () => {
        if (!pixCharge?.id_cobranca) return;
        setPixChecking(true);
        try {
            const statusData = await consultarCobrancaPixArkhe(pixCharge.id_cobranca);
            // Status 1 indica que a cobrança foi paga
            if (statusData?.status === 1) {
                Alert.alert('Pagamento Confirmado!', 'O Pix foi pago com sucesso no Banco Arkhé.');
                setPixCharge(null);
                setPixAmount('');
                setIsModalOpen(false);
                fetchBankData();
            } else {
                Alert.alert('Status do Pix', 'Cobrança ainda pendente de pagamento.');
            }
        } catch (err) {
            Alert.alert('Erro na Consulta', err.message || 'Não foi possível consultar o status.');
        } finally {
            setPixChecking(false);
        }
    };

    // Salva uma movimentação financeira criada manualmente pelo fisioterapeuta
    const handleCreateManualTransaction = () => {
        const cleanTitle = txTitle.trim();
        const parsedAmount = parseFloat(txAmount.replace(',', '.'));

        // Validação da descrição
        if (!cleanTitle) {
            Alert.alert('Atenção', 'Informe a descrição da transação.');
            return;
        }

        // Validação do valor numérico
        if (isNaN(parsedAmount) || parsedAmount <= 0) {
            Alert.alert('Atenção', 'Informe um valor válido maior que zero.');
            return;
        }

        // Criação do objeto da nova transação
        const newTx = {
            id: `tx-${Date.now()}`,
            title: cleanTitle,
            date: 'Hoje',
            category: txCategory.trim() || (txType === 'income' ? 'Clínico' : 'Geral'),
            type: txType,
            amount: parsedAmount,
        };

        // Atualização instantânea dos saldos locais
        if (txType === 'income') {
            setBalance((prev) => prev + parsedAmount);
            setMonthlyIncome((prev) => prev + parsedAmount);
        } else {
            setBalance((prev) => prev - parsedAmount);
            setMonthlyExpenses((prev) => prev + parsedAmount);
        }

        // Insere a nova transação no topo do extrato
        setTransactions((prev) => [newTx, ...prev]);
        setTxTitle('');
        setTxAmount('');
        setTxCategory('');
        setIsModalOpen(false);
    };

    // Filtra transações a exibir com base no estado 'showAll'
    const displayedTransactions = showAll ? transactions : transactions.slice(0, 5);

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
                    <Feather color="#075FC5" name="user" size={20} />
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
                {/* Linha de título com identificador do banco e botão de nova transação */}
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
                                    ? 'Sincronizando com Arkhé Bank...'
                                    : conta
                                        ? `Arkhé Bank (248) • Ag. ${conta.agencia} • C/C ${conta.numero_conta}`
                                        : isBankOnline
                                            ? 'Arkhé Bank Conectado'
                                            : 'Arkhé Bank'}
                            </Text>
                        </View>
                    </View>

                    {/* Botão de ação para abrir o modal de nova transação / Pix */}
                    <TouchableOpacity
                        accessibilityLabel="Nova Transação ou Cobrança Pix"
                        activeOpacity={0.85}
                        onPress={() => setIsModalOpen(true)}
                        style={styles.newTransactionButton}
                    >
                        <Feather color="#FFFFFF" name="plus" size={17} />
                        <Text style={styles.newTransactionText}>
                            Nova{'\n'}Transação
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
                                        <Feather color="#075FC5" name="user" size={18} />
                                    ) : (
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
                                <View style={styles.transactionDivider} />
                            )}
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Modal para Adicionar Transação ou Gerar Cobrança Pix Arkhé */}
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
                            <Text style={styles.modalTitle}>Ações Financeiras</Text>
                            <TouchableOpacity
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                onPress={() => setIsModalOpen(false)}
                            >
                                <Feather color="#535F70" name="x" size={22} />
                            </TouchableOpacity>
                        </View>

                        {/* Abas do Modal: Pix Arkhé ou Registro Manual */}
                        <View style={styles.modalTabRow}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => setModalTab('pix')}
                                style={[
                                    styles.modalTabButton,
                                    modalTab === 'pix' && styles.modalTabActive,
                                ]}
                            >
                                <MaterialCommunityIcons
                                    color={modalTab === 'pix' ? '#0058BC' : '#64748B'}
                                    name="qrcode"
                                    size={16}
                                />
                                <Text
                                    style={[
                                        styles.modalTabText,
                                        modalTab === 'pix' && styles.modalTabTextActive,
                                    ]}
                                >
                                    Cobrar com Pix
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => setModalTab('manual')}
                                style={[
                                    styles.modalTabButton,
                                    modalTab === 'manual' && styles.modalTabActive,
                                ]}
                            >
                                <Feather
                                    color={modalTab === 'manual' ? '#0058BC' : '#64748B'}
                                    name="edit-3"
                                    size={15}
                                />
                                <Text
                                    style={[
                                        styles.modalTabText,
                                        modalTab === 'manual' && styles.modalTabTextActive,
                                    ]}
                                >
                                    Nova Transação
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Conteúdo da Aba Pix Arkhé */}
                        {modalTab === 'pix' ? (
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
                                                <ActivityIndicator color="#0058BC" size="small" />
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
                                ) : (
                                    /* Botão inicial para gerar a cobrança no banco */
                                    <TouchableOpacity
                                        activeOpacity={0.85}
                                        disabled={pixGenerating}
                                        onPress={handleGeneratePix}
                                        style={styles.saveTransactionButton}
                                    >
                                        {pixGenerating ? (
                                            <ActivityIndicator color="#FFFFFF" size="small" />
                                        ) : (
                                            <Text style={styles.saveTransactionButtonText}>
                                                Gerar Cobrança no Arkhé
                                            </Text>
                                        )}
                                    </TouchableOpacity>
                                )}
                            </View>
                        ) : (
                            /* Conteúdo da Aba Manual para lançamento de despesas ou receitas avulsas */
                            <View>
                                {/* Seletor entre Receita e Despesa */}
                                <View style={styles.typeSelectorRow}>
                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        onPress={() => setTxType('income')}
                                        style={[
                                            styles.typeSelectorButton,
                                            txType === 'income' && styles.typeSelectorIncomeActive,
                                        ]}
                                    >
                                        <Feather
                                            color={txType === 'income' ? '#FFFFFF' : '#009766'}
                                            name="arrow-up"
                                            size={16}
                                        />
                                        <Text
                                            style={[
                                                styles.typeSelectorText,
                                                txType === 'income' && styles.typeSelectorTextActive,
                                            ]}
                                        >
                                            Receita
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        activeOpacity={0.8}
                                        onPress={() => setTxType('expense')}
                                        style={[
                                            styles.typeSelectorButton,
                                            txType === 'expense' && styles.typeSelectorExpenseActive,
                                        ]}
                                    >
                                        <Feather
                                            color={txType === 'expense' ? '#FFFFFF' : '#BA1A1A'}
                                            name="arrow-down"
                                            size={16}
                                        />
                                        <Text
                                            style={[
                                                styles.typeSelectorText,
                                                txType === 'expense' && styles.typeSelectorTextActive,
                                            ]}
                                        >
                                            Despesa
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Campo de descrição */}
                                <Text style={styles.inputLabel}>Descrição</Text>
                                <TextInput
                                    onChangeText={setTxTitle}
                                    placeholder="Ex: Sessão de fisioterapia"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={txTitle}
                                />

                                {/* Campo de valor */}
                                <Text style={styles.inputLabel}>Valor (R$)</Text>
                                <TextInput
                                    keyboardType="decimal-pad"
                                    onChangeText={setTxAmount}
                                    placeholder="0,00"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={txAmount}
                                />

                                {/* Campo de categoria */}
                                <Text style={styles.inputLabel}>Categoria</Text>
                                <TextInput
                                    onChangeText={setTxCategory}
                                    placeholder="Ex: Clínico, Equipamento, Pacote"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={txCategory}
                                />

                                {/* Botão para salvar o lançamento manual */}
                                <TouchableOpacity
                                    activeOpacity={0.85}
                                    onPress={handleCreateManualTransaction}
                                    style={styles.saveTransactionButton}
                                >
                                    <Text style={styles.saveTransactionButtonText}>
                                        Salvar Transação
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* Menu Inferior do Fisioterapeuta com a aba Financeiro selecionada */}
            <MenuFisioterapeuta activeTab="Financeiro" navigation={navigation} />
        </SafeAreaView>
    );
}

// Folha de estilos da tela Financeiro
const styles = StyleSheet.create({
    // Área segura da tela com fundo azul claro
    safeArea: {
        backgroundColor: '#F6FAFD',
        flex: 1,
    },
    // Barra superior de cabeçalho
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    // Botão circular de perfil
    profileButton: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Logomarca central
    logo: {
        height: 43,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    // Botão do sino de notificações
    notificationButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Espaçamento interno do conteúdo rolável
    scrollContent: {
        paddingBottom: 28,
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    // Linha do título com botão de ação
    titleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    // Título da tela
    screenTitle: {
        color: '#171C1F',
        fontSize: 27,
        fontWeight: '800',
        letterSpacing: -0.5,
        lineHeight: 33,
    },
    // Emblema com status do banco
    bankBadge: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 6,
        marginTop: 4,
    },
    // Ponto de status do banco
    bankDot: {
        borderRadius: 4,
        height: 8,
        width: 8,
    },
    // Ponto verde quando online
    bankDotOnline: {
        backgroundColor: '#009766',
    },
    // Ponto azul quando sincronizando
    bankDotSyncing: {
        backgroundColor: '#0058BC',
    },
    // Texto do emblema do banco
    bankBadgeText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    // Botão para criar nova transação
    newTransactionButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 6,
        paddingHorizontal: 13,
        paddingVertical: 9,
    },
    // Texto do botão de nova transação
    newTransactionText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 15,
    },
    // Cartão principal com o saldo bancário
    heroCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        elevation: 1,
        marginBottom: 16,
        marginTop: 18,
        overflow: 'hidden',
        padding: 20,
        position: 'relative',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
    },
    // Contêiner da marca d'água de carteira
    watermarkContainer: {
        alignItems: 'center',
        height: 94,
        justifyContent: 'center',
        position: 'absolute',
        right: 16,
        top: 16,
        width: 94,
    },
    // Corpo da carteira da marca d'água
    watermarkCard: {
        alignItems: 'flex-end',
        backgroundColor: '#E5EFF9',
        borderRadius: 18,
        height: 84,
        justifyContent: 'center',
        paddingRight: 6,
        width: 84,
    },
    // Aba da carteira
    watermarkFlap: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderBottomLeftRadius: 13,
        borderTopLeftRadius: 13,
        height: 42,
        justifyContent: 'center',
        width: 52,
    },
    // Ponto decorativo da aba
    watermarkDot: {
        backgroundColor: '#E5EFF9',
        borderRadius: 7,
        height: 14,
        width: 14,
    },
    // Rótulo do saldo atual
    heroLabel: {
        color: '#44474C',
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 6,
    },
    // Valor em destaque do saldo
    heroBalance: {
        color: '#171C1F',
        fontSize: 34,
        fontWeight: '800',
        letterSpacing: -0.5,
        marginBottom: 12,
    },
    // Emblema de tendência positiva
    trendingBadge: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: '#D7F8E8',
        borderRadius: 12,
        flexDirection: 'row',
        gap: 5,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    // Texto do percentual de crescimento
    trendingText: {
        color: '#009766',
        fontSize: 12,
        fontWeight: '700',
    },
    // Linha contendo os dois cartões de métricas
    metricsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 22,
    },
    // Cartão individual de métrica financeira
    metricCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        elevation: 1,
        flex: 1,
        padding: 16,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 6,
    },
    // Cabeçalho interno do cartão de métrica
    metricHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    // Rótulo da métrica
    metricLabel: {
        color: '#44474C',
        fontSize: 13,
        fontWeight: '600',
    },
    // Valor monetário da métrica
    metricValue: {
        color: '#171C1F',
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.3,
    },
    // Cabeçalho da seção de transações
    sectionHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    // Título da seção
    sectionTitle: {
        color: '#171C1F',
        fontSize: 21,
        fontWeight: '800',
        letterSpacing: -0.3,
    },
    // Texto do botão "Ver tudo"
    seeAllText: {
        color: '#0058BC',
        fontSize: 14,
        fontWeight: '700',
    },
    // Cartão contêiner com a lista de transações
    transactionsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        elevation: 1,
        paddingHorizontal: 16,
        paddingVertical: 6,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 6,
    },
    // Linha de cada transação
    transactionRow: {
        alignItems: 'center',
        flexDirection: 'row',
        paddingVertical: 12,
    },
    // Círculo com o ícone da movimentação
    transactionIconContainer: {
        alignItems: 'center',
        borderRadius: 21,
        height: 42,
        justifyContent: 'center',
        width: 42,
    },
    // Fundo azul claro para receitas
    incomeIconBg: {
        backgroundColor: '#DCE9FF',
    },
    // Fundo vermelho claro para despesas
    expenseIconBg: {
        backgroundColor: '#FFDAD6',
    },
    // Informações da transação
    transactionInfo: {
        flex: 1,
        marginLeft: 13,
    },
    // Título da transação
    transactionTitle: {
        color: '#171C1F',
        fontSize: 15,
        fontWeight: '700',
    },
    // Subtítulo com data e categoria
    transactionSubtitle: {
        color: '#74777F',
        fontSize: 12,
        marginTop: 3,
    },
    // Valor da movimentação
    transactionAmount: {
        fontSize: 15,
        fontWeight: '700',
    },
    // Cor verde para valor de entrada
    incomeAmount: {
        color: '#009766',
    },
    // Cor vermelha para valor de saída
    expenseAmount: {
        color: '#BA1A1A',
    },
    // Divisor entre as transações
    transactionDivider: {
        backgroundColor: '#F1F4F9',
        height: 1,
    },
    // Camada escurecida sobreposta pelo modal
    modalOverlay: {
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    // Conteúdo branco do modal
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        maxWidth: 420,
        padding: 22,
        width: '100%',
    },
    // Cabeçalho do modal
    modalHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    // Título do modal
    modalTitle: {
        color: '#171C1F',
        fontSize: 18,
        fontWeight: '700',
    },
    // Linha das abas do modal
    modalTabRow: {
        backgroundColor: '#F1F5F9',
        borderRadius: 10,
        flexDirection: 'row',
        marginBottom: 16,
        padding: 4,
    },
    // Botão da aba
    modalTabButton: {
        alignItems: 'center',
        borderRadius: 8,
        flex: 1,
        flexDirection: 'row',
        gap: 6,
        justifyContent: 'center',
        paddingVertical: 8,
    },
    // Aba ativa
    modalTabActive: {
        backgroundColor: '#FFFFFF',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    // Texto da aba inativa
    modalTabText: {
        color: '#64748B',
        fontSize: 13,
        fontWeight: '600',
    },
    // Texto da aba ativa
    modalTabTextActive: {
        color: '#0058BC',
        fontWeight: '700',
    },
    // Caixa com o código Pix gerado
    pixCodeContainer: {
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderRadius: 10,
        borderWidth: 1,
        marginTop: 8,
        padding: 14,
    },
    // Cabeçalho do código Pix
    pixCodeHeader: {
        color: '#334155',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 6,
    },
    // Texto com o código Copia e Cola
    pixCodeText: {
        backgroundColor: '#EDF2F7',
        borderRadius: 6,
        color: '#0F172A',
        fontFamily: 'monospace',
        fontSize: 12,
        padding: 10,
    },
    // Botão para checar se o Pix foi pago
    checkPixButton: {
        alignItems: 'center',
        borderColor: '#0058BC',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 6,
        justifyContent: 'center',
        marginTop: 12,
        paddingVertical: 10,
    },
    // Texto do botão de checar Pix
    checkPixButtonText: {
        color: '#0058BC',
        fontSize: 13,
        fontWeight: '700',
    },
    // Linha com os seletores de tipo de transação (Receita / Despesa)
    typeSelectorRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
    // Botão seletor de tipo
    typeSelectorButton: {
        alignItems: 'center',
        borderColor: '#E2E8F0',
        borderRadius: 10,
        borderWidth: 1,
        flex: 1,
        flexDirection: 'row',
        gap: 6,
        justifyContent: 'center',
        paddingVertical: 10,
    },
    // Estilo ativo para receita
    typeSelectorIncomeActive: {
        backgroundColor: '#009766',
        borderColor: '#009766',
    },
    // Estilo ativo para despesa
    typeSelectorExpenseActive: {
        backgroundColor: '#BA1A1A',
        borderColor: '#BA1A1A',
    },
    // Texto do seletor de tipo
    typeSelectorText: {
        color: '#44474C',
        fontSize: 13,
        fontWeight: '600',
    },
    // Texto do seletor ativo
    typeSelectorTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    // Rótulo dos campos de entrada do modal
    inputLabel: {
        color: '#44474C',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 6,
    },
    // Campo de entrada de texto do modal
    modalInput: {
        backgroundColor: '#F6FAFD',
        borderColor: '#DFE3E6',
        borderRadius: 10,
        borderWidth: 1,
        color: '#171C1F',
        fontSize: 14,
        marginBottom: 14,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    // Botão de salvar no rodapé do modal
    saveTransactionButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        marginTop: 6,
        paddingVertical: 12,
    },
    // Texto do botão de salvar
    saveTransactionButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});
