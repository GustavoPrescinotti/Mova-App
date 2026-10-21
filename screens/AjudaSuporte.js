import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones da família Feather do Expo
import { Feather } from '@expo/vector-icons';
// Importação de hooks essenciais do React
import React, { useMemo, useState } from 'react';
// Importação dos componentes fundamentais do React Native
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
    TouchableOpacity,
    View,
} from 'react-native';
// Componente de área segura para dispositivos com recorte
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente padrão de cabeçalho com botão de retorno
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';

// Endereço de e-mail oficial de suporte do aplicativo Mova
const SUPPORT_EMAIL = 'movasistema7@gmail.com';

// Categorias disponíveis para filtragem rápida das dúvidas
const CATEGORIES = [
    { id: 'todos', label: 'Todos' },
    { id: 'exercicios', label: 'Exercícios' },
    { id: 'financeiro', label: 'Financeiro' },
    { id: 'conta', label: 'Conta & Acesso' },
    { id: 'tecnico', label: 'Suporte Técnico' },
];

// Base de dados estática das perguntas frequentes (FAQs) organizadas por categoria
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
            'Interrompa imediatamente o movimento. Em seguida, entre em contato com o seu fisioterapeuta através do e-mail de suporte ou registre a observação no final da sessão.',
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
            `Puxe a tela para baixo para forçar a atualização (Pull-to-refresh). Se o problema persistir, confira sua conexão com a internet ou nos envie um e-mail em ${SUPPORT_EMAIL}.`,
    },
];

// Componente principal da tela de Ajuda e Suporte
export default function AjudaSuporte({ navigation }) {
    // Estado da barra de pesquisa de dúvidas
    const [searchQuery, setSearchQuery] = useState('');
    // Estado da categoria de FAQ selecionada
    const [selectedCategory, setSelectedCategory] = useState('todos');
    // Armazena o ID do item da FAQ atualmente expandido para sanfona (accordion)
    const [expandedFaqId, setExpandedFaqId] = useState(null);
    // Dicionário com avaliações de utilidade dos usuários (Sim / Não) por pergunta
    const [helpfulFeedback, setHelpfulFeedback] = useState({});

    // Estado de visibilidade do modal de envio de mensagem por e-mail
    const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
    // Estado do assunto selecionado no modal
    const [messageSubject, setMessageSubject] = useState('Dúvida Geral');
    // Estado da mensagem detalhada redigida pelo usuário no modal
    const [messageBody, setMessageBody] = useState('');
    // Indicador de envio em andamento
    const [isSending, setIsSending] = useState(false);

    // Filtra as FAQs de acordo com o texto digitado e a categoria escolhida
    const filteredFaqs = useMemo(() => {
        // Normaliza a busca
        const query = searchQuery.trim().toLowerCase();

        return FAQS_DATA.filter((item) => {
            // Verifica compatibilidade de categoria
            const matchesCategory =
                selectedCategory === 'todos' || item.category === selectedCategory;

            // Verifica compatibilidade na pergunta ou na resposta
            const matchesQuery =
                !query ||
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query);

            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategory]);

    // Alterna a expansão da sanfona de uma pergunta específica
    const toggleFaq = (id) => {
        setExpandedFaqId((current) => (current === id ? null : id));
    };

    // Registra a avaliação do usuário sobre a resposta (Sim ou Não)
    const handleFeedback = (id, isHelpful) => {
        setHelpfulFeedback((prev) => ({
            ...prev,
            [id]: isHelpful,
        }));
    };

    // Dispara a abertura do aplicativo de e-mail nativo pré-preenchido
    const openEmail = async (subject = 'Suporte Mova App', body = '') => {
        // Monta o URI mailto devidamente codificado
        const emailUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}${
            body ? `&body=${encodeURIComponent(body)}` : ''
        }`;

        try {
            // Verifica se o dispositivo possui um cliente de e-mail compatível
            const canOpen = await Linking.canOpenURL(emailUrl);
            if (canOpen) {
                // Abre o cliente de e-mail
                await Linking.openURL(emailUrl);
            } else {
                // Alerta com o endereço de e-mail copiado/visível caso não consiga abrir diretamente
                Alert.alert(
                    'E-mail de Suporte',
                    `Envie sua mensagem para nosso e-mail oficial:\n\n${SUPPORT_EMAIL}`,
                );
            }
        } catch {
            // Fallback de alerta em caso de exceção no Linking
            Alert.alert(
                'E-mail de Suporte',
                `Envie sua mensagem para nosso e-mail oficial:\n\n${SUPPORT_EMAIL}`,
            );
        }
    };

    // Valida e encaminha a mensagem escrita no modal para o e-mail do suporte
    const handleSendMessage = () => {
        // Bloqueia envio se a mensagem estiver vazia
        if (!messageBody.trim()) {
            Alert.alert('Mensagem vazia', 'Por favor, descreva sua dúvida ou relato antes de enviar.');
            return;
        }

        // Ativa o estado de carregamento
        setIsSending(true);
        setTimeout(() => {
            // Finaliza o carregamento simulado
            setIsSending(false);
            const currentBody = messageBody;
            const currentSubj = `[Suporte Mova] ${messageSubject}`;
            // Fecha o modal e limpa o texto
            setIsMessageModalOpen(false);
            setMessageBody('');

            // Pergunta ao usuário se deseja abrir o app de e-mail para confirmar o envio
            Alert.alert(
                'Mensagem pronta',
                `Deseja abrir seu aplicativo de e-mail para enviar agora para ${SUPPORT_EMAIL}?`,
                [
                    {
                        text: 'Concluído',
                        style: 'cancel',
                    },
                    {
                        text: 'Abrir E-mail',
                        onPress: () => openEmail(currentSubj, currentBody),
                    },
                ],
            );
        }, 400);
    };

    return (
        // Contêiner principal com tratamento de área segura
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
            {/* Barra de status */}
            <StatusBar backgroundColor="#F6F9FD" barStyle="dark-content" />
            {/* Cabeçalho da tela com título */}
            <ScreenHeader navigation={navigation} title="Ajuda e Suporte" />

            {/* Conteúdo rolável com teclado tratado */}
            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Cartão de Boas-Vindas (Hero Card) */}
                <View style={styles.heroCard}>
                    {/* Badge indicativa da Central de Ajuda */}
                    <View style={styles.heroBadge}>
                        <Feather color="#0058BC" name="life-buoy" size={14} />
                        <Text style={styles.heroBadgeText}>Central de Ajuda Mova</Text>
                    </View>
                    {/* Título de destaque */}
                    <Text style={styles.heroTitle}>Como podemos te ajudar hoje?</Text>
                    {/* Subtítulo informativo */}
                    <Text style={styles.heroSubtitle}>
                        Tire suas dúvidas ou fale diretamente com a equipe técnica pelo nosso e-mail oficial.
                    </Text>

                    {/* Barra de pesquisa de dúvidas */}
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
                        {/* Botão de limpar pesquisa */}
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

                {/* Filtro horizontal por categorias */}
                <View style={styles.categoriesContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesScroll}
                    >
                        {CATEGORIES.map((cat) => {
                            // Verifica se é a categoria selecionada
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

                {/* Cabeçalho da seção de Perguntas Frequentes com contador de resultados */}
                <View style={styles.sectionHeaderRow}>
                    <Text style={styles.sectionTitle}>Perguntas Frequentes</Text>
                    <Text style={styles.faqCountText}>
                        {filteredFaqs.length} {filteredFaqs.length === 1 ? 'resultado' : 'resultados'}
                    </Text>
                </View>

                {/* Exibição condicional: estado vazio ou lista de perguntas */}
                {filteredFaqs.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Feather color="#94A3B8" name="help-circle" size={40} />
                        <Text style={styles.emptyTitle}>Nenhuma dúvida encontrada</Text>
                        <Text style={styles.emptySubtitle}>
                            Tente buscar com outros termos ou envie um e-mail para nossa equipe abaixo.
                        </Text>
                    </View>
                ) : (
                    /* Lista sanfonada de FAQs */
                    <View style={styles.faqList}>
                        {filteredFaqs.map((faq) => {
                            // Verifica se este item está aberto
                            const isExpanded = expandedFaqId === faq.id;
                            // Avaliação atual deste item (true, false ou undefined)
                            const feedback = helpfulFeedback[faq.id];

                            return (
                                <View key={faq.id} style={styles.faqCard}>
                                    {/* Linha tocável com o título da pergunta */}
                                    <Pressable
                                        accessibilityRole="button"
                                        onPress={() => toggleFaq(faq.id)}
                                        style={styles.faqHeader}
                                    >
                                        <View style={styles.faqHeaderLeft}>
                                            {/* Ícone circular */}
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
                                            {/* Texto da pergunta */}
                                            <Text style={styles.faqQuestionText}>
                                                {faq.question}
                                            </Text>
                                        </View>
                                        {/* Seta indicadora de expansão */}
                                        <Feather
                                            color="#64748B"
                                            name={isExpanded ? 'chevron-up' : 'chevron-down'}
                                            size={20}
                                        />
                                    </Pressable>

                                    {/* Resposta expandida */}
                                    {isExpanded && (
                                        <View style={styles.faqAnswerContainer}>
                                            <View style={styles.faqDivider} />
                                            <Text style={styles.faqAnswerText}>{faq.answer}</Text>

                                            {/* Linha de avaliação de feedback (Essa resposta ajudou?) */}
                                            <View style={styles.feedbackRow}>
                                                <Text style={styles.feedbackLabel}>
                                                    Essa resposta ajudou você?
                                                </Text>
                                                <View style={styles.feedbackButtons}>
                                                    {/* Botão Sim */}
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

                                                    {/* Botão Não */}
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

                {/* Canal de Atendimento oficial via E-mail */}
                <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Canal de Atendimento</Text>
                <Text style={styles.sectionSubtitle}>
                    Fale diretamente com nossa equipe por e-mail oficial
                </Text>

                {/* Cartão de contato com e-mail oficial */}
                <View style={styles.contactList}>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => openEmail()}
                        style={[styles.contactCard, styles.contactCardEmail]}
                    >
                        {/* Ícone de carta */}
                        <View style={[styles.contactIconBg, { backgroundColor: '#EAF2FF' }]}>
                            <Feather color="#0058BC" name="mail" size={22} />
                        </View>
                        {/* Informações de contato */}
                        <View style={styles.contactInfo}>
                            <View style={styles.contactTitleRow}>
                                <Text style={styles.contactTitle}>E-mail de Suporte</Text>
                                {/* Indicador de canal ativo */}
                                <View style={styles.onlineBadge}>
                                    <View style={styles.onlineDot} />
                                    <Text style={styles.onlineText}>Ativo</Text>
                                </View>
                            </View>
                            {/* E-mail oficial */}
                            <Text style={styles.contactEmailText}>{SUPPORT_EMAIL}</Text>
                            <Text style={styles.contactDescription}>
                                Toque para abrir seu e-mail e nos enviar uma mensagem
                            </Text>
                        </View>
                        <Feather color="#0058BC" name="arrow-up-right" size={22} />
                    </TouchableOpacity>
                </View>

                {/* Banner para redação de mensagem direta de suporte */}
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
                                Deixe sua dúvida ou relato para {SUPPORT_EMAIL}.
                            </Text>
                        </View>
                    </View>

                    {/* Botão para disparar o modal de mensagem */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setIsMessageModalOpen(true)}
                        style={styles.messageBannerButton}
                    >
                        <Feather color="#FFFFFF" name="mail" size={16} />
                        <Text style={styles.messageBannerButtonText}>
                            Escrever E-mail de Suporte
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Modal de Envio de Mensagem com teclado seguro */}
            <Modal
                animationType="fade"
                onRequestClose={() => !isSending && setIsMessageModalOpen(false)}
                transparent
                visible={isMessageModalOpen}
            >
                {/* Camada de fundo semitransparente */}
                <KeyboardAvoidingView
                    behavior={Platform.select({ android: 'height', ios: 'padding' })}
                    style={styles.modalOverlay}
                >
                    {/* Conteúdo branco do modal */}
                    <View style={styles.modalContent}>
                        {/* Cabeçalho do modal */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Enviar Mensagem ao Suporte</Text>
                            <TouchableOpacity
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                onPress={() => setIsMessageModalOpen(false)}
                            >
                                <Feather color="#64748B" name="x" size={22} />
                            </TouchableOpacity>
                        </View>

                        {/* Indicação do destinatário fixo */}
                        <Text style={styles.modalRecipient}>
                            Destinatário: <Text style={styles.modalRecipientHighlight}>{SUPPORT_EMAIL}</Text>
                        </Text>

                        {/* Seletor de assunto */}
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

                        {/* Campo de descrição detalhada da mensagem */}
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

                        {/* Botão de envio com indicador de progresso */}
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

// Folha de estilos da tela AjudaSuporte
const styles = StyleSheet.create({
    // Contêiner principal da tela
    container: {
        backgroundColor: '#F6F9FD',
        flex: 1,
    },
    // Espaçamento do conteúdo com rolagem
    content: {
        paddingBottom: 40,
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    // Cartão de destaque inicial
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
    // Emblema superior do cartão de boas-vindas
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
    // Texto do emblema do hero
    heroBadgeText: {
        color: '#0058BC',
        fontSize: 12,
        fontWeight: '700',
    },
    // Título principal do cartão hero
    heroTitle: {
        color: '#101820',
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.4,
    },
    // Subtítulo do cartão hero
    heroSubtitle: {
        color: '#64748B',
        fontSize: 13,
        lineHeight: 18,
        marginTop: 6,
    },
    // Barra de busca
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
    // Campo de entrada da pesquisa
    searchInput: {
        color: '#101820',
        flex: 1,
        fontSize: 13,
        marginLeft: 8,
        paddingVertical: 4,
    },
    // Contêiner dos botões de categoria
    categoriesContainer: {
        marginBottom: 20,
    },
    // Rolagem horizontal das categorias
    categoriesScroll: {
        gap: 8,
        paddingRight: 10,
    },
    // Pílula de categoria inativa
    categoryPill: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 20,
        borderWidth: 1,
        paddingHorizontal: 14,
        paddingVertical: 7,
    },
    // Pílula de categoria ativa
    categoryPillActive: {
        backgroundColor: '#0058BC',
        borderColor: '#0058BC',
    },
    // Texto da categoria inativa
    categoryText: {
        color: '#475569',
        fontSize: 12,
        fontWeight: '600',
    },
    // Texto da categoria ativa
    categoryTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    // Linha de cabeçalho da seção com título e contagem
    sectionHeaderRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    // Título da seção
    sectionTitle: {
        color: '#101820',
        fontSize: 17,
        fontWeight: '800',
        letterSpacing: -0.2,
    },
    // Subtítulo da seção
    sectionSubtitle: {
        color: '#64748B',
        fontSize: 13,
        marginBottom: 14,
        marginTop: 3,
    },
    // Texto do contador de perguntas
    faqCountText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '500',
    },
    // Contêiner de estado vazio quando nenhuma FAQ corresponde
    emptyContainer: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 14,
        borderWidth: 1,
        padding: 28,
    },
    // Título de estado vazio
    emptyTitle: {
        color: '#101820',
        fontSize: 15,
        fontWeight: '700',
        marginTop: 12,
    },
    // Subtítulo de estado vazio
    emptySubtitle: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 4,
        textAlign: 'center',
    },
    // Espaçamento entre os itens de FAQ
    faqList: {
        gap: 10,
    },
    // Cartão de FAQ individual
    faqCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 14,
        borderWidth: 1,
        overflow: 'hidden',
    },
    // Cabeçalho da FAQ clicável
    faqHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingVertical: 14,
    },
    // Lado esquerdo do cabeçalho da FAQ
    faqHeaderLeft: {
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
        marginRight: 10,
    },
    // Círculo com o ícone de dúvida
    faqIconCircle: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 16,
        height: 32,
        justifyContent: 'center',
        marginRight: 12,
        width: 32,
    },
    // Círculo do ícone ativo quando aberto
    faqIconCircleActive: {
        backgroundColor: '#EAF2FF',
    },
    // Texto da pergunta da FAQ
    faqQuestionText: {
        color: '#1E293B',
        flex: 1,
        fontSize: 14,
        fontWeight: '700',
        lineHeight: 19,
    },
    // Contêiner da resposta expandida
    faqAnswerContainer: {
        paddingBottom: 14,
        paddingHorizontal: 14,
    },
    // Divisor visual entre pergunta e resposta
    faqDivider: {
        backgroundColor: '#F1F5F9',
        height: 1,
        marginBottom: 10,
    },
    // Texto da resposta da FAQ
    faqAnswerText: {
        color: '#475569',
        fontSize: 13.5,
        lineHeight: 20,
    },
    // Linha de feedback
    feedbackRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 14,
        paddingTop: 10,
    },
    // Rótulo da pergunta de feedback
    feedbackLabel: {
        color: '#64748B',
        fontSize: 12,
    },
    // Botões de feedback Sim/Não
    feedbackButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    // Estilo base do botão de feedback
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
    // Botão Sim ativo
    feedbackBtnActiveYes: {
        backgroundColor: '#E8F8F0',
        borderColor: '#009766',
    },
    // Botão Não ativo
    feedbackBtnActiveNo: {
        backgroundColor: '#FFF2F2',
        borderColor: '#BA1A1A',
    },
    // Texto base do botão de feedback
    feedbackBtnText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    // Texto do botão Sim ativo
    feedbackBtnTextActiveYes: {
        color: '#009766',
        fontWeight: '700',
    },
    // Texto do botão Não ativo
    feedbackBtnTextActiveNo: {
        color: '#BA1A1A',
        fontWeight: '700',
    },
    // Lista de cartões de contato
    contactList: {
        gap: 10,
    },
    // Cartão de contato individual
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
    // Borda destacada para o cartão de e-mail
    contactCardEmail: {
        borderColor: '#B8D3F8',
    },
    // Fundo do ícone de contato
    contactIconBg: {
        alignItems: 'center',
        borderRadius: 14,
        height: 44,
        justifyContent: 'center',
        marginRight: 12,
        width: 44,
    },
    // Informações textuais do canal de contato
    contactInfo: {
        flex: 1,
    },
    // Linha do título do contato e status
    contactTitleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    // Título do canal de contato
    contactTitle: {
        color: '#101820',
        fontSize: 14.5,
        fontWeight: '700',
    },
    // Badge indicando canal ativo
    onlineBadge: {
        alignItems: 'center',
        backgroundColor: '#E8F8F0',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    // Ponto verde indicador de status online
    onlineDot: {
        backgroundColor: '#00A859',
        borderRadius: 3,
        height: 6,
        width: 6,
    },
    // Texto da badge de status ativo
    onlineText: {
        color: '#00A859',
        fontSize: 10,
        fontWeight: '700',
    },
    // Texto em destaque com o e-mail oficial
    contactEmailText: {
        color: '#0058BC',
        fontSize: 13.5,
        fontWeight: '700',
        marginTop: 2,
    },
    // Descrição informativa do canal de contato
    contactDescription: {
        color: '#64748B',
        fontSize: 11.5,
        marginTop: 3,
    },
    // Banner para redação de mensagem
    messageBanner: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D8E5F7',
        borderRadius: 16,
        borderWidth: 1.5,
        marginTop: 26,
        padding: 16,
    },
    // Conteúdo superior do banner de mensagem
    messageBannerContent: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        gap: 12,
    },
    // Ícone do banner de mensagem
    messageBannerIcon: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderRadius: 12,
        height: 38,
        justifyContent: 'center',
        width: 38,
    },
    // Título do banner de mensagem
    messageBannerTitle: {
        color: '#101820',
        fontSize: 14.5,
        fontWeight: '800',
    },
    // Subtítulo do banner de mensagem
    messageBannerSubtitle: {
        color: '#64748B',
        fontSize: 12,
        lineHeight: 16,
        marginTop: 2,
    },
    // Botão de ação do banner de mensagem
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
    // Texto do botão de mensagem
    messageBannerButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    // Camada escurecida sobre a qual o modal se sobrepõe
    modalOverlay: {
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        flex: 1,
        justifyContent: 'center',
        padding: 18,
    },
    // Conteúdo do modal
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        maxWidth: 420,
        padding: 20,
        width: '100%',
    },
    // Cabeçalho do modal com botão de fechar
    modalHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    // Título do modal
    modalTitle: {
        color: '#101820',
        fontSize: 17,
        fontWeight: '800',
    },
    // Texto indicando o destinatário no modal
    modalRecipient: {
        color: '#64748B',
        fontSize: 12,
        marginBottom: 10,
    },
    // Destaque do e-mail destinatário
    modalRecipientHighlight: {
        color: '#0058BC',
        fontWeight: '700',
    },
    // Rótulo dos campos do modal
    modalLabel: {
        color: '#334155',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 8,
        marginTop: 4,
    },
    // Linha com botões de seleção de assunto
    subjectRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 12,
    },
    // Pílula de assunto inativa
    subjectPill: {
        backgroundColor: '#F1F5F9',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    // Pílula de assunto selecionada
    subjectPillActive: {
        backgroundColor: '#EAF2FF',
        borderColor: '#0058BC',
        borderWidth: 1,
    },
    // Texto da pílula de assunto inativa
    subjectText: {
        color: '#475569',
        fontSize: 12,
        fontWeight: '600',
    },
    // Texto da pílula de assunto ativa
    subjectTextActive: {
        color: '#0058BC',
        fontWeight: '700',
    },
    // Área de texto com rolagem interna para digitação do corpo do e-mail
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
    // Botão de envio no rodapé do modal
    modalSubmitButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        paddingVertical: 12,
    },
    // Texto do botão de envio do modal
    modalSubmitText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});
