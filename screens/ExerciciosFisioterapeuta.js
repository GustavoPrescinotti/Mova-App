// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importação de ícones vetoriais das bibliotecas Feather e MaterialCommunityIcons do Expo
// Importa os módulos ou valores indicados: import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Hook para escutar o foco da tela vindo do React Navigation
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importação de hooks essenciais do React
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importação de componentes visuais do React Native
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Modal,
    Modal,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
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
// Componente de área segura para lidar com margens de dispositivos modernos
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Componente que renderiza a logomarca do app
// Importa os módulos ou valores indicados: import AppLogo from '../components/AppLogo/AppLogo';
import AppLogo from '../components/AppLogo/AppLogo';
// Importa os módulos ou valores indicados: import VideoTutorial from '../components/VideoTutorial/VideoTutorial';
import VideoTutorial from '../components/VideoTutorial/VideoTutorial';
// Menu de navegação inferior voltado para o perfil de Fisioterapeuta
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import ProfileAvatar from '../components/ProfileAvatar/ProfileAvatar';
// Serviço assíncrono para listagem dos exercícios cadastrados
// Importa os módulos ou valores indicados: import { listExercises } from '../services/fisioterapeuta/exercicios';
import { listExercises } from '../services/fisioterapeuta/exercicios';

// Lista de filtros rápidos por articulação disponíveis na barra horizontal
// Declara ou atualiza os dados usados por este trecho: const JOINT_FILTERS = [
const JOINT_FILTERS = [
    // Continua a instrução iniciada nas linhas anteriores: 'Todos',
    'Todos',
    // Continua a instrução iniciada nas linhas anteriores: 'Joelho',
    'Joelho',
    // Continua a instrução iniciada nas linhas anteriores: 'Ombro',
    'Ombro',
    // Continua a instrução iniciada nas linhas anteriores: 'Coluna',
    'Coluna',
    // Continua a instrução iniciada nas linhas anteriores: 'Quadril',
    'Quadril',
    // Continua a instrução iniciada nas linhas anteriores: 'Cotovelo',
    'Cotovelo',
    // Continua a instrução iniciada nas linhas anteriores: 'Tornozelo',
    'Tornozelo',
// Fecha a estrutura aberta nas linhas anteriores.
];

// Declara ou atualiza os dados usados por este trecho: const VIDEO_FILTERS = [
const VIDEO_FILTERS = [
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'todos', label: 'Todos' },
    { id: 'todos', label: 'Todos' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'com_video', label: 'Com vídeo', icon: 'video' },
    { id: 'com_video', label: 'Com vídeo', icon: 'video' },
    // Abre ou continua uma estrutura de dados ou chamada: { id: 'sem_video', label: 'Sem vídeo', icon: 'video-off' },
    { id: 'sem_video', label: 'Sem vídeo', icon: 'video-off' },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Dicionário de temas visuais (ícone, cor e fundo) mapeados para cada articulação corporal
// Declara ou atualiza os dados usados por este trecho: const JOINT_THEMES = {
const JOINT_THEMES = {
    // Continua a instrução iniciada nas linhas anteriores: joelho: { icon: 'human-handsup', color: '#0058BC', bg: '#E8F2FF' },
    joelho: { icon: 'human-handsup', color: '#0058BC', bg: '#E8F2FF' },
    // Continua a instrução iniciada nas linhas anteriores: ombro: { icon: 'arm-flex-outline', color: '#00875A', bg: '#E8F8F0' },
    ombro: { icon: 'arm-flex-outline', color: '#00875A', bg: '#E8F8F0' },
    // Continua a instrução iniciada nas linhas anteriores: coluna: { icon: 'human', color: '#7C3AED', bg: '#F3E8FF' },
    coluna: { icon: 'human', color: '#7C3AED', bg: '#F3E8FF' },
    // Continua a instrução iniciada nas linhas anteriores: quadril: { icon: 'run-fast', color: '#D97706', bg: '#FEF3C7' },
    quadril: { icon: 'run-fast', color: '#D97706', bg: '#FEF3C7' },
    // Continua a instrução iniciada nas linhas anteriores: cotovelo: { icon: 'arm-flex', color: '#EA580C', bg: '#FFEDD5' },
    cotovelo: { icon: 'arm-flex', color: '#EA580C', bg: '#FFEDD5' },
    // Continua a instrução iniciada nas linhas anteriores: tornozelo: { icon: 'walk', color: '#0284C7', bg: '#E0F2FE' },
    tornozelo: { icon: 'walk', color: '#0284C7', bg: '#E0F2FE' },
    // Continua a instrução iniciada nas linhas anteriores: padrao: { icon: 'dumbbell', color: '#0058BC', bg: '#E8F2FF' },
    padrao: { icon: 'dumbbell', color: '#0058BC', bg: '#E8F2FF' },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Função auxiliar que recupera as propriedades visuais da articulação informada
// Define uma função para agrupar este comportamento: function getJointTheme(jointName = '') {
function getJointTheme(jointName = '') {
    // Normaliza o nome da articulação para letras minúsculas sem espaços
    // Declara ou atualiza os dados usados por este trecho: const key = String(jointName || '').toLowerCase().trim();
    const key = String(jointName || '').toLowerCase().trim();
    // Retorna o tema correspondente ou o tema padrão caso não exista na tabela
    // Devolve o resultado desta função: return JOINT_THEMES[key] || JOINT_THEMES.padrao;
    return JOINT_THEMES[key] || JOINT_THEMES.padrao;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Mapeia o modelo de dados de exercício retornado pelo backend para o formato de exibição da UI
// Define uma função para agrupar este comportamento: function mapExercise(exercise) {
function mapExercise(exercise) {
    // Obtém as configurações visuais da articulação
    // Declara ou atualiza os dados usados por este trecho: const jointTheme = getJointTheme(exercise.articulacao);
    const jointTheme = getJointTheme(exercise.articulacao);

    // Retorna o objeto formatado com fallbacks seguros
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: id: exercise.id_exercicio,
        id: exercise.id_exercicio,
        // Continua a instrução iniciada nas linhas anteriores: name: exercise.nome || 'Exercício sem nome',
        name: exercise.nome || 'Exercício sem nome',
        // Continua a instrução iniciada nas linhas anteriores: observationPoint: exercise.articulacao || 'Geral',
        observationPoint: exercise.articulacao || 'Geral',
        // Continua a instrução iniciada nas linhas anteriores: category: exercise.articulacao || 'Geral',
        category: exercise.articulacao || 'Geral',
        // Continua a instrução iniciada nas linhas anteriores: initialAngle: exercise.angulo_inicial,
        initialAngle: exercise.angulo_inicial,
        // Continua a instrução iniciada nas linhas anteriores: numeroArticulacao: exercise.numero_articulacao,
        numeroArticulacao: exercise.numero_articulacao,
        // Continua a instrução iniciada nas linhas anteriores: parametrosVisao: exercise.parametros_visao || {},
        parametrosVisao: exercise.parametros_visao || {},
        // Continua a instrução iniciada nas linhas anteriores: angle: `${exercise.angulo_final ?? 180}°`,
        angle: `${exercise.angulo_final ?? 180}°`,
        // Continua a instrução iniciada nas linhas anteriores: tolerance: `±${exercise.tolerancia ?? 15}°`,
        tolerance: `±${exercise.tolerancia ?? 15}°`,
        // Continua a instrução iniciada nas linhas anteriores: description: exercise.orientacao || '',
        description: exercise.orientacao || '',
        // Continua a instrução iniciada nas linhas anteriores: series: exercise.series || 3,
        series: exercise.series || 3,
        // Continua a instrução iniciada nas linhas anteriores: repetitions: exercise.repeticoes || 12,
        repetitions: exercise.repeticoes || 12,
        // Continua a instrução iniciada nas linhas anteriores: duration: exercise.tempo ? `${exercise.tempo} min` : null,
        duration: exercise.tempo ? `${exercise.tempo} min` : null,
        // Continua a instrução iniciada nas linhas anteriores: icon: jointTheme.icon,
        icon: jointTheme.icon,
        // Continua a instrução iniciada nas linhas anteriores: iconColor: jointTheme.color,
        iconColor: jointTheme.color,
        // Continua a instrução iniciada nas linhas anteriores: iconBackground: jointTheme.bg,
        iconBackground: jointTheme.bg,
        // Continua a instrução iniciada nas linhas anteriores: videoAvailable: exercise.video_disponivel === true,
        videoAvailable: exercise.video_disponivel === true,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente principal da tela de catálogo de exercícios do fisioterapeuta
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function ExerciciosFisioterapeuta({ navigation }) {
export default function ExerciciosFisioterapeuta({ navigation }) {
    // Estado do termo de pesquisa digitado
    // Declara ou atualiza os dados usados por este trecho: const [searchText, setSearchText] = useState('');
    const [searchText, setSearchText] = useState('');
    // Estado da articulação selecionada no filtro em carrossel
    // Declara ou atualiza os dados usados por este trecho: const [selectedJoint, setSelectedJoint] = useState('Todos');
    const [selectedJoint, setSelectedJoint] = useState('Todos');
    // Estado do filtro por disponibilidade de vídeo demonstrativo
    // Declara ou atualiza os dados usados por este trecho: const [selectedVideoFilter, setSelectedVideoFilter] = useState('todos');
    const [selectedVideoFilter, setSelectedVideoFilter] = useState('todos');
    // Exercício cujo vídeo está sendo visualizado no modal
    // Declara ou atualiza os dados usados por este trecho: const [previewExercise, setPreviewExercise] = useState(null);
    const [previewExercise, setPreviewExercise] = useState(null);
    // Lista completa de exercícios obtida do servidor
    // Declara ou atualiza os dados usados por este trecho: const [exercises, setExercises] = useState([]);
    const [exercises, setExercises] = useState([]);
    // Estado de carregamento inicial
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    // Estado de atualização do gesto de puxar para atualizar (pull-to-refresh)
    // Declara ou atualiza os dados usados por este trecho: const [refreshing, setRefreshing] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    // Mensagem de erro em caso de falha de conexão ou API
    // Declara ou atualiza os dados usados por este trecho: const [errorMessage, setErrorMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Função de carregamento dos exercícios cadastrados
    // Declara ou atualiza os dados usados por este trecho: const loadExercises = useCallback(async ({ refresh = false } = {}) => {
    const loadExercises = useCallback(async ({ refresh = false } = {}) => {
        // Define o estado de carregamento adequado
        // Controla este caminho condicional: if (refresh) setRefreshing(true);
        if (refresh) setRefreshing(true);
        // Controla este caminho condicional: else setIsLoading(true);
        else setIsLoading(true);

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Executa a chamada à API de exercícios
            // Declara ou atualiza os dados usados por este trecho: const response = await listExercises();
            const response = await listExercises();
            // Mapeia os dados recebidos e atualiza o estado
            // Continua a instrução iniciada nas linhas anteriores: setExercises((response || []).map(mapExercise));
            setExercises((response || []).map(mapExercise));
            // Limpa o erro se tiver sucesso
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage('');
            setErrorMessage('');
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Define a mensagem descritiva de erro
            // Continua a instrução iniciada nas linhas anteriores: setErrorMessage(error.message || 'Não foi possível carregar os exercícios.');
            setErrorMessage(error.message || 'Não foi possível carregar os exercícios.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Finaliza os estados de carregamento
            // Continua a instrução iniciada nas linhas anteriores: setIsLoading(false);
            setIsLoading(false);
            // Continua a instrução iniciada nas linhas anteriores: setRefreshing(false);
            setRefreshing(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Recarrega os exercícios toda vez que a tela entra em foco
    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(
    useFocusEffect(
        // Continua a instrução iniciada nas linhas anteriores: useCallback(() => {
        useCallback(() => {
            // Continua a instrução iniciada nas linhas anteriores: loadExercises();
            loadExercises();
        // Continua a instrução iniciada nas linhas anteriores: }, [loadExercises]),
        }, [loadExercises]),
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Filtra a lista de exercícios por busca textual e articulação selecionada
    // Declara ou atualiza os dados usados por este trecho: const filteredExercises = useMemo(() => {
    const filteredExercises = useMemo(() => {
        // Normaliza o texto de busca
        // Declara ou atualiza os dados usados por este trecho: const query = searchText.trim().toLowerCase();
        const query = searchText.trim().toLowerCase();

        // Devolve o resultado desta função: return exercises.filter((item) => {
        return exercises.filter((item) => {
            // Checa compatibilidade com a articulação filtrada
            // Declara ou atualiza os dados usados por este trecho: const matchesJoint =
            const matchesJoint =
                // Atribui o valor calculado a partir desta expressão: selectedJoint === 'Todos' ||
                selectedJoint === 'Todos' ||
                // Continua a instrução iniciada nas linhas anteriores: item.observationPoint.toLowerCase().includes(selectedJoint.toLowerCase());
                item.observationPoint.toLowerCase().includes(selectedJoint.toLowerCase());

            // Checa compatibilidade com o termo de busca em múltiplos campos
            // Declara ou atualiza os dados usados por este trecho: const matchesQuery =
            const matchesQuery =
                // Continua a instrução iniciada nas linhas anteriores: !query ||
                !query ||
                // Continua a instrução iniciada nas linhas anteriores: item.name.toLowerCase().includes(query) ||
                item.name.toLowerCase().includes(query) ||
                // Continua a instrução iniciada nas linhas anteriores: item.observationPoint.toLowerCase().includes(query) ||
                item.observationPoint.toLowerCase().includes(query) ||
                // Continua a instrução iniciada nas linhas anteriores: item.description.toLowerCase().includes(query);
                item.description.toLowerCase().includes(query);

            // Declara ou atualiza os dados usados por este trecho: const matchesVideo =
            const matchesVideo =
                // Atribui o valor calculado a partir desta expressão: selectedVideoFilter === 'todos' ||
                selectedVideoFilter === 'todos' ||
                // Abre ou continua uma estrutura de dados ou chamada: (selectedVideoFilter === 'com_video'
                (selectedVideoFilter === 'com_video'
                    // Continua a instrução iniciada nas linhas anteriores: ? item.videoAvailable
                    ? item.videoAvailable
                    // Continua a instrução iniciada nas linhas anteriores: : !item.videoAvailable);
                    : !item.videoAvailable);

            // Devolve o resultado desta função: return matchesJoint && matchesQuery && matchesVideo;
            return matchesJoint && matchesQuery && matchesVideo;
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [exercises, searchText, selectedJoint, selectedVideoFilter]);
    }, [exercises, searchText, selectedJoint, selectedVideoFilter]);

    // Calcula estatísticas rápidas consolidadas sobre os exercícios
    // Declara ou atualiza os dados usados por este trecho: const stats = useMemo(() => {
    const stats = useMemo(() => {
        // Total de exercícios cadastrados
        // Declara ou atualiza os dados usados por este trecho: const total = exercises.length;
        const total = exercises.length;
        // Quantidade de articulações distintas presentes nos exercícios
        // Declara ou atualiza os dados usados por este trecho: const distinctJoints = new Set(
        const distinctJoints = new Set(
            // Continua a instrução iniciada nas linhas anteriores: exercises.map((e) => e.observationPoint).filter(Boolean),
            exercises.map((e) => e.observationPoint).filter(Boolean),
        // Continua a instrução iniciada nas linhas anteriores: ).size;
        ).size;
        // Declara ou atualiza os dados usados por este trecho: const videos = exercises.filter((exercise) => exercise.videoAvailable).length;
        const videos = exercises.filter((exercise) => exercise.videoAvailable).length;
        // Devolve o resultado desta função: return {
        return {
            // Continua a instrução iniciada nas linhas anteriores: total,
            total,
            // Continua a instrução iniciada nas linhas anteriores: joints: distinctJoints || (total > 0 ? 1 : 0),
            joints: distinctJoints || (total > 0 ? 1 : 0),
            // Continua a instrução iniciada nas linhas anteriores: videos,
            videos,
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [exercises]);
    }, [exercises]);

    // Devolve o resultado desta função: return (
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
                        // Insere este elemento na interface: <TouchableOpacity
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
                        // Declara ou atualiza os dados usados por este trecho: const isSelected = selectedJoint === joint;
                        const isSelected = selectedJoint === joint;
                        // Devolve o resultado desta função: return (
                        return (
                            // Insere este elemento na interface: <TouchableOpacity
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
                        // Fecha a estrutura aberta nas linhas anteriores.
                        );
                    })}
                </ScrollView>

                {/* Filtro rápido pela disponibilidade de vídeo demonstrativo */}
                <View style={styles.videoFilterSection}>
                    <Text style={styles.videoFilterLabel}>Vídeo demonstrativo</Text>
                    <View style={styles.videoFilterRow}>
                        {VIDEO_FILTERS.map((filter) => {
                            // Declara ou atualiza os dados usados por este trecho: const isSelected = selectedVideoFilter === filter.id;
                            const isSelected = selectedVideoFilter === filter.id;
                            // Devolve o resultado desta função: return (
                            return (
                                // Insere este elemento na interface: <TouchableOpacity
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
                                        // Insere este elemento na interface: <Feather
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
                            // Fecha a estrutura aberta nas linhas anteriores.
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
                    // Insere este elemento na interface: <TouchableOpacity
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
                                // Continua a instrução iniciada nas linhas anteriores: ? 'Tente ajustar os filtros ou a busca digitada.'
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
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    /* Lista renderizada com os cartões de exercício */
                    <View style={styles.exerciseList}>
                        {filteredExercises.map((exercise) => (
                            // Insere este elemento na interface: <ExerciseCard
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
                            // Insere este elemento na interface: <VideoTutorial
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cabeçalho da tela do profissional com perfil, logo e sino
// Define uma função para agrupar este comportamento: function ProfessionalHeader({ navigation }) {
function ProfessionalHeader({ navigation }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.header}>
            {/* Atalho para o perfil do fisioterapeuta */}
            <TouchableOpacity
                accessibilityLabel="Abrir perfil"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Perfil', { isFisioterapeuta: true })}
                style={styles.profileButton}
            >
                <ProfileAvatar color="#075FC5" size={40} />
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente de cartão visual individual que exibe o exercício cadastrado
// Define uma função para agrupar este comportamento: function ExerciseCard({ exercise, onPress, onPreview }) {
function ExerciseCard({ exercise, onPress, onPreview }) {
    // Devolve o resultado desta função: return (
    return (
        // Insere este elemento na interface: <TouchableOpacity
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
                        // Insere este elemento na interface: <TouchableOpacity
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Folha de estilos da tela de catálogo de exercícios
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Contêiner principal da tela
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFD',
        backgroundColor: '#F6FAFD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Barra de cabeçalho superior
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
    // Botão de perfil circular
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
    // Continua a instrução iniciada nas linhas anteriores: bellButton: {
    bellButton: {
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
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 96,
        paddingBottom: 96,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 8,
        paddingTop: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de título da página
    // Continua a instrução iniciada nas linhas anteriores: titleRow: {
    titleRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-start',
        alignItems: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: titleCopy: {
    titleCopy: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingRight: 12,
        paddingRight: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título da página
    // Continua a instrução iniciada nas linhas anteriores: screenTitle: {
    screenTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 24,
        fontSize: 24,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: letterSpacing: -0.4,
        letterSpacing: -0.4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo descritivo
    // Continua a instrução iniciada nas linhas anteriores: screenSubtitle: {
    screenSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12.5,
        fontSize: 12.5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de novo exercício no cabeçalho
    // Continua a instrução iniciada nas linhas anteriores: newButtonHeader: {
    newButtonHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 4,
        gap: 4,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 8,
        paddingVertical: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de novo exercício
    // Continua a instrução iniciada nas linhas anteriores: newButtonHeaderText: {
    newButtonHeaderText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha com os cartões de estatísticas
    // Continua a instrução iniciada nas linhas anteriores: statsRow: {
    statsRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão individual de estatística
    // Continua a instrução iniciada nas linhas anteriores: statCard: {
    statCard: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 10,
        paddingHorizontal: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Emblema com ícone da estatística
    // Continua a instrução iniciada nas linhas anteriores: statIconBadge: {
    statIconBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: height: 34,
        height: 34,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 34,
        width: 34,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Número da estatística
    // Continua a instrução iniciada nas linhas anteriores: statNumber: {
    statNumber: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rótulo da estatística
    // Continua a instrução iniciada nas linhas anteriores: statLabel: {
    statLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 9.5,
        fontSize: 9.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Barra de busca
    // Continua a instrução iniciada nas linhas anteriores: searchBar: {
    searchBar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 8,
        paddingVertical: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Campo de entrada de texto da busca
    // Continua a instrução iniciada nas linhas anteriores: searchInput: {
    searchInput: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13.5,
        fontSize: 13.5,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 8,
        marginLeft: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 4,
        paddingVertical: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Rolagem horizontal dos filtros
    // Continua a instrução iniciada nas linhas anteriores: filterScroll: {
    filterScroll: {
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 18,
        marginBottom: 18,
        // Continua a instrução iniciada nas linhas anteriores: paddingRight: 10,
        paddingRight: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de filtro inativa
    // Continua a instrução iniciada nas linhas anteriores: filterChip: {
    filterChip: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 6,
        paddingVertical: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Pílula de filtro ativa
    // Continua a instrução iniciada nas linhas anteriores: filterChipActive: {
    filterChipActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#0058BC',
        borderColor: '#0058BC',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do filtro inativo
    // Continua a instrução iniciada nas linhas anteriores: filterChipText: {
    filterChipText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do filtro ativo
    // Continua a instrução iniciada nas linhas anteriores: filterChipTextActive: {
    filterChipTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterSection: {
    videoFilterSection: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 18,
        marginBottom: 18,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: -6,
        marginTop: -6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterLabel: {
    videoFilterLabel: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 7,
        marginBottom: 7,
        // Continua a instrução iniciada nas linhas anteriores: textTransform: 'uppercase',
        textTransform: 'uppercase',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterRow: {
    videoFilterRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterChip: {
    videoFilterChip: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D7E0EA',
        borderColor: '#D7E0EA',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 5,
        gap: 5,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 11,
        paddingHorizontal: 11,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 7,
        paddingVertical: 7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterChipActive: {
    videoFilterChipActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#087A55',
        backgroundColor: '#087A55',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#087A55',
        borderColor: '#087A55',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterChipText: {
    videoFilterChipText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11.5,
        fontSize: 11.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoFilterChipTextActive: {
    videoFilterChipTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cabeçalho da listagem com contador
    // Continua a instrução iniciada nas linhas anteriores: listHeader: {
    listHeader: {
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
    // Título da listagem
    // Continua a instrução iniciada nas linhas anteriores: listHeaderTitle: {
    listHeaderTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contador de itens
    // Continua a instrução iniciada nas linhas anteriores: listCount: {
    listCount: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Espaçamento entre os cartões da lista
    // Continua a instrução iniciada nas linhas anteriores: exerciseList: {
    exerciseList: {
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Cartão de exercício
    // Continua a instrução iniciada nas linhas anteriores: card: {
    card: {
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
        // Continua a instrução iniciada nas linhas anteriores: padding: 13,
        padding: 13,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#64748B',
        shadowColor: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 2 },
        shadowOffset: { width: 0, height: 2 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.04,
        shadowOpacity: 0.04,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 5,
        shadowRadius: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Caixa com o ícone temático
    // Continua a instrução iniciada nas linhas anteriores: cardIconBox: {
    cardIconBox: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Detalhes textuais do cartão
    // Continua a instrução iniciada nas linhas anteriores: cardDetails: {
    cardDetails: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 12,
        marginLeft: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginRight: 6,
        marginRight: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha do nome do exercício
    // Continua a instrução iniciada nas linhas anteriores: cardHeaderRow: {
    cardHeaderRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Nome do exercício
    // Continua a instrução iniciada nas linhas anteriores: cardName: {
    cardName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoBadge: {
    videoBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F8F0',
        backgroundColor: '#E8F8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#B7E4CF',
        borderColor: '#B7E4CF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 4,
        gap: 4,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 8,
        marginLeft: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 7,
        paddingHorizontal: 7,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 4,
        paddingVertical: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoBadgeText: {
    videoBadgeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#087A55',
        color: '#087A55',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10.5,
        fontSize: 10.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Linha de badges/tags
    // Continua a instrução iniciada nas linhas anteriores: cardBadgesRow: {
    cardBadgesRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: flexWrap: 'wrap',
        flexWrap: 'wrap',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 5,
        marginTop: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Badge da articulação
    // Continua a instrução iniciada nas linhas anteriores: jointBadge: {
    jointBadge: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EBF3FF',
        backgroundColor: '#EBF3FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 6,
        borderRadius: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 6,
        paddingHorizontal: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 2,
        paddingVertical: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto da badge de articulação
    // Continua a instrução iniciada nas linhas anteriores: jointBadgeText: {
    jointBadgeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0058BC',
        color: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10.5,
        fontSize: 10.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Badge de repetições ou parâmetros
    // Continua a instrução iniciada nas linhas anteriores: paramBadge: {
    paramBadge: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 6,
        borderRadius: 6,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 3,
        gap: 3,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 6,
        paddingHorizontal: 6,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 2,
        paddingVertical: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do parâmetro
    // Continua a instrução iniciada nas linhas anteriores: paramBadgeText: {
    paramBadgeText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10.5,
        fontSize: 10.5,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto de descrição/orientação
    // Continua a instrução iniciada nas linhas anteriores: cardDescription: {
    cardDescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11.5,
        fontSize: 11.5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 5,
        marginTop: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de ação do cartão
    // Continua a instrução iniciada nas linhas anteriores: cardAction: {
    cardAction: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 32,
        height: 32,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 32,
        width: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner do indicador de carregamento
    // Continua a instrução iniciada nas linhas anteriores: loadingContainer: {
    loadingContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 28,
        paddingVertical: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do indicador de carregamento
    // Continua a instrução iniciada nas linhas anteriores: loadingText: {
    loadingText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Banner de erro
    // Continua a instrução iniciada nas linhas anteriores: errorBanner: {
    errorBanner: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FEF3F2',
        backgroundColor: '#FEF3F2',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#FECDCA',
        borderColor: '#FECDCA',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: padding: 12,
        padding: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto de erro
    // Continua a instrução iniciada nas linhas anteriores: errorText: {
    errorText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#B42318',
        color: '#B42318',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12.5,
        fontSize: 12.5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Contêiner de estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptyContainer: {
    emptyContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 16,
        borderRadius: 16,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: padding: 28,
        padding: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Círculo com ícone do estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptyIconCircle: {
    emptyIconCircle: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 28,
        borderRadius: 28,
        // Continua a instrução iniciada nas linhas anteriores: height: 56,
        height: 56,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 12,
        marginBottom: 12,
        // Continua a instrução iniciada nas linhas anteriores: width: 56,
        width: 56,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Título do estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptyTitle: {
    emptyTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Subtítulo do estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptySubtitle: {
    emptySubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12.5,
        fontSize: 12.5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de ação do estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptyButton: {
    emptyButton: {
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
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 16,
        marginTop: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Texto do botão de estado vazio
    // Continua a instrução iniciada nas linhas anteriores: emptyButtonText: {
    emptyButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalOverlay: {
    modalOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(15, 23, 42, 0.72)',
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: padding: 20,
        padding: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalCard: {
    modalCard: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: maxWidth: 620,
        maxWidth: 620,
        // Continua a instrução iniciada nas linhas anteriores: padding: 18,
        padding: 18,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalHeader: {
    modalHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'flex-start',
        alignItems: 'flex-start',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalTitleCopy: {
    modalTitleCopy: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingRight: 12,
        paddingRight: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalTitle: {
    modalTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalSubtitle: {
    modalSubtitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalCloseButton: {
    modalCloseButton: {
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
        // Continua a instrução iniciada nas linhas anteriores: width: 32,
        width: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalEditButton: {
    modalEditButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'flex-end',
        alignSelf: 'flex-end',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 6,
        gap: 6,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: modalEditButtonText: {
    modalEditButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Botão de ação flutuante (FAB)
    // Continua a instrução iniciada nas linhas anteriores: floatingButton: {
    floatingButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 28,
        borderRadius: 28,
        // Continua a instrução iniciada nas linhas anteriores: bottom: 84,
        bottom: 84,
        // Continua a instrução iniciada nas linhas anteriores: elevation: 6,
        elevation: 6,
        // Continua a instrução iniciada nas linhas anteriores: height: 56,
        height: 56,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: right: 18,
        right: 18,
        // Continua a instrução iniciada nas linhas anteriores: shadowColor: '#0058BC',
        shadowColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: shadowOffset: { width: 0, height: 4 },
        shadowOffset: { width: 0, height: 4 },
        // Continua a instrução iniciada nas linhas anteriores: shadowOpacity: 0.35,
        shadowOpacity: 0.35,
        // Continua a instrução iniciada nas linhas anteriores: shadowRadius: 8,
        shadowRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: width: 56,
        width: 56,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
