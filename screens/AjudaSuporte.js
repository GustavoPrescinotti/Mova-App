import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Linking,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';

const CATEGORIES = [
    { id: 'todos', label: 'Todos' },
    { id: 'exercicios', label: 'Exercícios' },
    { id: 'financeiro', label: 'Financeiro' },
    { id: 'conta', label: 'Conta & Acesso' },
    { id: 'tecnico', label: 'Suporte Técnico' },
];

const FAQS_DATA = [
    {
        id: 'faq-1',
        category: 'exercicios',
        question: 'Como iniciar e registrar meus exercícios?',
        answer:
            'Acesse a aba "Exercícios" no menu inferior, selecione o exercício prescrito pelo seu fisioterapeuta e toque em "Iniciar". Siga as instruções e o contador de repetições guiado por vídeo.',
    },
    {
        id: 'faq-2',
        category: 'exercicios',
        question: 'O que fazer se sentir dores durante a atividade?',
        answer:
            'Interrompa imediatamente o movimento. Em seguida, entre em contato com o seu fisioterapeuta através dos canais de suporte ou registre a observação no final da sessão.',
    },
    {
        id: 'faq-3',
        category: 'financeiro',
        question: 'Como funciona a cobrança Pix pelo Arkhé Bank?',
        answer:
            'Ao gerar uma cobrança na tela Financeiro, o sistema cria um código Pix Copia e Cola válido no Arkhé Bank. O pagamento é identificado em tempo real e o saldo é atualizado automaticamente.',
    },
    {
        id: 'faq-4',
        category: 'financeiro',
        question: 'Como consultar o comprovante de uma sessão paga?',
        answer:
            'Acesse a tela "Financeiro" e consulte a lista de "Transações Recentes". Toque na movimentação para conferir os dados bancários e o status de liquidação.',
    },
    {
        id: 'faq-5',
        category: 'conta',
        question: 'Como alterar minha senha ou dados de cadastro?',
        answer:
            'Acesse "Meu perfil" pelo cabeçalho superior e toque em "Editar perfil". Lá você pode atualizar sua foto, nome, CREFITO (para fisioterapeutas), e-mail ou clicar em "Alterar senha".',
    },
    {
        id: 'faq-6',
        category: 'conta',
        question: 'Esqueci minha senha de login. Como recuperar?',
        answer:
            'Na tela inicial de login do aplicativo, toque em "Esqueci minha senha", digite o e-mail cadastrado e você receberá um código de 6 dígitos para redefinir sua credencial.',
    },
    {
        id: 'faq-7',
        category: 'tecnico',
        question: 'Problemas com a câmera ou com a visão computacional',
        answer:
            'Verifique se as permissões de câmera estão autorizadas para o app Mova nas Configurações do seu telefone. Garanta também que o ambiente esteja bem iluminado e seu corpo visível por inteiro.',
    },
    {
        id: 'faq-8',
        category: 'tecnico',
        question: 'O aplicativo travou ou não carrega os dados',
        answer:
            'Puxe a tela para baixo para forçar a atualização (Pull-to-refresh). Se o problema persistir, confira sua conexão com a internet ou entre em contato direto pelo nosso WhatsApp de suporte.',
    },
];

export default function AjudaSuporte({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('todos');
    const [expandedFaqId, setExpandedFaqId] = useState(null);
    const [helpfulFeedback, setHelpfulFeedback] = useState({});

    // Estado do Modal de Envio de Mensagem
    const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
    const [messageSubject, setMessageSubject] = useState('Dúvida Geral');
    const [messageBody, setMessageBody] = useState('');
    const [isSending, setIsSending] = useState(false);

    // Filtra as dúvidas por busca de texto e por categoria selecionada
    const filteredFaqs = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return FAQS_DATA.filter((item) => {
            const matchesCategory =
                selectedCategory === 'todos' || item.category === selectedCategory;

            const matchesQuery =
                !query ||
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query);

            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategory]);

    const toggleFaq = (id) => {
        setExpandedFaqId((current) => (current === id ? null : id));
    };

    const handleFeedback = (id, isHelpful) => {
        setHelpfulFeedback((prev) => ({
            ...prev,
            [id]: isHelpful,
        }));
    };

    // Abertura de WhatsApp Oficial
    const openWhatsApp = async () => {
        const phone = '5511999999999';
        const text = encodeURIComponent('Olá equipe de suporte Mova! Preciso de ajuda com o aplicativo.');
        const url = `https://wa.me/${phone}?text=${text}`;

        try {
            const canOpen = await Linking.canOpenURL(url);
            if (canOpen) {
                await Linking.openURL(url);
            } else {
                Alert.alert(
                    'WhatsApp indisponível',
                    'Não foi possível abrir o WhatsApp automaticamente neste dispositivo.',
                );
            }
        } catch {
            Alert.alert(
                'WhatsApp indisponível',
                'Não foi possível abrir o WhatsApp neste dispositivo.',
            );
        }
    };

    // Abertura de E-mail de Suporte
    const openEmail = async () => {
        const emailUrl = 'mailto:suporte@mova.com?subject=Suporte%20Mova%20App';

        try {
            const canOpen = await Linking.canOpenURL(emailUrl);
            if (canOpen) {
                await Linking.openURL(emailUrl);
            } else {
                Alert.alert(
                    'E-mail indisponível',
                    'Não foi possível abrir um aplicativo de e-mail neste dispositivo.',
                );
            }
        } catch {
            Alert.alert(
                'E-mail indisponível',
                'Não foi possível abrir um aplicativo de e-mail neste dispositivo.',
            );
        }
    };

    // Abertura de Ligação Telefônica
    const openPhone = async () => {
        const phoneUrl = 'tel:08007771234';
        try {
            await Linking.openURL(phoneUrl);
        } catch {
            Alert.alert('Telefone', 'Central de atendimento: 0800 777 1234');
        }
    };

    // Envio de Mensagem Direta
    const handleSendMessage = () => {
        if (!messageBody.trim()) {
            Alert.alert('Mensagem vazia', 'Por favor, descreva sua dúvida ou relato antes de enviar.');
            return;
        }

        setIsSending(true);
        setTimeout(() => {
            setIsSending(false);
            setIsMessageModalOpen(false);
            setMessageBody('');
            Alert.alert(
                'Mensagem enviada com sucesso!',
                'Nossa equipe técnica já recebeu sua solicitação e entrará em contato em breve pelo seu e-mail cadastrado.',
            );
        }, 800);
    };

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />
            <ScreenHeader navigation={navigation} title="Ajuda e Suporte" />

            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Card */}
                <View style={styles.heroCard}>
                    <View style={styles.heroBadge}>
                        <Feather color="#0058BC" name="life-buoy" size={14} />
                        <Text style={styles.heroBadgeText}>Central de Ajuda Mova</Text>
                    </View>
                    <Text style={styles.heroTitle}>Como podemos te ajudar hoje?</Text>
                    <Text style={styles.heroSubtitle}>
                        Tire suas dúvidas rápidas, consulte tutoriais ou fale em tempo real com nossa equipe.
                    </Text>

                    {/* Barra de Pesquisa */}
                    <View style={styles.searchBar}>
                        <Feather color="#64748B" name="search" size={18} />
                        <TextInput
                            clearButtonMode="while-editing"
                            onChangeText={setSearchQuery}
                            placeholder="Buscar dúvidas, pagamentos, exercícios..."
                            placeholderTextColor="#8C9BB0"
                            style={styles.searchInput}
                            value={searchQuery}
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                onPress={() => setSearchQuery('')}
                            >
                                <Feather color="#64748B" name="x-circle" size={16} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Filtro por Categorias */}
                <View style={styles.categoriesContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesScroll}
                    >
                        {CATEGORIES.map((cat) => {
                            const isSelected = selectedCategory === cat.id;
                            return (
                                <TouchableOpacity
                                    key={cat.id}
                                    activeOpacity={0.8}
                                    onPress={() => setSelectedCategory(cat.id)}
                                    style={[
                                        styles.categoryPill,
                                        isSelected && styles.categoryPillActive,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.categoryText,
                                            isSelected && styles.categoryTextActive,
                                        ]}
                                    >
                                        {cat.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                </View>

                {/* Seção de Perguntas Frequentes (FAQ) */}
                <View style={styles.sectionHeaderRow}>
                    <Text style={styles.sectionTitle}>Perguntas Frequentes</Text>
                    <Text style={styles.faqCountText}>
                        {filteredFaqs.length} {filteredFaqs.length === 1 ? 'resultado' : 'resultados'}
                    </Text>
                </View>

                {filteredFaqs.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather color="#94A3B8" name="help-circle" size={40} />
                        <Text style={styles.emptyTitle}>Nenhuma dúvida encontrada</Text>
                        <Text style={styles.emptySubtitle}>
                            Tente buscar com outros termos ou fale diretamente com nosso time abaixo.
                        </Text>
                    </View>
                ) : (
                    <View style={styles.faqList}>
                        {filteredFaqs.map((faq) => {
                            const isExpanded = expandedFaqId === faq.id;
                            const feedback = helpfulFeedback[faq.id];

                            return (
                                <View key={faq.id} style={styles.faqCard}>
                                    <Pressable
                                        accessibilityRole="button"
                                        onPress={() => toggleFaq(faq.id)}
                                        style={styles.faqHeader}
                                    >
                                        <View style={styles.faqHeaderLeft}>
                                            <View
                                                style={[
                                                    styles.faqIconCircle,
                                                    isExpanded && styles.faqIconCircleActive,
                                                ]}
                                            >
                                                <Feather
                                                    color={isExpanded ? '#0058BC' : '#475569'}
                                                    name="help-circle"
                                                    size={16}
                                                />
                                            </View>
                                            <Text style={styles.faqQuestionText}>
                                                {faq.question}
                                            </Text>
                                        </View>
                                        <Feather
                                            color="#64748B"
                                            name={isExpanded ? 'chevron-up' : 'chevron-down'}
                                            size={20}
                                        />
                                    </Pressable>

                                    {isExpanded && (
                                        <View style={styles.faqAnswerContainer}>
                                            <View style={styles.faqDivider} />
                                            <Text style={styles.faqAnswerText}>{faq.answer}</Text>

                                            {/* Avaliação da Resposta */}
                                            <View style={styles.feedbackRow}>
                                                <Text style={styles.feedbackLabel}>
                                                    Essa resposta ajudou você?
                                                </Text>
                                                <View style={styles.feedbackButtons}>
                                                    <TouchableOpacity
                                                        activeOpacity={0.7}
                                                        onPress={() => handleFeedback(faq.id, true)}
                                                        style={[
                                                            styles.feedbackBtn,
                                                            feedback === true && styles.feedbackBtnActiveYes,
                                                        ]}
                                                    >
                                                        <Feather
                                                            color={feedback === true ? '#009766' : '#64748B'}
                                                            name="thumbs-up"
                                                            size={14}
                                                        />
                                                        <Text
                                                            style={[
                                                                styles.feedbackBtnText,
                                                                feedback === true && styles.feedbackBtnTextActiveYes,
                                                            ]}
                                                        >
                                                            Sim
                                                        </Text>
                                                    </TouchableOpacity>

                                                    <TouchableOpacity
                                                        activeOpacity={0.7}
                                                        onPress={() => handleFeedback(faq.id, false)}
                                                        style={[
                                                            styles.feedbackBtn,
                                                            feedback === false && styles.feedbackBtnActiveNo,
                                                        ]}
                                                    >
                                                        <Feather
                                                            color={feedback === false ? '#BA1A1A' : '#64748B'}
                                                            name="thumbs-down"
                                                            size={14}
                                                        />
                                                        <Text
                                                            style={[
                                                                styles.feedbackBtnText,
                                                                feedback === false && styles.feedbackBtnTextActiveNo,
                                                            ]}
                                                        >
                                                            Não
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                    )}
                                </View>
                            );
                        })}
                    </View>
                )}

                {/* Canais de Atendimento Rápido */}
                <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Canais de Atendimento</Text>
                <Text style={styles.sectionSubtitle}>
                    Fale diretamente com a equipe de suporte e fisioterapeutas
                </Text>

                <View style={styles.contactList}>
                    {/* Canal WhatsApp */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={openWhatsApp}
                        style={[styles.contactCard, styles.contactCardWhatsApp]}
                    >
                        <View style={[styles.contactIconBg, { backgroundColor: '#E8F8F0' }]}>
                            <MaterialCommunityIcons color="#00A859" name="whatsapp" size={24} />
                        </View>
                        <View style={styles.contactInfo}>
                            <View style={styles.contactTitleRow}>
                                <Text style={styles.contactTitle}>WhatsApp Suporte</Text>
                                <View style={styles.onlineBadge}>
                                    <View style={styles.onlineDot} />
                                    <Text style={styles.onlineText}>Online</Text>
                                </View>
                            </View>
                            <Text style={styles.contactDescription}>
                                Converse em tempo real • Resposta média: 5 min
                            </Text>
                        </View>
                        <Feather color="#00A859" name="arrow-up-right" size={20} />
                    </TouchableOpacity>

                    {/* Canal E-mail */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={openEmail}
                        style={styles.contactCard}
                    >
                        <View style={[styles.contactIconBg, { backgroundColor: '#EAF2FF' }]}>
                            <Feather color="#0058BC" name="mail" size={20} />
                        </View>
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactTitle}>E-mail Oficial</Text>
                            <Text style={styles.contactDescription}>
                                suporte@mova.com • Resposta em até 24h
                            </Text>
                        </View>
                        <Feather color="#64748B" name="chevron-right" size={20} />
                    </TouchableOpacity>

                    {/* Canal Telefone / 0800 */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={openPhone}
                        style={styles.contactCard}
                    >
                        <View style={[styles.contactIconBg, { backgroundColor: '#F1F5F9' }]}>
                            <Feather color="#334155" name="phone-call" size={19} />
                        </View>
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactTitle}>Central Telefônica</Text>
                            <Text style={styles.contactDescription}>
                                0800 777 1234 • Seg a Sex, das 08h às 18h
                            </Text>
                        </View>
                        <Feather color="#64748B" name="chevron-right" size={20} />
                    </TouchableOpacity>
                </View>

                {/* Banner de Envio de Mensagem Direta */}
                <View style={styles.messageBanner}>
                    <View style={styles.messageBannerContent}>
                        <View style={styles.messageBannerIcon}>
                            <Feather color="#0058BC" name="send" size={20} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.messageBannerTitle}>
                                Não encontrou o que precisava?
                            </Text>
                            <Text style={styles.messageBannerSubtitle}>
                                Deixe sua dúvida ou relato. Nossa equipe retornará no seu e-mail.
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setIsMessageModalOpen(true)}
                        style={styles.messageBannerButton}
                    >
                        <Text style={styles.messageBannerButtonText}>
                            Enviar Mensagem Direta
                        </Text>
                        <Feather color="#FFFFFF" name="chevron-right" size={16} />
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Modal de Enviar Mensagem */}
            <Modal
                animationType="fade"
                onRequestClose={() => !isSending && setIsMessageModalOpen(false)}
                transparent
                visible={isMessageModalOpen}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    style={styles.modalOverlay}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Enviar Mensagem ao Suporte</Text>
                            <TouchableOpacity
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                onPress={() => setIsMessageModalOpen(false)}
                            >
                                <Feather color="#64748B" name="x" size={22} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.modalLabel}>Assunto</Text>
                        <View style={styles.subjectRow}>
                            {['Dúvida Geral', 'Exercícios', 'Financeiro', 'Técnico'].map((subj) => {
                                const isSubjSelected = messageSubject === subj;
                                return (
                                    <TouchableOpacity
                                        key={subj}
                                        activeOpacity={0.8}
                                        onPress={() => setMessageSubject(subj)}
                                        style={[
                                            styles.subjectPill,
                                            isSubjSelected && styles.subjectPillActive,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.subjectText,
                                                isSubjSelected && styles.subjectTextActive,
                                            ]}
                                        >
                                            {subj}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <Text style={styles.modalLabel}>Como podemos te ajudar?</Text>
                        <TextInput
                            multiline
                            numberOfLines={4}
                            onChangeText={setMessageBody}
                            placeholder="Descreva com detalhes o que está acontecendo..."
                            placeholderTextColor="#94A3B8"
                            style={styles.modalTextArea}
                            value={messageBody}
                        />

                        <TouchableOpacity
                            activeOpacity={0.85}
                            disabled={isSending}
                            onPress={handleSendMessage}
                            style={styles.modalSubmitButton}
                        >
                            {isSending ? (
                                <ActivityIndicator color="#FFFFFF" size="small" />
                            ) : (
                                <Text style={styles.modalSubmitText}>Enviar Solicitação</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6F9FD',
        flex: 1,
    },
    content: {
        paddingBottom: 40,
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    heroCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 16,
        padding: 18,
        shadowColor: '#64748B',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
    },
    heroBadge: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: '#EBF3FF',
        borderRadius: 20,
        flexDirection: 'row',
        gap: 6,
        marginBottom: 10,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    heroBadgeText: {
        color: '#0058BC',
        fontSize: 12,
        fontWeight: '700',
    },
    heroTitle: {
        color: '#101820',
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.4,
    },
    heroSubtitle: {
        color: '#64748B',
        fontSize: 13,
        lineHeight: 18,
        marginTop: 6,
    },
    searchBar: {
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderColor: '#CBD5E1',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        marginTop: 16,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    searchInput: {
        color: '#101820',
        flex: 1,
        fontSize: 13,
        marginLeft: 8,
        paddingVertical: 4,
    },
    categoriesContainer: {
        marginBottom: 20,
    },
    categoriesScroll: {
        gap: 8,
        paddingRight: 10,
    },
    categoryPill: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 20,
        borderWidth: 1,
        paddingHorizontal: 14,
        paddingVertical: 7,
    },
    categoryPillActive: {
        backgroundColor: '#0058BC',
        borderColor: '#0058BC',
    },
    categoryText: {
        color: '#475569',
        fontSize: 12,
        fontWeight: '600',
    },
    categoryTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    sectionHeaderRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    sectionTitle: {
        color: '#101820',
        fontSize: 17,
        fontWeight: '800',
        letterSpacing: -0.2,
    },
    sectionSubtitle: {
        color: '#64748B',
        fontSize: 13,
        marginBottom: 14,
        marginTop: 3,
    },
    faqCountText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '500',
    },
    emptyContainer: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 14,
        borderWidth: 1,
        padding: 28,
    },
    emptyTitle: {
        color: '#101820',
        fontSize: 15,
        fontWeight: '700',
        marginTop: 12,
    },
    emptySubtitle: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 4,
        textAlign: 'center',
    },
    faqList: {
        gap: 10,
    },
    faqCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 14,
        borderWidth: 1,
        overflow: 'hidden',
    },
    faqHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingVertical: 14,
    },
    faqHeaderLeft: {
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
        marginRight: 10,
    },
    faqIconCircle: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 16,
        height: 32,
        justifyContent: 'center',
        marginRight: 12,
        width: 32,
    },
    faqIconCircleActive: {
        backgroundColor: '#EAF2FF',
    },
    faqQuestionText: {
        color: '#1E293B',
        flex: 1,
        fontSize: 14,
        fontWeight: '700',
        lineHeight: 19,
    },
    faqAnswerContainer: {
        paddingBottom: 14,
        paddingHorizontal: 14,
    },
    faqDivider: {
        backgroundColor: '#F1F5F9',
        height: 1,
        marginBottom: 10,
    },
    faqAnswerText: {
        color: '#475569',
        fontSize: 13.5,
        lineHeight: 20,
    },
    feedbackRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 14,
        paddingTop: 10,
    },
    feedbackLabel: {
        color: '#64748B',
        fontSize: 12,
    },
    feedbackButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    feedbackBtn: {
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    feedbackBtnActiveYes: {
        backgroundColor: '#E8F8F0',
        borderColor: '#009766',
    },
    feedbackBtnActiveNo: {
        backgroundColor: '#FFF2F2',
        borderColor: '#BA1A1A',
    },
    feedbackBtnText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    feedbackBtnTextActiveYes: {
        color: '#009766',
        fontWeight: '700',
    },
    feedbackBtnTextActiveNo: {
        color: '#BA1A1A',
        fontWeight: '700',
    },
    contactList: {
        gap: 10,
    },
    contactCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 14,
        borderWidth: 1,
        flexDirection: 'row',
        paddingHorizontal: 14,
        paddingVertical: 13,
    },
    contactCardWhatsApp: {
        borderColor: '#B7EBCE',
    },
    contactIconBg: {
        alignItems: 'center',
        borderRadius: 14,
        height: 44,
        justifyContent: 'center',
        marginRight: 12,
        width: 44,
    },
    contactInfo: {
        flex: 1,
    },
    contactTitleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    contactTitle: {
        color: '#101820',
        fontSize: 14.5,
        fontWeight: '700',
    },
    onlineBadge: {
        alignItems: 'center',
        backgroundColor: '#E8F8F0',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    onlineDot: {
        backgroundColor: '#00A859',
        borderRadius: 3,
        height: 6,
        width: 6,
    },
    onlineText: {
        color: '#00A859',
        fontSize: 10,
        fontWeight: '700',
    },
    contactDescription: {
        color: '#64748B',
        fontSize: 11.5,
        marginTop: 3,
    },
    messageBanner: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D8E5F7',
        borderRadius: 16,
        borderWidth: 1.5,
        marginTop: 26,
        padding: 16,
    },
    messageBannerContent: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        gap: 12,
    },
    messageBannerIcon: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderRadius: 12,
        height: 38,
        justifyContent: 'center',
        width: 38,
    },
    messageBannerTitle: {
        color: '#101820',
        fontSize: 14.5,
        fontWeight: '800',
    },
    messageBannerSubtitle: {
        color: '#64748B',
        fontSize: 12,
        lineHeight: 16,
        marginTop: 2,
    },
    messageBannerButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 6,
        justifyContent: 'center',
        marginTop: 14,
        paddingVertical: 10,
    },
    messageBannerButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    modalOverlay: {
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        flex: 1,
        justifyContent: 'center',
        padding: 18,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        maxWidth: 420,
        padding: 20,
        width: '100%',
    },
    modalHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    modalTitle: {
        color: '#101820',
        fontSize: 17,
        fontWeight: '800',
    },
    modalLabel: {
        color: '#334155',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 8,
        marginTop: 6,
    },
    subjectRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 12,
    },
    subjectPill: {
        backgroundColor: '#F1F5F9',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    subjectPillActive: {
        backgroundColor: '#EAF2FF',
        borderColor: '#0058BC',
        borderWidth: 1,
    },
    subjectText: {
        color: '#475569',
        fontSize: 12,
        fontWeight: '600',
    },
    subjectTextActive: {
        color: '#0058BC',
        fontWeight: '700',
    },
    modalTextArea: {
        backgroundColor: '#F8FAFC',
        borderColor: '#CBD5E1',
        borderRadius: 12,
        borderWidth: 1,
        color: '#101820',
        fontSize: 13.5,
        height: 100,
        marginBottom: 18,
        padding: 12,
        textAlignVertical: 'top',
    },
    modalSubmitButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        paddingVertical: 12,
    },
    modalSubmitText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});
