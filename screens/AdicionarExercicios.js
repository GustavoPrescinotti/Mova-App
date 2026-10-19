import { Text, TextInput } from '../components/AccessibleText';
// Importa ícones das famílias Feather e MaterialCommunityIcons da Expo.
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Importa o React e hooks para efeitos, memorização de filtros e estados locais.
import React, { useEffect, useMemo, useState } from 'react';
// Importa componentes visuais do React Native para rolagem, listas e seleção.
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar os limites superiores da tela.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o serviço que consulta os exercícios cadastrados no catálogo.
import { listExercises } from '../services/fisioterapeuta/exercicios';

// Opções de filtros rápidos por membros superiores e inferiores.
const FILTER_OPTIONS = ['Todos', 'Membros inferiores', 'Membros superiores'];

// Mapeia e padroniza os dados do exercício vindos do backend para o formato de exibição do card.
function mapExercise(exercise) {
    const joint = exercise.articulacao || '';
    const upperJoints = ['ombro', 'cotovelo', 'punho'];
    // Identifica se a articulação pertence aos membros superiores.
    const isUpperBody = upperJoints.includes(joint.toLocaleLowerCase('pt-BR'));

    return {
        id: exercise.id_exercicio,
        name: exercise.nome,
        joint,
        angle: `${exercise.angulo_final ?? 0}° alvo`,
        duration: exercise.tempo ? `${exercise.tempo} min` : 'Por repetições',
        prescription: exercise.series
            ? `${exercise.series} séries • ${exercise.repeticoes || 0} repetições`
            : 'Configurar na sessão',
        icon: isUpperBody ? 'human-handsup' : 'walk',
        group: isUpperBody ? 'upper' : 'lower',
        selected: false,
    };
}

// Tela de seleção múltipla de exercícios para composição de uma nova sessão fisioterapêutica.
export default function AdicionarExercicios({ navigation }) {
    // Lista de exercícios carregados do catálogo.
    const [exercises, setExercises] = useState([]);
    // Texto de busca digitado pelo fisioterapeuta.
    const [searchText, setSearchText] = useState('');
    // Filtro rápido selecionado ('Todos', 'Membros inferiores', 'Membros superiores').
    const [selectedFilter, setSelectedFilter] = useState('Todos');
    // Indicador de carregamento inicial dos exercícios.
    const [isLoading, setIsLoading] = useState(true);

    // Carrega os exercícios do catálogo ao montar a tela.
    useEffect(() => {
        listExercises()
            .then((response) => setExercises((response || []).map(mapExercise)))
            .catch((error) => Alert.alert('Não foi possível carregar os exercícios', error.message))
            .finally(() => setIsLoading(false));
    }, []);

    // Filtra apenas os exercícios atualmente marcados como selecionados.
    const selectedExercises = exercises.filter((exercise) => exercise.selected);

    // Filtra os exercícios combinando a busca textual e o chip de categoria selecionado.
    const visibleExercises = useMemo(() => {
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');

        return exercises.filter((exercise) => {
            const matchesSearch = !normalizedSearch
                || exercise.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch);
            const matchesFilter = selectedFilter === 'Todos'
                || (selectedFilter === 'Membros inferiores' && exercise.group === 'lower')
                || (selectedFilter === 'Membros superiores' && exercise.group === 'upper');

            return matchesSearch && matchesFilter;
        });
    }, [exercises, searchText, selectedFilter]);

    // Alterna a seleção (marcado/desmarcado) de um exercício individual.
    const toggleExercise = (exerciseId) => {
        setExercises((currentExercises) => (
            currentExercises.map((exercise) => (
                exercise.id === exerciseId
                    ? { ...exercise, selected: !exercise.selected }
                    : exercise
            ))
        ));
    };

    // Confirma a lista selecionada e retorna para a tela de criação da sessão.
    const confirmSelection = () => {
        navigation.navigate('NovaSessao', {
            selectedCount: selectedExercises.length,
        });
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Cabeçalho da página com botão voltar. */}
            <PageHeader onBack={() => navigation.goBack()} />

            {/* Conteúdo rolável com barra de pesquisa, chips de filtro e cards. */}
            <ScrollView contentContainerStyle={styles.content}>
                {/* Campo de pesquisa rápida de exercícios. */}
                <SearchField value={searchText} onChangeText={setSearchText} />

                {/* Filtros em formato de pílulas para segmentar por membros. */}
                <View style={styles.filters}>
                    {FILTER_OPTIONS.map((filter) => (
                        <TouchableOpacity
                            key={filter}
                            activeOpacity={0.8}
                            onPress={() => setSelectedFilter(filter)}
                            style={[
                                styles.filter,
                                selectedFilter === filter && styles.filterActive,
                            ]}
                        >
                            <Text
                                numberOfLines={1}
                                style={[
                                    styles.filterText,
                                    selectedFilter === filter && styles.filterTextActive,
                                ]}
                            >
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Título da seção de exercícios. */}
                <Text style={styles.sectionTitle}>Selecione os exercícios</Text>

                {/* Indicador de carregamento durante a consulta à API. */}
                {isLoading ? <ActivityIndicator color="#1471E6" /> : null}

                {/* Lista dinâmica dos cards de exercícios com caixa de seleção. */}
                {visibleExercises.map((exercise) => (
                    <ExerciseCard
                        key={exercise.id}
                        exercise={exercise}
                        onPress={() => toggleExercise(exercise.id)}
                    />
                ))}

                {/* Painel com o contador de exercícios selecionados. */}
                <SelectionSummary count={selectedExercises.length} />

                {/* Botão de confirmação para adicionar os exercícios selecionados à sessão. */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={confirmSelection}
                    style={styles.addButton}
                >
                    <Feather name="plus" size={22} color="#FFFFFF" />
                    <Text style={styles.addButtonText}>Adicionar à sessão</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

// Subcomponente de cabeçalho da página.
function PageHeader({ onBack }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity accessibilityLabel="Voltar" onPress={onBack} style={styles.headerSide}>
                <Feather name="arrow-left" size={25} color="#1471E6" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Adicionar exercícios</Text>
            <View style={styles.headerSide} />
        </View>
    );
}

// Subcomponente de caixa de busca de exercícios com ícone de lupa.
function SearchField({ value, onChangeText }) {
    return (
        <View style={styles.searchField}>
            <Feather name="search" size={24} color="#526276" />
            <TextInput
                onChangeText={onChangeText}
                placeholder="Pesquisar exercícios..."
                placeholderTextColor="#748299"
                style={styles.searchInput}
                value={value}
            />
        </View>
    );
}

// Subcomponente do card do exercício com checkbox visual para seleção.
function ExerciseCard({ exercise, onPress }) {
    const isUpperBody = exercise.group === 'upper';

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            style={[styles.exerciseCard, exercise.selected && styles.exerciseCardSelected]}
        >
            {/* Ícone com cores alternadas dependendo se é membro superior ou inferior. */}
            <View style={[
                styles.exerciseIcon,
                isUpperBody ? styles.greenIcon : styles.blueIcon,
            ]}>
                <MaterialCommunityIcons name={exercise.icon} size={28} color="#123B3E" />
            </View>

            {/* Informações detalhadas do exercício: nome, tags articulares e prescrição. */}
            <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <View style={styles.tags}>
                    <Text style={styles.tag}>{exercise.joint}</Text>
                    <Text style={styles.tag}>{exercise.angle}</Text>
                    <Text style={styles.tag}>{exercise.duration}</Text>
                </View>
                <Text style={styles.prescription}>{exercise.prescription}</Text>
            </View>

            {/* Checkbox customizado com ícone de check quando marcado. */}
            <View style={[styles.checkbox, exercise.selected && styles.checkboxSelected]}>
                {exercise.selected ? <Feather name="check" size={18} color="#FFFFFF" /> : null}
            </View>
        </TouchableOpacity>
    );
}

// Subcomponente com o resumo numérico de itens marcados.
function SelectionSummary({ count }) {
    return (
        <View style={styles.selectionSummary}>
            <View style={styles.selectionCount}>
                <Text style={styles.selectionCountText}>{count}</Text>
            </View>
            <View>
                <Text style={styles.summaryTitle}>{count} exercícios selecionados</Text>
                <Text style={styles.summaryDescription}>Tempo estimado: 13 minutos</Text>
            </View>
        </View>
    );
}

// Estilos visuais da tela de seleção múltipla de exercícios.
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6FAFE',
        flex: 1,
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderBottomColor: '#DDE6F0',
        borderBottomWidth: 1,
        flexDirection: 'row',
        height: 74,
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    headerSide: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    headerTitle: {
        color: '#09245A',
        fontSize: 20,
        fontWeight: '800',
    },
    content: {
        paddingBottom: 28,
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    searchField: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD8E8',
        borderRadius: 11,
        borderWidth: 1,
        flexDirection: 'row',
        height: 54,
        paddingHorizontal: 13,
    },
    searchInput: {
        color: '#334155',
        flex: 1,
        fontSize: 15,
        marginLeft: 12,
    },
    filters: {
        flexDirection: 'row',
        gap: 7,
        marginTop: 16,
    },
    filter: {
        borderColor: '#C5D0DD',
        borderRadius: 20,
        borderWidth: 1,
        paddingHorizontal: 9,
        paddingVertical: 10,
    },
    filterActive: {
        backgroundColor: '#D9E8FF',
        borderColor: '#D9E8FF',
        paddingHorizontal: 18,
    },
    filterText: {
        color: '#536275',
        fontSize: 12,
    },
    filterTextActive: {
        color: '#31445E',
        fontWeight: '600',
    },
    sectionTitle: {
        color: '#09245A',
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 11,
        marginTop: 18,
    },
    exerciseCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#D6E0EB',
        borderRadius: 14,
        borderWidth: 1,
        flexDirection: 'row',
        marginBottom: 11,
        minHeight: 100,
        padding: 13,
    },
    exerciseCardSelected: {
        backgroundColor: '#F1F6FF',
        borderColor: '#1471E6',
        borderWidth: 2,
    },
    exerciseIcon: {
        alignItems: 'center',
        borderRadius: 11,
        height: 64,
        justifyContent: 'center',
        width: 64,
    },
    blueIcon: {
        backgroundColor: '#D9E7FF',
    },
    greenIcon: {
        backgroundColor: '#DDF8E9',
    },
    exerciseInfo: {
        flex: 1,
        marginLeft: 12,
    },
    exerciseName: {
        color: '#10264A',
        fontSize: 15,
        fontWeight: '800',
    },
    tags: {
        flexDirection: 'row',
        gap: 5,
        marginTop: 9,
    },
    tag: {
        backgroundColor: '#EAF0F7',
        borderRadius: 4,
        color: '#536275',
        fontSize: 10,
        paddingHorizontal: 7,
        paddingVertical: 5,
    },
    prescription: {
        color: '#68778E',
        fontSize: 11,
        marginTop: 7,
    },
    checkbox: {
        alignItems: 'center',
        borderColor: '#B6C4D5',
        borderRadius: 6,
        borderWidth: 1.5,
        height: 25,
        justifyContent: 'center',
        width: 25,
    },
    checkboxSelected: {
        backgroundColor: '#1471E6',
        borderColor: '#1471E6',
    },
    selectionSummary: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 12,
        flexDirection: 'row',
        marginTop: 17,
        padding: 12,
    },
    selectionCount: {
        alignItems: 'center',
        backgroundColor: '#1471E6',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    selectionCountText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
    },
    summaryTitle: {
        color: '#10264A',
        fontSize: 13,
        fontWeight: '800',
        marginLeft: 12,
    },
    summaryDescription: {
        color: '#64748B',
        fontSize: 11,
        marginLeft: 12,
        marginTop: 4,
    },
    addButton: {
        alignItems: 'center',
        backgroundColor: '#1471E6',
        borderRadius: 9,
        flexDirection: 'row',
        gap: 17,
        height: 54,
        justifyContent: 'center',
        marginTop: 21,
    },
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '800',
    },
});
