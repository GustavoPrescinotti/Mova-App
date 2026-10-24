import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones vetoriais das bibliotecas Feather e MaterialCommunityIcons do Expo
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Hook para escutar o foco da tela vindo do React Navigation
import { useFocusEffect } from '@react-navigation/native';
// Importação de hooks essenciais do React
import React, { useCallback, useMemo, useState } from 'react';
// Importação de componentes visuais do React Native
import {
    ActivityIndicator,
    Modal,
    Pressable,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Componente de área segura para lidar com margens de dispositivos modernos
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente que renderiza a logomarca do app
import AppLogo from '../components/AppLogo/AppLogo';
import VideoTutorial from '../components/VideoTutorial/VideoTutorial';
// Menu de navegação inferior voltado para o perfil de Fisioterapeuta
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Serviço assíncrono para listagem dos exercícios cadastrados
import { listExercises } from '../services/fisioterapeuta/exercicios';

// Lista de filtros rápidos por articulação disponíveis na barra horizontal
const JOINT_FILTERS = [
    'Todos',
    'Joelho',
    'Ombro',
    'Coluna',
    'Quadril',
    'Cotovelo',
    'Tornozelo',
];

const VIDEO_FILTERS = [
    { id: 'todos', label: 'Todos' },
    { id: 'com_video', label: 'Com vídeo', icon: 'video' },
    { id: 'sem_video', label: 'Sem vídeo', icon: 'video-off' },
];

// Dicionário de temas visuais (ícone, cor e fundo) mapeados para cada articulação corporal
const JOINT_THEMES = {
    joelho: { icon: 'human-handsup', color: '#0058BC', bg: '#E8F2FF' },
    ombro: { icon: 'arm-flex-outline', color: '#00875A', bg: '#E8F8F0' },
    coluna: { icon: 'human', color: '#7C3AED', bg: '#F3E8FF' },
    quadril: { icon: 'run-fast', color: '#D97706', bg: '#FEF3C7' },
    cotovelo: { icon: 'arm-flex', color: '#EA580C', bg: '#FFEDD5' },
    tornozelo: { icon: 'walk', color: '#0284C7', bg: '#E0F2FE' },
    padrao: { icon: 'dumbbell', color: '#0058BC', bg: '#E8F2FF' },
};

// Função auxiliar que recupera as propriedades visuais da articulação informada
function getJointTheme(jointName = '') {
    // Normaliza o nome da articulação para letras minúsculas sem espaços
    const key = String(jointName || '').toLowerCase().trim();
    // Retorna o tema correspondente ou o tema padrão caso não exista na tabela
    return JOINT_THEMES[key] || JOINT_THEMES.padrao;
}

// Mapeia o modelo de dados de exercício retornado pelo backend para o formato de exibição da UI
function mapExercise(exercise) {
    // Obtém as configurações visuais da articulação
    const jointTheme = getJointTheme(exercise.articulacao);

    // Retorna o objeto formatado com fallbacks seguros
    return {
        id: exercise.id_exercicio,
        name: exercise.nome || 'Exercício sem nome',
        observationPoint: exercise.articulacao || 'Geral',
        category: exercise.articulacao || 'Geral',
        initialAngle: exercise.angulo_inicial,
        numeroArticulacao: exercise.numero_articulacao,
        parametrosVisao: exercise.parametros_visao || {},
        angle: `${exercise.angulo_final ?? 180}°`,
        tolerance: `±${exercise.tolerancia ?? 15}°`,
        description: exercise.orientacao || '',
        series: exercise.series || 3,
        repetitions: exercise.repeticoes || 12,
        duration: exercise.tempo ? `${exercise.tempo} min` : null,
        icon: jointTheme.icon,
        iconColor: jointTheme.color,
        iconBackground: jointTheme.bg,
        videoAvailable: exercise.video_disponivel === true,
    };
}

// Componente principal da tela de catálogo de exercícios do fisioterapeuta
export default function ExerciciosFisioterapeuta({ navigation }) {
    // Estado do termo de pesquisa digitado
    const [searchText, setSearchText] = useState('');
    // Estado da articulação selecionada no filtro em carrossel
    const [selectedJoint, setSelectedJoint] = useState('Todos');
    // Estado do filtro por disponibilidade de vídeo demonstrativo
    const [selectedVideoFilter, setSelectedVideoFilter] = useState('todos');
    // Exercício cujo vídeo está sendo visualizado no modal
    const [previewExercise, setPreviewExercise] = useState(null);
    // Lista completa de exercícios obtida do servidor
    const [exercises, setExercises] = useState([]);
    // Estado de carregamento inicial
    const [isLoading, setIsLoading] = useState(true);
    // Estado de atualização do gesto de puxar para atualizar (pull-to-refresh)
    const [refreshing, setRefreshing] = useState(false);
    // Mensagem de erro em caso de falha de conexão ou API
    const [errorMessage, setErrorMessage] = useState('');

    // Função de carregamento dos exercícios cadastrados
    const loadExercises = useCallback(async ({ refresh = false } = {}) => {
        // Define o estado de carregamento adequado
        if (refresh) setRefreshing(true);
        else setIsLoading(true);

        try {
            // Executa a chamada à API de exercícios
            const response = await listExercises();
            // Mapeia os dados recebidos e atualiza o estado
            setExercises((response || []).map(mapExercise));
            // Limpa o erro se tiver sucesso
            setErrorMessage('');
        } catch (error) {
            // Define a mensagem descritiva de erro
            setErrorMessage(error.message || 'Não foi possível carregar os exercícios.');
        } finally {
            // Finaliza os estados de carregamento
            setIsLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Recarrega os exercícios toda vez que a tela entra em foco
    useFocusEffect(
        useCallback(() => {
            loadExercises();
        }, [loadExercises]),
    );

    // Filtra a lista de exercícios por busca textual e articulação selecionada
    const filteredExercises = useMemo(() => {
        // Normaliza o texto de busca
        const query = searchText.trim().toLowerCase();

        return exercises.filter((item) => {
            // Checa compatibilidade com a articulação filtrada
            const matchesJoint =
                selectedJoint === 'Todos' ||
                item.observationPoint.toLowerCase().includes(selectedJoint.toLowerCase());

            // Checa compatibilidade com o termo de busca em múltiplos campos
            const matchesQuery =
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.observationPoint.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query);

            const matchesVideo =
                selectedVideoFilter === 'todos' ||
                (selectedVideoFilter === 'com_video'
                    ? item.videoAvailable
                    : !item.videoAvailable);

            return matchesJoint && matchesQuery && matchesVideo;
        });
    }, [exercises, searchText, selectedJoint, selectedVideoFilter]);

    // Calcula estatísticas rápidas consolidadas sobre os exercícios
    const stats = useMemo(() => {
        // Total de exercícios cadastrados
        const total = exercises.length;
        // Quantidade de articulações distintas presentes nos exercícios
        const distinctJoints = new Set(
            exercises.map((e) => e.observationPoint).filter(Boolean),
        ).size;
        const videos = exercises.filter((exercise) => exercise.videoAvailable).length;
        return {
            total,
            joints: distinctJoints || (total > 0 ? 1 : 0),
            videos,
        };
    }, [exercises]);

    return (
        // Contêiner principal com área segura
        <SafeAreaView edges={['top']} style={styles.container}>
            {/* Configuração da barra de status */}
            <StatusBar backgroundColor="#F6FAFD" barStyle="dark-content" />

            {/* Cabeçalho do profissional de saúde */}
            <ProfessionalHeader navigation={navigation} />

            {/* Conteúdo rolável com controle de pull-to-refresh */}
            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                refreshControl={(
                    <RefreshControl
                        colors={['#0058BC']}
                        onRefresh={() => loadExercises({ refresh: true })}
                        refreshing={refreshing}
                        tintColor="#0058BC"
                    />
                )}
                showsVerticalScrollIndicator={false}
            >
                {/* Linha com Título e Subtítulo da tela */}
                <View style={styles.titleRow}>
                    <View style={styles.titleCopy}>
                        <Text style={styles.screenTitle}>Catálogo de Exercícios</Text>
                        <Text style={styles.screenSubtitle}>
                            Biblioteca com vídeos, instruções e parâmetros de execução
                        </Text>
                    </View>
                    <TouchableOpacity
                        accessibilityLabel="Cadastrar novo exercício"
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('CadastrarExercicio')}
                        style={styles.newButtonHeader}
                    >
                        <Feather color="#FFFFFF" name="plus" size={15} />
                        <Text style={styles.newButtonHeaderText}>Novo</Text>
                    </TouchableOpacity>
                </View>

                {/* Métricas e estatísticas rápidas em 3 cartões */}
                <View style={styles.statsRow}>
                    {/* Cartão de Total de Exercícios */}
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBadge, { backgroundColor: '#E8F2FF' }]}>
                            <Feather color="#0058BC" name="activity" size={18} />
                        </View>
                        <View>
                            <Text style={styles.statNumber}>{stats.total}</Text>
                            <Text style={styles.statLabel}>Exercícios</Text>
                        </View>
                    </View>

                    {/* Cartão de Articulações Distintas */}
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBadge, { backgroundColor: '#E8F8F0' }]}>
                            <MaterialCommunityIcons color="#00875A" name="human-handsup" size={20} />
                        </View>
                        <View>
                            <Text style={styles.statNumber}>{stats.joints}</Text>
                            <Text style={styles.statLabel}>Articulações</Text>
                        </View>
                    </View>

                    {/* Cartão de Exercícios com Vídeo */}
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBadge, { backgroundColor: '#FEF3C7' }]}>
                            <Feather color="#D97706" name="video" size={18} />
                        </View>
                        <View>
                            <Text style={styles.statNumber}>{stats.videos}</Text>
                            <Text style={styles.statLabel}>Com vídeo</Text>
                        </View>
                    </View>
                </View>

                {/* Barra de pesquisa de exercícios */}
                <View style={styles.searchBar}>
                    <Feather color="#64748B" name="search" size={18} />
                    <TextInput
                        clearButtonMode="while-editing"
                        onChangeText={setSearchText}
                        placeholder="Buscar por nome, orientação ou articulação..."
                        placeholderTextColor="#94A3B8"
                        style={styles.searchInput}
                        value={searchText}
                    />
                    {/* Botão de limpar busca quando houver texto digitado */}
                    {searchText.length > 0 && (
                        <TouchableOpacity
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            onPress={() => setSearchText('')}
                        >
                            <Feather color="#64748B" name="x-circle" size={16} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Carrossel horizontal de filtros por articulação */}
                <ScrollView
                    contentContainerStyle={styles.filterScroll}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                >
                    {JOINT_FILTERS.map((joint) => {
                        // Verifica se este filtro é o selecionado
                        const isSelected = selectedJoint === joint;
                        return (
                            <TouchableOpacity
                                key={joint}
                                activeOpacity={0.8}
                                onPress={() => setSelectedJoint(joint)}
                                style={[
                                    styles.filterChip,
                                    isSelected && styles.filterChipActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.filterChipText,
                                        isSelected && styles.filterChipTextActive,
                                    ]}
                                >
                                    {joint}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* Filtro rápido pela disponibilidade de vídeo demonstrativo */}
                <View style={styles.videoFilterSection}>
                    <Text style={styles.videoFilterLabel}>Vídeo demonstrativo</Text>
                    <View style={styles.videoFilterRow}>
                        {VIDEO_FILTERS.map((filter) => {
                            const isSelected = selectedVideoFilter === filter.id;
                            return (
                                <TouchableOpacity
                                    key={filter.id}
                                    activeOpacity={0.8}
                                    onPress={() => setSelectedVideoFilter(filter.id)}
                                    style={[
                                        styles.videoFilterChip,
                                        isSelected && styles.videoFilterChipActive,
                                    ]}
                                >
                                    {filter.icon ? (
                                        <Feather
                                            color={isSelected ? '#FFFFFF' : '#475569'}
                                            name={filter.icon}
                                            size={13}
                                        />
                                    ) : null}
                                    <Text
                                        style={[
                                            styles.videoFilterChipText,
                                            isSelected && styles.videoFilterChipTextActive,
                                        ]}
                                    >
                                        {filter.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Cabeçalho da listagem com contador de itens */}
                <View style={styles.listHeader}>
                    <Text style={styles.listHeaderTitle}>Exercícios Cadastrados</Text>
                    <Text style={styles.listCount}>
                        {filteredExercises.length} {filteredExercises.length === 1 ? 'item' : 'itens'}
                    </Text>
                </View>

                {/* Spinner exibido durante o carregamento inicial */}
                {isLoading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator color="#0058BC" size="small" />
                        <Text style={styles.loadingText}>Carregando catálogo...</Text>
                    </View>
                )}

                {/* Banner de erro com opção de tentar novamente */}
                {errorMessage ? (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => loadExercises()}
                        style={styles.errorBanner}
                    >
                        <Feather color="#B42318" name="alert-circle" size={16} />
                        <Text style={styles.errorText}>{errorMessage}</Text>
                        <Feather color="#B42318" name="refresh-cw" size={14} />
                    </TouchableOpacity>
                ) : null}

                {/* Estado vazio quando não houver exercícios filtrados */}
                {!isLoading && filteredExercises.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <View style={styles.emptyIconCircle}>
                            <Feather color="#94A3B8" name="folder" size={32} />
                        </View>
                        <Text style={styles.emptyTitle}>Nenhum exercício encontrado</Text>
                        <Text style={styles.emptySubtitle}>
                            {searchText || selectedJoint !== 'Todos' || selectedVideoFilter !== 'todos'
                                ? 'Tente ajustar os filtros ou a busca digitada.'
                                : 'Cadastre seu primeiro exercício para começar.'}
                        </Text>
                        {/* Botão de ação para cadastrar o primeiro exercício */}
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => navigation.navigate('CadastrarExercicio')}
                            style={styles.emptyButton}
                        >
                            <Feather color="#FFFFFF" name="plus" size={16} />
                            <Text style={styles.emptyButtonText}>Cadastrar Exercício</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    /* Lista renderizada com os cartões de exercício */
                    <View style={styles.exerciseList}>
                        {filteredExercises.map((exercise) => (
                            <ExerciseCard
                                key={exercise.id}
                                exercise={exercise}
                                onPress={() => navigation.navigate('EditarExercicio', { exercise })}
                                onPreview={() => setPreviewExercise(exercise)}
                            />
                        ))}
                    </View>
                )}
            </ScrollView>

            <Modal
                animationType="fade"
                onRequestClose={() => setPreviewExercise(null)}
                transparent
                visible={Boolean(previewExercise)}
            >
                <Pressable
                    accessibilityLabel="Fechar prévia do vídeo"
                    onPress={() => setPreviewExercise(null)}
                    style={styles.modalOverlay}
                >
                    <Pressable onPress={(event) => event.stopPropagation()} style={styles.modalCard}>
                        <View style={styles.modalHeader}>
                            <View style={styles.modalTitleCopy}>
                                <Text numberOfLines={2} style={styles.modalTitle}>
                                    {previewExercise?.name}
                                </Text>
                                <Text style={styles.modalSubtitle}>Vídeo demonstrativo do exercício</Text>
                            </View>
                            <TouchableOpacity
                                accessibilityLabel="Fechar"
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                onPress={() => setPreviewExercise(null)}
                                style={styles.modalCloseButton}
                            >
                                <Feather color="#475569" name="x" size={20} />
                            </TouchableOpacity>
                        </View>

                        {previewExercise ? (
                            <VideoTutorial
                                caminho={`/exercicios/${previewExercise.id}/video-tutorial`}
                            />
                        ) : null}

                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => {
                                const exercise = previewExercise;
                                setPreviewExercise(null);
                                navigation.navigate('EditarExercicio', { exercise });
                            }}
                            style={styles.modalEditButton}
                        >
                            <Feather color="#FFFFFF" name="edit-2" size={15} />
                            <Text style={styles.modalEditButtonText}>Editar exercício</Text>
                        </TouchableOpacity>
                    </Pressable>
                </Pressable>
            </Modal>

            {/* Botão Flutuante (FAB) para cadastrar novo exercício */}
            <TouchableOpacity
                accessibilityLabel="Cadastrar novo exercício"
                activeOpacity={0.88}
                onPress={() => navigation.navigate('CadastrarExercicio')}
                style={styles.floatingButton}
            >
                <Feather color="#FFFFFF" name="plus" size={26} />
            </TouchableOpacity>

            {/* Menu inferior persistente com a aba Exercicios selecionada */}
            <MenuFisioterapeuta activeTab="Exercicios" navigation={navigation} />
        </SafeAreaView>
    );
}

// Cabeçalho da tela do profissional com perfil, logo e sino
function ProfessionalHeader({ navigation }) {
    return (
        <View style={styles.header}>
            {/* Atalho para o perfil do fisioterapeuta */}
            <TouchableOpacity
                accessibilityLabel="Abrir perfil"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Perfil', { isFisioterapeuta: true })}
                style={styles.profileButton}
            >
                <Feather color="#075FC5" name="user" size={20} />
            </TouchableOpacity>
            {/* Logo centralizada */}
            <AppLogo style={styles.logo} />
            {/* Atalho para notificações */}
            <TouchableOpacity
                accessibilityLabel="Notificações"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Notificacoes')}
                style={styles.bellButton}
            >
                <Feather color="#075FC5" name="bell" size={20} />
            </TouchableOpacity>
        </View>
    );
}

// Componente de cartão visual individual que exibe o exercício cadastrado
function ExerciseCard({ exercise, onPress, onPreview }) {
    return (
        <TouchableOpacity
            activeOpacity={0.88}
            onPress={onPress}
            style={styles.card}
        >
            {/* Caixa colorida com o ícone temático da articulação */}
            <View
                style={[
                    styles.cardIconBox,
                    { backgroundColor: exercise.iconBackground },
                ]}
            >
                <MaterialCommunityIcons
                    color={exercise.iconColor}
                    name={exercise.icon}
                    size={26}
                />
            </View>

            {/* Detalhes textuais e etiquetas do exercício */}
            <View style={styles.cardDetails}>
                {/* Linha com o nome do exercício */}
                <View style={styles.cardHeaderRow}>
                    <Text numberOfLines={1} style={styles.cardName}>
                        {exercise.name}
                    </Text>
                    {exercise.videoAvailable ? (
                        <TouchableOpacity
                            accessibilityLabel={`Assistir vídeo de ${exercise.name}`}
                            activeOpacity={0.8}
                            onPress={(event) => {
                                event.stopPropagation();
                                onPreview();
                            }}
                            style={styles.videoBadge}
                        >
                            <Feather color="#087A55" name="play-circle" size={12} />
                            <Text style={styles.videoBadgeText}>Vídeo</Text>
                        </TouchableOpacity>
                    ) : null}
                </View>

                {/* Linha de etiquetas/badges (articulação, séries, ângulo) */}
                <View style={styles.cardBadgesRow}>
                    {/* Badge da articulação */}
                    <View style={styles.jointBadge}>
                        <Text style={styles.jointBadgeText}>
                            {exercise.observationPoint}
                        </Text>
                    </View>

                    {/* Badge de séries e repetições */}
                    <View style={styles.paramBadge}>
                        <Feather color="#64748B" name="repeat" size={11} />
                        <Text style={styles.paramBadgeText}>
                            {exercise.series}x{exercise.repetitions}
                        </Text>
                    </View>

                    {/* Badge de ângulo e tolerância */}
                    {exercise.angle ? (
                        <View style={styles.paramBadge}>
                            <Feather color="#64748B" name="compass" size={11} />
                            <Text style={styles.paramBadgeText}>
                                {exercise.angle} {exercise.tolerance}
                            </Text>
                        </View>
                    ) : null}
                </View>

                {/* Descrição resumida da orientação */}
                {exercise.description ? (
                    <Text numberOfLines={1} style={styles.cardDescription}>
                        {exercise.description}
                    </Text>
                ) : null}
            </View>

            {/* Ícone de lápis de edição à direita */}
            <View style={styles.cardAction}>
                <Feather color="#94A3B8" name="edit-2" size={16} />
            </View>
        </TouchableOpacity>
    );
}

// Folha de estilos da tela de catálogo de exercícios
const styles = StyleSheet.create({
    // Contêiner principal da tela
    container: {
        backgroundColor: '#F6FAFD',
        flex: 1,
    },
    // Barra de cabeçalho superior
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    // Botão de perfil circular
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
    bellButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    // Espaçamento interno do conteúdo rolável
    content: {
        paddingBottom: 96,
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    // Linha de título da página
    titleRow: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    titleCopy: {
        flex: 1,
        paddingRight: 12,
    },
    // Título da página
    screenTitle: {
        color: '#101820',
        fontSize: 24,
        fontWeight: '800',
        letterSpacing: -0.4,
    },
    // Subtítulo descritivo
    screenSubtitle: {
        color: '#64748B',
        fontSize: 12.5,
        marginTop: 3,
    },
    // Botão de novo exercício no cabeçalho
    newButtonHeader: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    // Texto do botão de novo exercício
    newButtonHeaderText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    // Linha com os cartões de estatísticas
    statsRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
    // Cartão individual de estatística
    statCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 12,
        borderWidth: 1,
        flex: 1,
        flexDirection: 'row',
        gap: 8,
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    // Emblema com ícone da estatística
    statIconBadge: {
        alignItems: 'center',
        borderRadius: 10,
        height: 34,
        justifyContent: 'center',
        width: 34,
    },
    // Número da estatística
    statNumber: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
    },
    // Rótulo da estatística
    statLabel: {
        color: '#64748B',
        fontSize: 9.5,
        fontWeight: '600',
    },
    // Barra de busca
    searchBar: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        marginBottom: 14,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    // Campo de entrada de texto da busca
    searchInput: {
        color: '#101820',
        flex: 1,
        fontSize: 13.5,
        marginLeft: 8,
        paddingVertical: 4,
    },
    // Rolagem horizontal dos filtros
    filterScroll: {
        gap: 8,
        marginBottom: 18,
        paddingRight: 10,
    },
    // Pílula de filtro inativa
    filterChip: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 18,
        borderWidth: 1,
        paddingHorizontal: 14,
        paddingVertical: 6,
    },
    // Pílula de filtro ativa
    filterChipActive: {
        backgroundColor: '#0058BC',
        borderColor: '#0058BC',
    },
    // Texto do filtro inativo
    filterChipText: {
        color: '#475569',
        fontSize: 12,
        fontWeight: '600',
    },
    // Texto do filtro ativo
    filterChipTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    videoFilterSection: {
        marginBottom: 18,
        marginTop: -6,
    },
    videoFilterLabel: {
        color: '#64748B',
        fontSize: 11,
        fontWeight: '700',
        marginBottom: 7,
        textTransform: 'uppercase',
    },
    videoFilterRow: {
        flexDirection: 'row',
        gap: 8,
    },
    videoFilterChip: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#D7E0EA',
        borderRadius: 10,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 5,
        paddingHorizontal: 11,
        paddingVertical: 7,
    },
    videoFilterChipActive: {
        backgroundColor: '#087A55',
        borderColor: '#087A55',
    },
    videoFilterChipText: {
        color: '#475569',
        fontSize: 11.5,
        fontWeight: '700',
    },
    videoFilterChipTextActive: {
        color: '#FFFFFF',
    },
    // Cabeçalho da listagem com contador
    listHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    // Título da listagem
    listHeaderTitle: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
    },
    // Contador de itens
    listCount: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    // Espaçamento entre os cartões da lista
    exerciseList: {
        gap: 10,
    },
    // Cartão de exercício
    card: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 14,
        borderWidth: 1,
        flexDirection: 'row',
        padding: 13,
        shadowColor: '#64748B',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 5,
    },
    // Caixa com o ícone temático
    cardIconBox: {
        alignItems: 'center',
        borderRadius: 12,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    // Detalhes textuais do cartão
    cardDetails: {
        flex: 1,
        marginLeft: 12,
        marginRight: 6,
    },
    // Linha do nome do exercício
    cardHeaderRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    // Nome do exercício
    cardName: {
        color: '#101820',
        flex: 1,
        fontSize: 15,
        fontWeight: '700',
    },
    videoBadge: {
        alignItems: 'center',
        backgroundColor: '#E8F8F0',
        borderColor: '#B7E4CF',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 4,
        marginLeft: 8,
        paddingHorizontal: 7,
        paddingVertical: 4,
    },
    videoBadgeText: {
        color: '#087A55',
        fontSize: 10.5,
        fontWeight: '800',
    },
    // Linha de badges/tags
    cardBadgesRow: {
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginTop: 5,
    },
    // Badge da articulação
    jointBadge: {
        backgroundColor: '#EBF3FF',
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    // Texto da badge de articulação
    jointBadgeText: {
        color: '#0058BC',
        fontSize: 10.5,
        fontWeight: '700',
    },
    // Badge de repetições ou parâmetros
    paramBadge: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 6,
        flexDirection: 'row',
        gap: 3,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    // Texto do parâmetro
    paramBadgeText: {
        color: '#475569',
        fontSize: 10.5,
        fontWeight: '600',
    },
    // Texto de descrição/orientação
    cardDescription: {
        color: '#64748B',
        fontSize: 11.5,
        marginTop: 5,
    },
    // Botão de ação do cartão
    cardAction: {
        alignItems: 'center',
        height: 32,
        justifyContent: 'center',
        width: 32,
    },
    // Contêiner do indicador de carregamento
    loadingContainer: {
        alignItems: 'center',
        gap: 8,
        paddingVertical: 28,
    },
    // Texto do indicador de carregamento
    loadingText: {
        color: '#64748B',
        fontSize: 13,
    },
    // Banner de erro
    errorBanner: {
        alignItems: 'center',
        backgroundColor: '#FEF3F2',
        borderColor: '#FECDCA',
        borderRadius: 10,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
        padding: 12,
    },
    // Texto de erro
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 12.5,
    },
    // Contêiner de estado vazio
    emptyContainer: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 16,
        borderWidth: 1,
        padding: 28,
    },
    // Círculo com ícone do estado vazio
    emptyIconCircle: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 28,
        height: 56,
        justifyContent: 'center',
        marginBottom: 12,
        width: 56,
    },
    // Título do estado vazio
    emptyTitle: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
    },
    // Subtítulo do estado vazio
    emptySubtitle: {
        color: '#64748B',
        fontSize: 12.5,
        marginTop: 4,
        textAlign: 'center',
    },
    // Botão de ação do estado vazio
    emptyButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 6,
        marginTop: 16,
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    // Texto do botão de estado vazio
    emptyButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    modalOverlay: {
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    modalCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        maxWidth: 620,
        padding: 18,
        width: '100%',
    },
    modalHeader: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        marginBottom: 14,
    },
    modalTitleCopy: {
        flex: 1,
        paddingRight: 12,
    },
    modalTitle: {
        color: '#101820',
        fontSize: 18,
        fontWeight: '800',
    },
    modalSubtitle: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 3,
    },
    modalCloseButton: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 16,
        height: 32,
        justifyContent: 'center',
        width: 32,
    },
    modalEditButton: {
        alignItems: 'center',
        alignSelf: 'flex-end',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 6,
        marginTop: 14,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    modalEditButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    // Botão de ação flutuante (FAB)
    floatingButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 28,
        bottom: 84,
        elevation: 6,
        height: 56,
        justifyContent: 'center',
        position: 'absolute',
        right: 18,
        shadowColor: '#0058BC',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        width: 56,
    },
});
