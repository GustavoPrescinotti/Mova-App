// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones da família Feather do Expo
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importação de hooks essenciais do React
// Importa os módulos ou valores indicados: import React, { useMemo, useState } from 'react';
import React, { useMemo, useState } from 'react';
// Importação dos componentes fundamentais do React Native
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: KeyboardAvoidingView,
    KeyboardAvoidingView,
    // Continua a instrução iniciada nas linhas anteriores: Linking,
    Linking,
    // Continua a instrução iniciada nas linhas anteriores: Modal,
    Modal,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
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
// Componente de área segura para dispositivos com recorte
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente padrão de cabeçalho com botão de retorno
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';

// Endereço de e-mail oficial de suporte do aplicativo Mova
// Declara ou atualiza os dados usados por este trecho: const SUPPORT_EMAIL = 'movasistema7@gmail.com';
const SUPPORT_EMAIL = 'movasistema7@gmail.com';

// Categorias disponíveis para filtragem rápida das dúvidas
// Declara ou atualiza os dados usados por este trecho: const CATEGORIES = [
const CATEGORIES = [
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'todos', label: 'Todos' },
    { id: 'todos', label: 'Todos' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'exercicios', label: 'Exercícios' },
    { id: 'exercicios', label: 'Exercícios' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'financeiro', label: 'Financeiro' },
    { id: 'financeiro', label: 'Financeiro' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'conta', label: 'Conta & Acesso' },
    { id: 'conta', label: 'Conta & Acesso' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'tecnico', label: 'Suporte Técnico' },
    { id: 'tecnico', label: 'Suporte Técnico' },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Base de dados estática das perguntas frequentes (FAQs) organizadas por categoria
// Declara ou atualiza os dados usados por este trecho: const FAQS_DATA = [
const FAQS_DATA = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-1',
        id: 'faq-1',
        // Continua a instrução iniciada nas linhas anteriores: category: 'exercicios',
        category: 'exercicios',
        // Continua a instrução iniciada nas linhas anteriores: question: 'Como iniciar e registrar meus exercícios?',
        question: 'Como iniciar e registrar meus exercícios?',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Acesse a aba "Exercícios" no menu inferior, selecione o exercício prescrito pelo seu fisioterapeuta e toque e
            'Acesse a aba "Exercícios" no menu inferior, selecione o exercício prescrito pelo seu fisioterapeuta e toque em "Iniciar". Siga as instruções e o contador de repetições guiado por vídeo.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-2',
        id: 'faq-2',
        // Continua a instrução iniciada nas linhas anteriores: category: 'exercicios',
        category: 'exercicios',
        // Continua a instrução iniciada nas linhas anteriores: question: 'O que fazer se sentir dores durante a atividade?',
        question: 'O que fazer se sentir dores durante a atividade?',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Interrompa imediatamente o movimento. Em seguida, entre em contato com o seu fisioterapeuta através do e-mail
            'Interrompa imediatamente o movimento. Em seguida, entre em contato com o seu fisioterapeuta através do e-mail de suporte ou registre a observação no final da sessão.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-3',
        id: 'faq-3',
        // Continua a instrução iniciada nas linhas anteriores: category: 'financeiro',
        category: 'financeiro',
        // Continua a instrução iniciada nas linhas anteriores: question: 'Como funciona a cobrança Pix pelo Arkhé Bank?',
        question: 'Como funciona a cobrança Pix pelo Arkhé Bank?',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Ao gerar uma cobrança na tela Financeiro, o sistema cria um código Pix Copia e Cola válido no Arkhé Bank. O p
            'Ao gerar uma cobrança na tela Financeiro, o sistema cria um código Pix Copia e Cola válido no Arkhé Bank. O pagamento é identificado em tempo real e o saldo é atualizado automaticamente.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-4',
        id: 'faq-4',
        // Continua a instrução iniciada nas linhas anteriores: category: 'financeiro',
        category: 'financeiro',
        // Continua a instrução iniciada nas linhas anteriores: question: 'Como consultar o comprovante de uma sessão paga?',
        question: 'Como consultar o comprovante de uma sessão paga?',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Acesse a tela "Financeiro" e consulte a lista de "Transações Recentes". Toque na movimentação para conferir o
            'Acesse a tela "Financeiro" e consulte a lista de "Transações Recentes". Toque na movimentação para conferir os dados bancários e o status de liquidação.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-5',
        id: 'faq-5',
        // Continua a instrução iniciada nas linhas anteriores: category: 'conta',
        category: 'conta',
        // Continua a instrução iniciada nas linhas anteriores: question: 'Como alterar minha senha ou dados de cadastro?',
        question: 'Como alterar minha senha ou dados de cadastro?',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Acesse "Meu perfil" pelo cabeçalho superior e toque em "Editar perfil". Lá você pode atualizar sua foto, nome
            'Acesse "Meu perfil" pelo cabeçalho superior e toque em "Editar perfil". Lá você pode atualizar sua foto, nome, CREFITO (para fisioterapeutas), e-mail ou clicar em "Alterar senha".',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-6',
        id: 'faq-6',
        // Continua a instrução iniciada nas linhas anteriores: category: 'conta',
        category: 'conta',
        // Continua a instrução iniciada nas linhas anteriores: question: 'Esqueci minha senha de login. Como recuperar?',
        question: 'Esqueci minha senha de login. Como recuperar?',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Na tela inicial de login do aplicativo, toque em "Esqueci minha senha", digite o e-mail cadastrado e você rec
            'Na tela inicial de login do aplicativo, toque em "Esqueci minha senha", digite o e-mail cadastrado e você receberá um código de 6 dígitos para redefinir sua credencial.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-7',
        id: 'faq-7',
        // Continua a instrução iniciada nas linhas anteriores: category: 'tecnico',
        category: 'tecnico',
        // Continua a instrução iniciada nas linhas anteriores: question: 'Problemas com a câmera ou com a visão computacional',
        question: 'Problemas com a câmera ou com a visão computacional',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: 'Verifique se as permissões de câmera estão autorizadas para o app Mova nas Configurações do seu telefone. Gar
            'Verifique se as permissões de câmera estão autorizadas para o app Mova nas Configurações do seu telefone. Garanta também que o ambiente esteja bem iluminado e seu corpo visível por inteiro.',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: id: 'faq-8',
        id: 'faq-8',
        // Continua a instrução iniciada nas linhas anteriores: category: 'tecnico',
        category: 'tecnico',
        // Continua a instrução iniciada nas linhas anteriores: question: 'O aplicativo travou ou não carrega os dados',
        question: 'O aplicativo travou ou não carrega os dados',
        // Continua a instrução iniciada nas linhas anteriores: answer:
        answer:
            // Continua a instrução iniciada nas linhas anteriores: `Puxe a tela para baixo para forçar a atualização (Pull-to-refresh). Se o problema persistir, confira sua cone
            `Puxe a tela para baixo para forçar a atualização (Pull-to-refresh). Se o problema persistir, confira sua conexão com a internet ou nos envie um e-mail em ${SUPPORT_EMAIL}.`,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Componente principal da tela de Ajuda e Suporte
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AjudaSuporte({ navigation }) {
export default function AjudaSuporte({ navigation }) {
    // Estado da barra de pesquisa de dúvidas
    // Declara ou atualiza os dados usados por este trecho: const [searchQuery, setSearchQuery] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    // Estado da categoria de FAQ selecionada
    // Declara ou atualiza os dados usados por este trecho: const [selectedCategory, setSelectedCategory] = useState('todos');
    const [selectedCategory, setSelectedCategory] = useState('todos');
    // Armazena o ID do item da FAQ atualmente expandido para sanfona (accordion)
    // Declara ou atualiza os dados usados por este trecho: const [expandedFaqId, setExpandedFaqId] = useState(null);
    const [expandedFaqId, setExpandedFaqId] = useState(null);
    // Dicionário com avaliações de utilidade dos usuários (Sim / Não) por pergunta
    // Declara ou atualiza os dados usados por este trecho: const [helpfulFeedback, setHelpfulFeedback] = useState({});
    const [helpfulFeedback, setHelpfulFeedback] = useState({});

    // Estado de visibilidade do modal de envio de mensagem por e-mail
    // Declara ou atualiza os dados usados por este trecho: const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
    const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
    // Estado do assunto selecionado no modal
    // Declara ou atualiza os dados usados por este trecho: const [messageSubject, setMessageSubject] = useState('Dúvida Geral');
    const [messageSubject, setMessageSubject] = useState('Dúvida Geral');
    // Estado da mensagem detalhada redigida pelo usuário no modal
    // Declara ou atualiza os dados usados por este trecho: const [messageBody, setMessageBody] = useState('');
    const [messageBody, setMessageBody] = useState('');
    // Indicador de envio em andamento
    // Declara ou atualiza os dados usados por este trecho: const [isSending, setIsSending] = useState(false);
    const [isSending, setIsSending] = useState(false);

    // Filtra as FAQs de acordo com o texto digitado e a categoria escolhida
    // Declara ou atualiza os dados usados por este trecho: const filteredFaqs = useMemo(() => {
    const filteredFaqs = useMemo(() => {
        // Normaliza a busca
        // Declara ou atualiza os dados usados por este trecho: const query = searchQuery.trim().toLowerCase();
        const query = searchQuery.trim().toLowerCase();

        // Devolve o resultado desta função: return FAQS_DATA.filter((item) => {
        return FAQS_DATA.filter((item) => {
            // Verifica compatibilidade de categoria
            // Declara ou atualiza os dados usados por este trecho: const matchesCategory =
            const matchesCategory =
                // Atribui o valor calculado a partir desta expressão: selectedCategory === 'todos' || item.category === selectedCategory;
                selectedCategory === 'todos' || item.category === selectedCategory;

            // Verifica compatibilidade na pergunta ou na resposta
            // Declara ou atualiza os dados usados por este trecho: const matchesQuery =
            const matchesQuery =
                // Continua a instrução iniciada nas linhas anteriores: !query ||
                !query ||
                // Continua a instrução iniciada nas linhas anteriores: item.question.toLowerCase().includes(query) ||
                item.question.toLowerCase().includes(query) ||
                // Continua a instrução iniciada nas linhas anteriores: item.answer.toLowerCase().includes(query);
                item.answer.toLowerCase().includes(query);

            // Devolve o resultado desta função: return matchesCategory && matchesQuery;
            return matchesCategory && matchesQuery;
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [searchQuery, selectedCategory]);
    }, [searchQuery, selectedCategory]);

    // Alterna a expansão da sanfona de uma pergunta específica
    // Declara ou atualiza os dados usados por este trecho: const toggleFaq = (id) => {
    const toggleFaq = (id) => {
        // Continua a instrução iniciada nas linhas anteriores: setExpandedFaqId((current) => (current === id ? null : id));
        setExpandedFaqId((current) => (current === id ? null : id));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Registra a avaliação do usuário sobre a resposta (Sim ou Não)
    // Declara ou atualiza os dados usados por este trecho: const handleFeedback = (id, isHelpful) => {
    const handleFeedback = (id, isHelpful) => {
        // Continua a instrução iniciada nas linhas anteriores: setHelpfulFeedback((prev) => ({
        setHelpfulFeedback((prev) => ({
            // Continua a instrução iniciada nas linhas anteriores: ...prev,
            ...prev,
            // Abre ou continua uma estrutura de dados ou chamada: [id]: isHelpful,
            [id]: isHelpful,
        // Fecha a estrutura aberta nas linhas anteriores.
        }));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Dispara a abertura do aplicativo de e-mail nativo pré-preenchido
    // Declara ou atualiza os dados usados por este trecho: const openEmail = async (subject = 'Suporte Mova App', body = '') => {
    const openEmail = async (subject = 'Suporte Mova App', body = '') => {
        // Monta o URI mailto devidamente codificado
        // Declara ou atualiza os dados usados por este trecho: const emailUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}${
        const emailUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}${
            body ? `&body=${encodeURIComponent(body)}` : ''
        }`;

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Verifica se o dispositivo possui um cliente de e-mail compatível
            // Declara ou atualiza os dados usados por este trecho: const canOpen = await Linking.canOpenURL(emailUrl);
            const canOpen = await Linking.canOpenURL(emailUrl);
            // Controla este caminho condicional: if (canOpen) {
            if (canOpen) {
                // Abre o cliente de e-mail
                // Aguarda a conclusão da operação assíncrona: await Linking.openURL(emailUrl);
                await Linking.openURL(emailUrl);
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Alerta com o endereço de e-mail copiado/visível caso não consiga abrir diretamente
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                Alert.alert(
                    // Continua a instrução iniciada nas linhas anteriores: 'E-mail de Suporte',
                    'E-mail de Suporte',
                    // Continua a instrução iniciada nas linhas anteriores: `Envie sua mensagem para nosso e-mail oficial:\n\n${SUPPORT_EMAIL}`,
                    `Envie sua mensagem para nosso e-mail oficial:\n\n${SUPPORT_EMAIL}`,
                // Fecha a estrutura aberta nas linhas anteriores.
                );
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Fallback de alerta em caso de exceção no Linking
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'E-mail de Suporte',
                'E-mail de Suporte',
                // Continua a instrução iniciada nas linhas anteriores: `Envie sua mensagem para nosso e-mail oficial:\n\n${SUPPORT_EMAIL}`,
                `Envie sua mensagem para nosso e-mail oficial:\n\n${SUPPORT_EMAIL}`,
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Valida e encaminha a mensagem escrita no modal para o e-mail do suporte
    // Declara ou atualiza os dados usados por este trecho: const handleSendMessage = () => {
    const handleSendMessage = () => {
        // Bloqueia envio se a mensagem estiver vazia
        // Controla este caminho condicional: if (!messageBody.trim()) {
        if (!messageBody.trim()) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Mensagem vazia', 'Por favor, descreva sua dúvida ou relato antes de enviar.');
            Alert.alert('Mensagem vazia', 'Por favor, descreva sua dúvida ou relato antes de enviar.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Ativa o estado de carregamento
        // Continua a instrução iniciada nas linhas anteriores: setIsSending(true);
        setIsSending(true);
        // Continua a instrução iniciada nas linhas anteriores: setTimeout(() => {
        setTimeout(() => {
            // Finaliza o carregamento simulado
            // Continua a instrução iniciada nas linhas anteriores: setIsSending(false);
            setIsSending(false);
            // Declara ou atualiza os dados usados por este trecho: const currentBody = messageBody;
            const currentBody = messageBody;
            // Declara ou atualiza os dados usados por este trecho: const currentSubj = `[Suporte Mova] ${messageSubject}`;
            const currentSubj = `[Suporte Mova] ${messageSubject}`;
            // Fecha o modal e limpa o texto
            // Continua a instrução iniciada nas linhas anteriores: setIsMessageModalOpen(false);
            setIsMessageModalOpen(false);
            // Continua a instrução iniciada nas linhas anteriores: setMessageBody('');
            setMessageBody('');

            // Pergunta ao usuário se deseja abrir o app de e-mail para confirmar o envio
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'Mensagem pronta',
                'Mensagem pronta',
                // Continua a instrução iniciada nas linhas anteriores: `Deseja abrir seu aplicativo de e-mail para enviar agora para ${SUPPORT_EMAIL}?`,
                `Deseja abrir seu aplicativo de e-mail para enviar agora para ${SUPPORT_EMAIL}?`,
                // Abre ou continua uma estrutura de dados ou chamada: [
                [
                    // Abre ou continua uma estrutura de dados ou chamada: {
                    {
                        // Continua a instrução iniciada nas linhas anteriores: text: 'Concluído',
                        text: 'Concluído',
                        // Continua a instrução iniciada nas linhas anteriores: style: 'cancel',
                        style: 'cancel',
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                    // Abre ou continua uma estrutura de dados ou chamada: {
                    {
                        // Continua a instrução iniciada nas linhas anteriores: text: 'Abrir E-mail',
                        text: 'Abrir E-mail',
                        // Continua a instrução iniciada nas linhas anteriores: onPress: () => openEmail(currentSubj, currentBody),
                        onPress: () => openEmail(currentSubj, currentBody),
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                ],
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Continua a instrução iniciada nas linhas anteriores: }, 400);
        }, 400);
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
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
                            // Insere este elemento na interface: <TouchableOpacity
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
                            // Declara ou atualiza os dados usados por este trecho: const isSelected = selectedCategory === cat.id;
                            const isSelected = selectedCategory === cat.id;
                            // Devolve o resultado desta função: return (
                            return (
                                // Insere este elemento na interface: <TouchableOpacity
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
                            // Fecha a estrutura aberta nas linhas anteriores.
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
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    /* Lista sanfonada de FAQs */
                    <View style={styles.faqList}>
                        {filteredFaqs.map((faq) => {
                            // Verifica se este item está aberto
                            // Declara ou atualiza os dados usados por este trecho: const isExpanded = expandedFaqId === faq.id;
                            const isExpanded = expandedFaqId === faq.id;
                            // Avaliação atual deste item (true, false ou undefined)
                            // Declara ou atualiza os dados usados por este trecho: const feedback = helpfulFeedback[faq.id];
                            const feedback = helpfulFeedback[faq.id];

                            // Devolve o resultado desta função: return (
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
                            // Fecha a estrutura aberta nas linhas anteriores.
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
                                // Declara ou atualiza os dados usados por este trecho: const isSubjSelected = messageSubject === subj;
                                const isSubjSelected = messageSubject === subj;
                                // Devolve o resultado desta função: return (
                                return (
                                    // Insere este elemento na interface: <TouchableOpacity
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
                                // Fecha a estrutura aberta nas linhas anteriores.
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
                                // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" size="small" />
                                <ActivityIndicator color="#FFFFFF" size="small" />
                            // Continua a instrução iniciada nas linhas anteriores: ) : (
                            ) : (
                                <Text style={styles.modalSubmitText}>Enviar Solicitação</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Folha de estilos da tela AjudaSuporte
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Contêiner principal da tela
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6F9FD',
        backgroundColor: '#F6F9FD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento do conteúdo com rolagem
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 40,
        paddingBottom: 40,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 10,
        paddingTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de destaque inicial
    // Continua a instrução iniciada nas linhas anteriores: heroCard: {
    heroCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
        // Continua a instrução iniciada nas linhas anteriores: padding: 18,
        padding: 18,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#64748B',
        shadowColor: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 2 },
        shadowOffset: { width: 0, height: 2 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.05,
        shadowOpacity: 0.05,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 6,
        shadowRadius: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Emblema superior do cartão de boas-vindas
    // Continua a instrução iniciada nas linhas anteriores: heroBadge: {
    heroBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-start',
        alignSelf: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EBF3FF',
        backgroundColor: '#EBF3FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 5,
        paddingVertical: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do emblema do hero
    // Continua a instrução iniciada nas linhas anteriores: heroBadgeText: {
    heroBadgeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título principal do cartão hero
    // Continua a instrução iniciada nas linhas anteriores: heroTitle: {
    heroTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 22,
        fontSize: 22,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.4,
        letterSpacing: -0.4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo do cartão hero
    // Continua a instrução iniciada nas linhas anteriores: heroSubtitle: {
    heroSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 18,
        lineHeight: 18,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 6,
        marginTop: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Barra de busca
    // Continua a instrução iniciada nas linhas anteriores: searchBar: {
    searchBar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 16,
        marginTop: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 8,
        paddingVertical: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Campo de entrada da pesquisa
    // Continua a instrução iniciada nas linhas anteriores: searchInput: {
    searchInput: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 8,
        marginLeft: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 4,
        paddingVertical: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner dos botões de categoria
    // Continua a instrução iniciada nas linhas anteriores: categoriesContainer: {
    categoriesContainer: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 20,
        marginBottom: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rolagem horizontal das categorias
    // Continua a instrução iniciada nas linhas anteriores: categoriesScroll: {
    categoriesScroll: {
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingRight: 10,
        paddingRight: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de categoria inativa
    // Continua a instrução iniciada nas linhas anteriores: categoryPill: {
    categoryPill: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 7,
        paddingVertical: 7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de categoria ativa
    // Continua a instrução iniciada nas linhas anteriores: categoryPillActive: {
    categoryPillActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#0058BC',
        borderColor: '#0058BC',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da categoria inativa
    // Continua a instrução iniciada nas linhas anteriores: categoryText: {
    categoryText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da categoria ativa
    // Continua a instrução iniciada nas linhas anteriores: categoryTextActive: {
    categoryTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de cabeçalho da seção com título e contagem
    // Continua a instrução iniciada nas linhas anteriores: sectionHeaderRow: {
    sectionHeaderRow: {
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
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 17,
        fontSize: 17,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.2,
        letterSpacing: -0.2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo da seção
    // Continua a instrução iniciada nas linhas anteriores: sectionSubtitle: {
    sectionSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do contador de perguntas
    // Continua a instrução iniciada nas linhas anteriores: faqCountText: {
    faqCountText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '500',
        fontWeight: '500',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner de estado vazio quando nenhuma FAQ corresponde
    // Continua a instrução iniciada nas linhas anteriores: emptyContainer: {
    emptyContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: padding: 28,
        padding: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título de estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptyTitle: {
    emptyTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 12,
        marginTop: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo de estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptySubtitle: {
    emptySubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento entre os itens de FAQ
    // Continua a instrução iniciada nas linhas anteriores: faqList: {
    faqList: {
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de FAQ individual
    // Continua a instrução iniciada nas linhas anteriores: faqCard: {
    faqCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho da FAQ clicável
    // Continua a instrução iniciada nas linhas anteriores: faqHeader: {
    faqHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 14,
        paddingVertical: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Lado esquerdo do cabeçalho da FAQ
    // Continua a instrução iniciada nas linhas anteriores: faqHeaderLeft: {
    faqHeaderLeft: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 10,
        marginRight: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo com o ícone de dúvida
    // Continua a instrução iniciada nas linhas anteriores: faqIconCircle: {
    faqIconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: height: 32,
        height: 32,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 12,
        marginRight: 12,
        // Continua a instrução iniciada nas linhas anteriores: width: 32,
        width: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo do ícone ativo quando aberto
    // Continua a instrução iniciada nas linhas anteriores: faqIconCircleActive: {
    faqIconCircleActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF2FF',
        backgroundColor: '#EAF2FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da pergunta da FAQ
    // Continua a instrução iniciada nas linhas anteriores: faqQuestionText: {
    faqQuestionText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1E293B',
        color: '#1E293B',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 19,
        lineHeight: 19,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner da resposta expandida
    // Continua a instrução iniciada nas linhas anteriores: faqAnswerContainer: {
    faqAnswerContainer: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 14,
        paddingBottom: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Divisor visual entre pergunta e resposta
    // Continua a instrução iniciada nas linhas anteriores: faqDivider: {
    faqDivider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: height: 1,
        height: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da resposta da FAQ
    // Continua a instrução iniciada nas linhas anteriores: faqAnswerText: {
    faqAnswerText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13.5,
        fontSize: 13.5,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 20,
        lineHeight: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de feedback
    // Continua a instrução iniciada nas linhas anteriores: feedbackRow: {
    feedbackRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 10,
        paddingTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo da pergunta de feedback
    // Continua a instrução iniciada nas linhas anteriores: feedbackLabel: {
    feedbackLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botões de feedback Sim/Não
    // Continua a instrução iniciada nas linhas anteriores: feedbackButtons: {
    feedbackButtons: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Estilo base do botão de feedback
    // Continua a instrução iniciada nas linhas anteriores: feedbackBtn: {
    feedbackBtn: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 4,
        gap: 4,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 4,
        paddingVertical: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão Sim ativo
    // Continua a instrução iniciada nas linhas anteriores: feedbackBtnActiveYes: {
    feedbackBtnActiveYes: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F8F0',
        backgroundColor: '#E8F8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#009766',
        borderColor: '#009766',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão Não ativo
    // Continua a instrução iniciada nas linhas anteriores: feedbackBtnActiveNo: {
    feedbackBtnActiveNo: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFF2F2',
        backgroundColor: '#FFF2F2',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#BA1A1A',
        borderColor: '#BA1A1A',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto base do botão de feedback
    // Continua a instrução iniciada nas linhas anteriores: feedbackBtnText: {
    feedbackBtnText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão Sim ativo
    // Continua a instrução iniciada nas linhas anteriores: feedbackBtnTextActiveYes: {
    feedbackBtnTextActiveYes: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#009766',
        color: '#009766',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão Não ativo
    // Continua a instrução iniciada nas linhas anteriores: feedbackBtnTextActiveNo: {
    feedbackBtnTextActiveNo: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#BA1A1A',
        color: '#BA1A1A',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Lista de cartões de contato
    // Continua a instrução iniciada nas linhas anteriores: contactList: {
    contactList: {
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de contato individual
    // Continua a instrução iniciada nas linhas anteriores: contactCard: {
    contactCard: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 13,
        paddingVertical: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Borda destacada para o cartão de e-mail
    // Continua a instrução iniciada nas linhas anteriores: contactCardEmail: {
    contactCardEmail: {
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#B8D3F8',
        borderColor: '#B8D3F8',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Fundo do ícone de contato
    // Continua a instrução iniciada nas linhas anteriores: contactIconBg: {
    contactIconBg: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 12,
        marginRight: 12,
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Informações textuais do canal de contato
    // Continua a instrução iniciada nas linhas anteriores: contactInfo: {
    contactInfo: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha do título do contato e status
    // Continua a instrução iniciada nas linhas anteriores: contactTitleRow: {
    contactTitleRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do canal de contato
    // Continua a instrução iniciada nas linhas anteriores: contactTitle: {
    contactTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14.5,
        fontSize: 14.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Badge indicando canal ativo
    // Continua a instrução iniciada nas linhas anteriores: onlineBadge: {
    onlineBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F8F0',
        backgroundColor: '#E8F8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 4,
        gap: 4,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 6,
        paddingHorizontal: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 2,
        paddingVertical: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ponto verde indicador de status online
    // Continua a instrução iniciada nas linhas anteriores: onlineDot: {
    onlineDot: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#00A859',
        backgroundColor: '#00A859',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 3,
        borderRadius: 3,
        // Continua a instrução iniciada nas linhas anteriores: height: 6,
        height: 6,
        // Continua a instrução iniciada nas linhas anteriores: width: 6,
        width: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da badge de status ativo
    // Continua a instrução iniciada nas linhas anteriores: onlineText: {
    onlineText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#00A859',
        color: '#00A859',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto em destaque com o e-mail oficial
    // Continua a instrução iniciada nas linhas anteriores: contactEmailText: {
    contactEmailText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13.5,
        fontSize: 13.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Descrição informativa do canal de contato
    // Continua a instrução iniciada nas linhas anteriores: contactDescription: {
    contactDescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11.5,
        fontSize: 11.5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Banner para redação de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBanner: {
    messageBanner: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D8E5F7',
        borderColor: '#D8E5F7',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.5,
        borderWidth: 1.5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 26,
        marginTop: 26,
        // Continua a instrução iniciada nas linhas anteriores: padding: 16,
        padding: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Conteúdo superior do banner de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBannerContent: {
    messageBannerContent: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-start',
        alignItems: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 12,
        gap: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Ícone do banner de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBannerIcon: {
    messageBannerIcon: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF2FF',
        backgroundColor: '#EAF2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 38,
        height: 38,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 38,
        width: 38,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do banner de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBannerTitle: {
    messageBannerTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14.5,
        fontSize: 14.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo do banner de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBannerSubtitle: {
    messageBannerSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 16,
        lineHeight: 16,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 2,
        marginTop: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de ação do banner de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBannerButton: {
    messageBannerButton: {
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
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de mensagem
    // Continua a instrução iniciada nas linhas anteriores: messageBannerButtonText: {
    messageBannerButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Camada escurecida sobre a qual o modal se sobrepõe
    // Continua a instrução iniciada nas linhas anteriores: modalOverlay: {
    modalOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(15, 23, 42, 0.55)',
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: padding: 18,
        padding: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Conteúdo do modal
    // Continua a instrução iniciada nas linhas anteriores: modalContent: {
    modalContent: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 420,
        maxWidth: 420,
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho do modal com botão de fechar
    // Continua a instrução iniciada nas linhas anteriores: modalHeader: {
    modalHeader: {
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
    // Título do modal
    // Continua a instrução iniciada nas linhas anteriores: modalTitle: {
    modalTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 17,
        fontSize: 17,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto indicando o destinatário no modal
    // Continua a instrução iniciada nas linhas anteriores: modalRecipient: {
    modalRecipient: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Destaque do e-mail destinatário
    // Continua a instrução iniciada nas linhas anteriores: modalRecipientHighlight: {
    modalRecipientHighlight: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo dos campos do modal
    // Continua a instrução iniciada nas linhas anteriores: modalLabel: {
    modalLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#334155',
        color: '#334155',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 8,
        marginBottom: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha com botões de seleção de assunto
    // Continua a instrução iniciada nas linhas anteriores: subjectRow: {
    subjectRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: flexWrap: 'wrap',
        flexWrap: 'wrap',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de assunto inativa
    // Continua a instrução iniciada nas linhas anteriores: subjectPill: {
    subjectPill: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 6,
        paddingVertical: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de assunto selecionada
    // Continua a instrução iniciada nas linhas anteriores: subjectPillActive: {
    subjectPillActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF2FF',
        backgroundColor: '#EAF2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#0058BC',
        borderColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da pílula de assunto inativa
    // Continua a instrução iniciada nas linhas anteriores: subjectText: {
    subjectText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da pílula de assunto ativa
    // Continua a instrução iniciada nas linhas anteriores: subjectTextActive: {
    subjectTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Área de texto com rolagem interna para digitação do corpo do e-mail
    // Continua a instrução iniciada nas linhas anteriores: modalTextArea: {
    modalTextArea: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F8FAFC',
        backgroundColor: '#F8FAFC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13.5,
        fontSize: 13.5,
        // Continua a instrução iniciada nas linhas anteriores: height: 100,
        height: 100,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 18,
        marginBottom: 18,
        // Continua a instrução iniciada nas linhas anteriores: padding: 12,
        padding: 12,
        // Continua a instrução iniciada nas linhas anteriores: textAlignVertical: 'top',
        textAlignVertical: 'top',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de envio no rodapé do modal
    // Continua a instrução iniciada nas linhas anteriores: modalSubmitButton: {
    modalSubmitButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de envio do modal
    // Continua a instrução iniciada nas linhas anteriores: modalSubmitText: {
    modalSubmitText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
