// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa ícones das famílias Feather e MaterialCommunityIcons da Expo.
// Importa os módulos ou valores indicados: import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Importa o React e hooks para efeitos, memorização de filtros e estados locais.
// Importa os módulos ou valores indicados: import React, { useEffect, useMemo, useState } from 'react';
import React, { useEffect, useMemo, useState } from 'react';
// Importa componentes visuais do React Native para rolagem, listas e seleção.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa SafeAreaView para respeitar os limites superiores da tela.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o serviço que consulta os exercícios cadastrados no catálogo.
// Importa os módulos ou valores indicados: import { listExercises } from '../services/fisioterapeuta/exercicios';
import { listExercises } from '../services/fisioterapeuta/exercicios';

// Opções de filtros rápidos por membros superiores e inferiores.
// Declara ou atualiza os dados usados por este trecho: const FILTER_OPTIONS = ['Todos', 'Membros inferiores', 'Membros superiores'];
const FILTER_OPTIONS = ['Todos', 'Membros inferiores', 'Membros superiores'];

// Mapeia e padroniza os dados do exercício vindos do backend para o formato de exibição do card.
// Define uma função para agrupar este comportamento: function mapExercise(exercise) {
function mapExercise(exercise) {
    // Declara ou atualiza os dados usados por este trecho: const joint = exercise.articulacao || '';
    const joint = exercise.articulacao || '';
    // Declara ou atualiza os dados usados por este trecho: const upperJoints = ['ombro', 'cotovelo', 'punho'];
    const upperJoints = ['ombro', 'cotovelo', 'punho'];
    // Identifica se a articulação pertence aos membros superiores.
    // Declara ou atualiza os dados usados por este trecho: const isUpperBody = upperJoints.includes(joint.toLocaleLowerCase('pt-BR'));
    const isUpperBody = upperJoints.includes(joint.toLocaleLowerCase('pt-BR'));

    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: id: exercise.id_exercicio,
        id: exercise.id_exercicio,
        // Continua a instrução iniciada nas linhas anteriores: name: exercise.nome,
        name: exercise.nome,
        // Continua a instrução iniciada nas linhas anteriores: joint,
        joint,
        // Continua a instrução iniciada nas linhas anteriores: angle: `${exercise.angulo_final ?? 0}° alvo`,
        angle: `${exercise.angulo_final ?? 0}° alvo`,
        // Continua a instrução iniciada nas linhas anteriores: duration: exercise.tempo ? `${exercise.tempo} min` : 'Por repetições',
        duration: exercise.tempo ? `${exercise.tempo} min` : 'Por repetições',
        // Continua a instrução iniciada nas linhas anteriores: prescription: exercise.series
        prescription: exercise.series
            // Continua a instrução iniciada nas linhas anteriores: ? `${exercise.series} séries • ${exercise.repeticoes || 0} repetições`
            ? `${exercise.series} séries • ${exercise.repeticoes || 0} repetições`
            // Continua a instrução iniciada nas linhas anteriores: : 'Configurar na sessão',
            : 'Configurar na sessão',
        // Continua a instrução iniciada nas linhas anteriores: icon: isUpperBody ? 'human-handsup' : 'walk',
        icon: isUpperBody ? 'human-handsup' : 'walk',
        // Continua a instrução iniciada nas linhas anteriores: group: isUpperBody ? 'upper' : 'lower',
        group: isUpperBody ? 'upper' : 'lower',
        // Continua a instrução iniciada nas linhas anteriores: selected: false,
        selected: false,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Tela de seleção múltipla de exercícios para composição de uma nova sessão fisioterapêutica.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function AdicionarExercicios({ navigation }) {
export default function AdicionarExercicios({ navigation }) {
    // Lista de exercícios carregados do catálogo.
    // Declara ou atualiza os dados usados por este trecho: const [exercises, setExercises] = useState([]);
    const [exercises, setExercises] = useState([]);
    // Texto de busca digitado pelo fisioterapeuta.
    // Declara ou atualiza os dados usados por este trecho: const [searchText, setSearchText] = useState('');
    const [searchText, setSearchText] = useState('');
    // Filtro rápido selecionado ('Todos', 'Membros inferiores', 'Membros superiores').
    // Declara ou atualiza os dados usados por este trecho: const [selectedFilter, setSelectedFilter] = useState('Todos');
    const [selectedFilter, setSelectedFilter] = useState('Todos');
    // Indicador de carregamento inicial dos exercícios.
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);

    // Carrega os exercícios do catálogo ao montar a tela.
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Continua a instrução iniciada nas linhas anteriores: listExercises()
        listExercises()
            // Continua a instrução iniciada nas linhas anteriores: .then((response) => setExercises((response || []).map(mapExercise)))
            .then((response) => setExercises((response || []).map(mapExercise)))
            // Continua a instrução iniciada nas linhas anteriores: .catch((error) => Alert.alert('Não foi possível carregar os exercícios', error.message))
            .catch((error) => Alert.alert('Não foi possível carregar os exercícios', error.message))
            // Continua a instrução iniciada nas linhas anteriores: .finally(() => setIsLoading(false));
            .finally(() => setIsLoading(false));
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Filtra apenas os exercícios atualmente marcados como selecionados.
    // Declara ou atualiza os dados usados por este trecho: const selectedExercises = exercises.filter((exercise) => exercise.selected);
    const selectedExercises = exercises.filter((exercise) => exercise.selected);

    // Filtra os exercícios combinando a busca textual e o chip de categoria selecionado.
    // Declara ou atualiza os dados usados por este trecho: const visibleExercises = useMemo(() => {
    const visibleExercises = useMemo(() => {
        // Declara ou atualiza os dados usados por este trecho: const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');

        // Devolve o resultado desta função: return exercises.filter((exercise) => {
        return exercises.filter((exercise) => {
            // Declara ou atualiza os dados usados por este trecho: const matchesSearch = !normalizedSearch
            const matchesSearch = !normalizedSearch
                // Continua a instrução iniciada nas linhas anteriores: || exercise.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch);
                || exercise.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch);
            // Declara ou atualiza os dados usados por este trecho: const matchesFilter = selectedFilter === 'Todos'
            const matchesFilter = selectedFilter === 'Todos'
                // Continua a instrução iniciada nas linhas anteriores: || (selectedFilter === 'Membros inferiores' && exercise.group === 'lower')
                || (selectedFilter === 'Membros inferiores' && exercise.group === 'lower')
                // Continua a instrução iniciada nas linhas anteriores: || (selectedFilter === 'Membros superiores' && exercise.group === 'upper');
                || (selectedFilter === 'Membros superiores' && exercise.group === 'upper');

            // Devolve o resultado desta função: return matchesSearch && matchesFilter;
            return matchesSearch && matchesFilter;
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Continua a instrução iniciada nas linhas anteriores: }, [exercises, searchText, selectedFilter]);
    }, [exercises, searchText, selectedFilter]);

    // Alterna a seleção (marcado/desmarcado) de um exercício individual.
    // Declara ou atualiza os dados usados por este trecho: const toggleExercise = (exerciseId) => {
    const toggleExercise = (exerciseId) => {
        // Continua a instrução iniciada nas linhas anteriores: setExercises((currentExercises) => (
        setExercises((currentExercises) => (
            // Continua a instrução iniciada nas linhas anteriores: currentExercises.map((exercise) => (
            currentExercises.map((exercise) => (
                // Atribui o valor calculado a partir desta expressão: exercise.id === exerciseId
                exercise.id === exerciseId
                    // Continua a instrução iniciada nas linhas anteriores: ? { ...exercise, selected: !exercise.selected }
                    ? { ...exercise, selected: !exercise.selected }
                    // Continua a instrução iniciada nas linhas anteriores: : exercise
                    : exercise
            // Fecha a estrutura aberta nas linhas anteriores.
            ))
        // Fecha a estrutura aberta nas linhas anteriores.
        ));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Confirma a lista selecionada e retorna para a tela de criação da sessão.
    // Declara ou atualiza os dados usados por este trecho: const confirmSelection = () => {
    const confirmSelection = () => {
        // Continua a instrução iniciada nas linhas anteriores: navigation.navigate('NovaSessao', {
        navigation.navigate('NovaSessao', {
            // Continua a instrução iniciada nas linhas anteriores: selectedCount: selectedExercises.length,
            selectedCount: selectedExercises.length,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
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
                        // Insere este elemento na interface: <TouchableOpacity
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
                    // Insere este elemento na interface: <ExerciseCard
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de cabeçalho da página.
// Define uma função para agrupar este comportamento: function PageHeader({ onBack }) {
function PageHeader({ onBack }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.header}>
            <TouchableOpacity accessibilityLabel="Voltar" onPress={onBack} style={styles.headerSide}>
                <Feather name="arrow-left" size={25} color="#1471E6" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Adicionar exercícios</Text>
            <View style={styles.headerSide} />
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de caixa de busca de exercícios com ícone de lupa.
// Define uma função para agrupar este comportamento: function SearchField({ value, onChangeText }) {
function SearchField({ value, onChangeText }) {
    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente do card do exercício com checkbox visual para seleção.
// Define uma função para agrupar este comportamento: function ExerciseCard({ exercise, onPress }) {
function ExerciseCard({ exercise, onPress }) {
    // Declara ou atualiza os dados usados por este trecho: const isUpperBody = exercise.group === 'upper';
    const isUpperBody = exercise.group === 'upper';

    // Devolve o resultado desta função: return (
    return (
        // Insere este elemento na interface: <TouchableOpacity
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente com o resumo numérico de itens marcados.
// Define uma função para agrupar este comportamento: function SelectionSummary({ count }) {
function SelectionSummary({ count }) {
    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais da tela de seleção múltipla de exercícios.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFE',
        backgroundColor: '#F6FAFE',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomColor: '#DDE6F0',
        borderBottomColor: '#DDE6F0',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomWidth: 1,
        borderBottomWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 74,
        height: 74,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerSide: {
    headerSide: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerTitle: {
    headerTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#09245A',
        color: '#09245A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 28,
        paddingBottom: 28,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 20,
        paddingTop: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: searchField: {
    searchField: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD8E8',
        borderColor: '#CBD8E8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 11,
        borderRadius: 11,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 54,
        height: 54,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 13,
        paddingHorizontal: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: searchInput: {
    searchInput: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#334155',
        color: '#334155',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 12,
        marginLeft: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filters: {
    filters: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 7,
        gap: 7,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 16,
        marginTop: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filter: {
    filter: {
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#C5D0DD',
        borderColor: '#C5D0DD',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 20,
        borderRadius: 20,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 9,
        paddingHorizontal: 9,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 10,
        paddingVertical: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filterActive: {
    filterActive: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#D9E8FF',
        backgroundColor: '#D9E8FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D9E8FF',
        borderColor: '#D9E8FF',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 18,
        paddingHorizontal: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filterText: {
    filterText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#536275',
        color: '#536275',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: filterTextActive: {
    filterTextActive: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#31445E',
        color: '#31445E',
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '600',
        fontWeight: '600',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sectionTitle: {
    sectionTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#09245A',
        color: '#09245A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 17,
        fontSize: 17,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 11,
        marginBottom: 11,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 18,
        marginTop: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: exerciseCard: {
    exerciseCard: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D6E0EB',
        borderColor: '#D6E0EB',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 14,
        borderRadius: 14,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 11,
        marginBottom: 11,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 100,
        minHeight: 100,
        // Continua a instrução iniciada nas linhas anteriores: padding: 13,
        padding: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: exerciseCardSelected: {
    exerciseCardSelected: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F6FF',
        backgroundColor: '#F1F6FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#1471E6',
        borderColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 2,
        borderWidth: 2,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: exerciseIcon: {
    exerciseIcon: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 11,
        borderRadius: 11,
        // Continua a instrução iniciada nas linhas anteriores: height: 64,
        height: 64,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 64,
        width: 64,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: blueIcon: {
    blueIcon: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#D9E7FF',
        backgroundColor: '#D9E7FF',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: greenIcon: {
    greenIcon: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#DDF8E9',
        backgroundColor: '#DDF8E9',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: exerciseInfo: {
    exerciseInfo: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 12,
        marginLeft: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: exerciseName: {
    exerciseName: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tags: {
    tags: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 5,
        gap: 5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 9,
        marginTop: 9,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: tag: {
    tag: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF0F7',
        backgroundColor: '#EAF0F7',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 4,
        borderRadius: 4,
        // Continua a instrução iniciada nas linhas anteriores: color: '#536275',
        color: '#536275',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 10,
        fontSize: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 7,
        paddingHorizontal: 7,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 5,
        paddingVertical: 5,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: prescription: {
    prescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#68778E',
        color: '#68778E',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 7,
        marginTop: 7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: checkbox: {
    checkbox: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#B6C4D5',
        borderColor: '#B6C4D5',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 6,
        borderRadius: 6,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.5,
        borderWidth: 1.5,
        // Continua a instrução iniciada nas linhas anteriores: height: 25,
        height: 25,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 25,
        width: 25,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: checkboxSelected: {
    checkboxSelected: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1471E6',
        backgroundColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#1471E6',
        borderColor: '#1471E6',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: selectionSummary: {
    selectionSummary: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F2FF',
        backgroundColor: '#E8F2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 17,
        marginTop: 17,
        // Continua a instrução iniciada nas linhas anteriores: padding: 12,
        padding: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: selectionCount: {
    selectionCount: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1471E6',
        backgroundColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 22,
        borderRadius: 22,
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: selectionCountText: {
    selectionCountText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: summaryTitle: {
    summaryTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 12,
        marginLeft: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: summaryDescription: {
    summaryDescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 11,
        fontSize: 11,
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 12,
        marginLeft: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 4,
        marginTop: 4,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: addButton: {
    addButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1471E6',
        backgroundColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 9,
        borderRadius: 9,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 17,
        gap: 17,
        // Continua a instrução iniciada nas linhas anteriores: height: 54,
        height: 54,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 21,
        marginTop: 21,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: addButtonText: {
    addButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
