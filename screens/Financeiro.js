import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Modal,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import {
    consultarCobrancaPixArkhe,
    criarCobrancaPixArkhe,
    getArkheConta,
    getArkheMovimentacoes,
    getArkheResumoFinanceiro,
    getArkheSaldo,
} from '../services/arkheApi';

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

function formatCurrency(val) {
    const num = Number(val || 0);
    return num.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

function formatTransactionDate(dateStr) {
    if (!dateStr) return 'Hoje';
    const cleanStr = String(dateStr).replace(' ', 'T');
    const date = new Date(cleanStr);
    if (isNaN(date.getTime())) return String(dateStr).split(' ')[0] || 'Recente';
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
    });
}

export default function Financeiro({ navigation }) {
    // Dados da Conta e Saldo Bancário Arkhé
    const [conta, setConta] = useState(null);
    const [balance, setBalance] = useState(22166.99);
    const [monthlyIncome, setMonthlyIncome] = useState(27177.0);
    const [monthlyExpenses, setMonthlyExpenses] = useState(5010.01);
    const [transactions, setTransactions] = useState(DEFAULT_TRANSACTIONS);
    const [isBankOnline, setIsBankOnline] = useState(false);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [showAll, setShowAll] = useState(false);

    // Modal de Ação (Nova Transação / Cobrança Pix)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTab, setModalTab] = useState('pix'); // 'pix' ou 'manual'

    // Form Manual
    const [txType, setTxType] = useState('income');
    const [txTitle, setTxTitle] = useState('');
    const [txAmount, setTxAmount] = useState('');
    const [txCategory, setTxCategory] = useState('');

    // Form Cobrança Pix Arkhé
    const [pixAmount, setPixAmount] = useState('');
    const [pixGenerating, setPixGenerating] = useState(false);
    const [pixChecking, setPixChecking] = useState(false);
    const [pixCharge, setPixCharge] = useState(null);

    // Carrega dados da API do Banco Arkhé
    const fetchBankData = useCallback(async () => {
        try {
            const [saldoRes, contaRes, resumoRes, movRes] = await Promise.allSettled([
                getArkheSaldo(),
                getArkheConta(),
                getArkheResumoFinanceiro(),
                getArkheMovimentacoes(),
            ]);

            // Saldo da Conta
            if (saldoRes.status === 'fulfilled' && typeof saldoRes.value?.saldo === 'number') {
                setBalance(saldoRes.value.saldo);
                setIsBankOnline(true);
            }

            // Informações da Conta
            if (contaRes.status === 'fulfilled' && contaRes.value?.numero_conta) {
                setConta(contaRes.value);
            }

            // Resumo do Mês
            if (resumoRes.status === 'fulfilled') {
                const totalReceitas = Number(resumoRes.value?.total_receitas || 0);
                const totalDespesas = Number(resumoRes.value?.total_despesas || 0);
                if (totalReceitas > 0) setMonthlyIncome(totalReceitas);
                if (totalDespesas > 0) setMonthlyExpenses(totalDespesas);
            }

            // Movimentações Reais do Extrato Arkhé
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
            // Em caso de erro temporário de rede, mantém o estado com dados seguros
            setIsBankOnline(false);
        }
    }, []);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await fetchBankData();
        setRefreshing(false);
    }, [fetchBankData]);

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

    // Criação de Cobrança Pix via Arkhé
    const handleGeneratePix = async () => {
        const val = parseFloat(pixAmount.replace(',', '.'));
        if (isNaN(val) || val <= 0) {
            Alert.alert('Valor Inválido', 'Informe um valor válido maior que zero.');
            return;
        }

        setPixGenerating(true);
        try {
            const cobranca = await criarCobrancaPixArkhe(val);
            setPixCharge(cobranca);
            Alert.alert('Pix Gerado!', 'Código de cobrança Arkhé criado com sucesso.');
        } catch (err) {
            Alert.alert('Erro ao Gerar Pix', err.message || 'Falha na comunicação com o banco Arkhé.');
        } finally {
            setPixGenerating(false);
        }
    };

    // Consulta do Status do Pix no Banco
    const handleCheckPixStatus = async () => {
        if (!pixCharge?.id_cobranca) return;
        setPixChecking(true);
        try {
            const statusData = await consultarCobrancaPixArkhe(pixCharge.id_cobranca);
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

    // Criação Manual de Transação
    const handleCreateManualTransaction = () => {
        const cleanTitle = txTitle.trim();
        const parsedAmount = parseFloat(txAmount.replace(',', '.'));

        if (!cleanTitle) {
            Alert.alert('Atenção', 'Informe a descrição da transação.');
            return;
        }

        if (isNaN(parsedAmount) || parsedAmount <= 0) {
            Alert.alert('Atenção', 'Informe um valor válido maior que zero.');
            return;
        }

        const newTx = {
            id: `tx-${Date.now()}`,
            title: cleanTitle,
            date: 'Hoje',
            category: txCategory.trim() || (txType === 'income' ? 'Clínico' : 'Geral'),
            type: txType,
            amount: parsedAmount,
        };

        if (txType === 'income') {
            setBalance((prev) => prev + parsedAmount);
            setMonthlyIncome((prev) => prev + parsedAmount);
        } else {
            setBalance((prev) => prev - parsedAmount);
            setMonthlyExpenses((prev) => prev + parsedAmount);
        }

        setTransactions((prev) => [newTx, ...prev]);
        setTxTitle('');
        setTxAmount('');
        setTxCategory('');
        setIsModalOpen(false);
    };

    const displayedTransactions = showAll ? transactions : transactions.slice(0, 5);

    return (
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            <StatusBar backgroundColor="#F6FAFD" barStyle="dark-content" />

            {/* Cabeçalho */}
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

            {/* Conteúdo Rolável */}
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
                {/* Linha do Título com Botão de Ação */}
                <View style={styles.titleRow}>
                    <View>
                        <Text style={styles.screenTitle}>
                            Visão Geral{'\n'}Financeira
                        </Text>
                        {/* Indicador da Conta Integrada Arkhé */}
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

                {/* Hero Card de Saldo Atual */}
                <View style={styles.heroCard}>
                    {/* Marca d'água de Carteira (Mockup Watermark) */}
                    <View pointerEvents="none" style={styles.watermarkContainer}>
                        <View style={styles.watermarkCard}>
                            <View style={styles.watermarkFlap}>
                                <View style={styles.watermarkDot} />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.heroLabel}>Saldo Atual (Arkhé)</Text>
                    <Text style={styles.heroBalance}>R$ {formatCurrency(balance)}</Text>

                    <View style={styles.trendingBadge}>
                        <Feather color="#009766" name="trending-up" size={14} />
                        <Text style={styles.trendingText}>+15% este mês</Text>
                    </View>
                </View>

                {/* Linha de Métricas Mensais */}
                <View style={styles.metricsRow}>
                    {/* Receita Mensal */}
                    <View style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <Text style={styles.metricLabel}>Receita Mensal</Text>
                            <Feather color="#009766" name="arrow-up" size={18} />
                        </View>
                        <Text style={styles.metricValue}>
                            R$ {formatCurrency(monthlyIncome)}
                        </Text>
                    </View>

                    {/* Despesas Mensais */}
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

                {/* Seção de Transações Recentes */}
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

                {/* Lista de Transações */}
                <View style={styles.transactionsCard}>
                    {displayedTransactions.map((item, index) => (
                        <View key={item.id}>
                            <View style={styles.transactionRow}>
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

                                <View style={styles.transactionInfo}>
                                    <Text numberOfLines={1} style={styles.transactionTitle}>
                                        {item.title}
                                    </Text>
                                    <Text numberOfLines={1} style={styles.transactionSubtitle}>
                                        {item.date} • {item.category}
                                    </Text>
                                </View>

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
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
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
                            /* Conteúdo da Aba Manual */
                            <View>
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

                                <Text style={styles.inputLabel}>Descrição</Text>
                                <TextInput
                                    onChangeText={setTxTitle}
                                    placeholder="Ex: Sessão de fisioterapia"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={txTitle}
                                />

                                <Text style={styles.inputLabel}>Valor (R$)</Text>
                                <TextInput
                                    keyboardType="decimal-pad"
                                    onChangeText={setTxAmount}
                                    placeholder="0,00"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={txAmount}
                                />

                                <Text style={styles.inputLabel}>Categoria</Text>
                                <TextInput
                                    onChangeText={setTxCategory}
                                    placeholder="Ex: Clínico, Equipamento, Pacote"
                                    placeholderTextColor="#9EA7B2"
                                    style={styles.modalInput}
                                    value={txCategory}
                                />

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
                </View>
            </Modal>

            {/* Menu Inferior do Fisioterapeuta */}
            <MenuFisioterapeuta activeTab="Financeiro" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: '#F6FAFD',
        flex: 1,
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    profileButton: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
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
    scrollContent: {
        paddingBottom: 28,
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    titleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    screenTitle: {
        color: '#171C1F',
        fontSize: 27,
        fontWeight: '800',
        letterSpacing: -0.5,
        lineHeight: 33,
    },
    bankBadge: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 6,
        marginTop: 4,
    },
    bankDot: {
        borderRadius: 4,
        height: 8,
        width: 8,
    },
    bankDotOnline: {
        backgroundColor: '#009766',
    },
    bankDotSyncing: {
        backgroundColor: '#0058BC',
    },
    bankBadgeText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    newTransactionButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 6,
        paddingHorizontal: 13,
        paddingVertical: 9,
    },
    newTransactionText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 15,
    },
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
    watermarkContainer: {
        alignItems: 'center',
        height: 94,
        justifyContent: 'center',
        position: 'absolute',
        right: 16,
        top: 16,
        width: 94,
    },
    watermarkCard: {
        alignItems: 'flex-end',
        backgroundColor: '#E5EFF9',
        borderRadius: 18,
        height: 84,
        justifyContent: 'center',
        paddingRight: 6,
        width: 84,
    },
    watermarkFlap: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderBottomLeftRadius: 13,
        borderTopLeftRadius: 13,
        height: 42,
        justifyContent: 'center',
        width: 52,
    },
    watermarkDot: {
        backgroundColor: '#E5EFF9',
        borderRadius: 7,
        height: 14,
        width: 14,
    },
    heroLabel: {
        color: '#44474C',
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 6,
    },
    heroBalance: {
        color: '#171C1F',
        fontSize: 34,
        fontWeight: '800',
        letterSpacing: -0.5,
        marginBottom: 12,
    },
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
    trendingText: {
        color: '#009766',
        fontSize: 12,
        fontWeight: '700',
    },
    metricsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 22,
    },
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
    metricHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    metricLabel: {
        color: '#44474C',
        fontSize: 13,
        fontWeight: '600',
    },
    metricValue: {
        color: '#171C1F',
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.3,
    },
    sectionHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    sectionTitle: {
        color: '#171C1F',
        fontSize: 21,
        fontWeight: '800',
        letterSpacing: -0.3,
    },
    seeAllText: {
        color: '#0058BC',
        fontSize: 14,
        fontWeight: '700',
    },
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
    transactionRow: {
        alignItems: 'center',
        flexDirection: 'row',
        paddingVertical: 12,
    },
    transactionIconContainer: {
        alignItems: 'center',
        borderRadius: 21,
        height: 42,
        justifyContent: 'center',
        width: 42,
    },
    incomeIconBg: {
        backgroundColor: '#DCE9FF',
    },
    expenseIconBg: {
        backgroundColor: '#FFDAD6',
    },
    transactionInfo: {
        flex: 1,
        marginLeft: 13,
    },
    transactionTitle: {
        color: '#171C1F',
        fontSize: 15,
        fontWeight: '700',
    },
    transactionSubtitle: {
        color: '#74777F',
        fontSize: 12,
        marginTop: 3,
    },
    transactionAmount: {
        fontSize: 15,
        fontWeight: '700',
    },
    incomeAmount: {
        color: '#009766',
    },
    expenseAmount: {
        color: '#BA1A1A',
    },
    transactionDivider: {
        backgroundColor: '#F1F4F9',
        height: 1,
    },
    modalOverlay: {
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        maxWidth: 420,
        padding: 22,
        width: '100%',
    },
    modalHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    modalTitle: {
        color: '#171C1F',
        fontSize: 18,
        fontWeight: '700',
    },
    modalTabRow: {
        backgroundColor: '#F1F5F9',
        borderRadius: 10,
        flexDirection: 'row',
        marginBottom: 16,
        padding: 4,
    },
    modalTabButton: {
        alignItems: 'center',
        borderRadius: 8,
        flex: 1,
        flexDirection: 'row',
        gap: 6,
        justifyContent: 'center',
        paddingVertical: 8,
    },
    modalTabActive: {
        backgroundColor: '#FFFFFF',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    modalTabText: {
        color: '#64748B',
        fontSize: 13,
        fontWeight: '600',
    },
    modalTabTextActive: {
        color: '#0058BC',
        fontWeight: '700',
    },
    pixCodeContainer: {
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderRadius: 10,
        borderWidth: 1,
        marginTop: 8,
        padding: 14,
    },
    pixCodeHeader: {
        color: '#334155',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 6,
    },
    pixCodeText: {
        backgroundColor: '#EDF2F7',
        borderRadius: 6,
        color: '#0F172A',
        fontFamily: 'monospace',
        fontSize: 12,
        padding: 10,
    },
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
    checkPixButtonText: {
        color: '#0058BC',
        fontSize: 13,
        fontWeight: '700',
    },
    typeSelectorRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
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
    typeSelectorIncomeActive: {
        backgroundColor: '#009766',
        borderColor: '#009766',
    },
    typeSelectorExpenseActive: {
        backgroundColor: '#BA1A1A',
        borderColor: '#BA1A1A',
    },
    typeSelectorText: {
        color: '#44474C',
        fontSize: 13,
        fontWeight: '600',
    },
    typeSelectorTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    inputLabel: {
        color: '#44474C',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 6,
    },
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
    saveTransactionButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        marginTop: 6,
        paddingVertical: 12,
    },
    saveTransactionButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});
