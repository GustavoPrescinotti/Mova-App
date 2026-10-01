import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
import {
    ActivityIndicator,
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
import { listExercises } from '../services/fisioterapeuta/exercicios';

const JOINT_FILTERS = [
    'Todos',
    'Joelho',
    'Ombro',
    'Coluna',
    'Quadril',
    'Cotovelo',
    'Tornozelo',
];

const JOINT_THEMES = {
    joelho: { icon: 'human-handsup', color: '#0058BC', bg: '#E8F2FF' },
    ombro: { icon: 'arm-flex-outline', color: '#00875A', bg: '#E8F8F0' },
    coluna: { icon: 'human', color: '#7C3AED', bg: '#F3E8FF' },
    quadril: { icon: 'run-fast', color: '#D97706', bg: '#FEF3C7' },
    cotovelo: { icon: 'arm-flex', color: '#EA580C', bg: '#FFEDD5' },
    tornozelo: { icon: 'walk', color: '#0284C7', bg: '#E0F2FE' },
    padrao: { icon: 'dumbbell', color: '#0058BC', bg: '#E8F2FF' },
};

function getJointTheme(jointName = '') {
    const key = String(jointName || '').toLowerCase().trim();
    return JOINT_THEMES[key] || JOINT_THEMES.padrao;
}

function mapExercise(exercise) {
    const jointTheme = getJointTheme(exercise.articulacao);

    return {
        id: exercise.id_exercicio,
        name: exercise.nome || 'Exercício sem nome',
        observationPoint: exercise.articulacao || 'Geral',
        category: exercise.articulacao || 'Geral',
        initialAngle: exercise.angulo_inicial,
        angle: exercise.angulo_final ? `${exercise.angulo_final}°` : '180°',
        tolerance: exercise.tolerancia ? `±${exercise.tolerancia}°` : '±5°',
        description: exercise.orientacao || '',
        series: exercise.series || 3,
        repetitions: exercise.repeticoes || 12,
        duration: exercise.tempo ? `${exercise.tempo} min` : null,
        icon: jointTheme.icon,
        iconColor: jointTheme.color,
        iconBackground: jointTheme.bg,
    };
}

export default function ExerciciosFisioterapeuta({ navigation }) {
    const [searchText, setSearchText] = useState('');
    const [selectedJoint, setSelectedJoint] = useState('Todos');
    const [exercises, setExercises] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const loadExercises = useCallback(async ({ refresh = false } = {}) => {
        if (refresh) setRefreshing(true);
        else setIsLoading(true);

        try {
            const response = await listExercises();
            setExercises((response || []).map(mapExercise));
            setErrorMessage('');
        } catch (error) {
            setErrorMessage(error.message || 'Não foi possível carregar os exercícios.');
        } finally {
            setIsLoading(false);
            setRefreshing(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadExercises();
        }, [loadExercises]),
    );

    // Filtra por busca e por articulação selecionada
    const filteredExercises = useMemo(() => {
        const query = searchText.trim().toLowerCase();

        return exercises.filter((item) => {
            const matchesJoint =
                selectedJoint === 'Todos' ||
                item.observationPoint.toLowerCase().includes(selectedJoint.toLowerCase());

            const matchesQuery =
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.observationPoint.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query);

            return matchesJoint && matchesQuery;
        });
    }, [exercises, searchText, selectedJoint]);

    // Estatísticas rápidas do catálogo
    const stats = useMemo(() => {
        const total = exercises.length;
        const distinctJoints = new Set(
            exercises.map((e) => e.observationPoint).filter(Boolean),
        ).size;
        return {
            total,
            joints: distinctJoints || (total > 0 ? 1 : 0),
        };
    }, [exercises]);

    return (
        <SafeAreaView edges={['top']} style={styles.container}>
            <StatusBar backgroundColor="#F6FAFD" barStyle="dark-content" />

            <ProfessionalHeader navigation={navigation} />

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
                {/* Título e Ação Rápida */}
                <View style={styles.titleRow}>
                    <View>
                        <Text style={styles.screenTitle}>Catálogo de Exercícios</Text>
                        <Text style={styles.screenSubtitle}>
                            Gerencie os movimentos e protocolos dos seus pacientes
                        </Text>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('CadastrarExercicio')}
                        style={styles.newButtonHeader}
                    >
                        <Feather color="#FFFFFF" name="plus" size={16} />
                        <Text style={styles.newButtonHeaderText}>Novo</Text>
                    </TouchableOpacity>
                </View>

                {/* Métricas Rápidas */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBadge, { backgroundColor: '#E8F2FF' }]}>
                            <Feather color="#0058BC" name="activity" size={18} />
                        </View>
                        <View>
                            <Text style={styles.statNumber}>{stats.total}</Text>
                            <Text style={styles.statLabel}>Exercícios</Text>
                        </View>
                    </View>

                    <View style={styles.statCard}>
                        <View style={[styles.statIconBadge, { backgroundColor: '#E8F8F0' }]}>
                            <MaterialCommunityIcons color="#00875A" name="human-handsup" size={20} />
                        </View>
                        <View>
                            <Text style={styles.statNumber}>{stats.joints}</Text>
                            <Text style={styles.statLabel}>Articulações</Text>
                        </View>
                    </View>

                    <View style={styles.statCard}>
                        <View style={[styles.statIconBadge, { backgroundColor: '#FEF3C7' }]}>
                            <Feather color="#D97706" name="check-circle" size={18} />
                        </View>
                        <View>
                            <Text style={styles.statNumber}>100%</Text>
                            <Text style={styles.statLabel}>Ativos</Text>
                        </View>
                    </View>
                </View>

                {/* Campo de Busca */}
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
                    {searchText.length > 0 && (
                        <TouchableOpacity
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            onPress={() => setSearchText('')}
                        >
                            <Feather color="#64748B" name="x-circle" size={16} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Filtro por Articulação */}
                <ScrollView
                    contentContainerStyle={styles.filterScroll}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                >
                    {JOINT_FILTERS.map((joint) => {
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

                {/* Lista de Exercícios */}
                <View style={styles.listHeader}>
                    <Text style={styles.listHeaderTitle}>Exercícios Cadastrados</Text>
                    <Text style={styles.listCount}>
                        {filteredExercises.length} {filteredExercises.length === 1 ? 'item' : 'itens'}
                    </Text>
                </View>

                {isLoading && (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator color="#0058BC" size="small" />
                        <Text style={styles.loadingText}>Carregando catálogo...</Text>
                    </View>
                )}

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

                {!isLoading && filteredExercises.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <View style={styles.emptyIconCircle}>
                            <Feather color="#94A3B8" name="folder" size={32} />
                        </View>
                        <Text style={styles.emptyTitle}>Nenhum exercício encontrado</Text>
                        <Text style={styles.emptySubtitle}>
                            {searchText || selectedJoint !== 'Todos'
                                ? 'Tente ajustar os filtros ou a busca digitada.'
                                : 'Cadastre seu primeiro exercício para começar.'}
                        </Text>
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
                    <View style={styles.exerciseList}>
                        {filteredExercises.map((exercise) => (
                            <ExerciseCard
                                key={exercise.id}
                                exercise={exercise}
                                onPress={() => navigation.navigate('EditarExercicio', { exercise })}
                            />
                        ))}
                    </View>
                )}
            </ScrollView>

            {/* Botão Flutuante (FAB) */}
            <TouchableOpacity
                accessibilityLabel="Cadastrar novo exercício"
                activeOpacity={0.88}
                onPress={() => navigation.navigate('CadastrarExercicio')}
                style={styles.floatingButton}
            >
                <Feather color="#FFFFFF" name="plus" size={26} />
            </TouchableOpacity>

            <MenuFisioterapeuta activeTab="Exercicios" navigation={navigation} />
        </SafeAreaView>
    );
}

function ProfessionalHeader({ navigation }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity
                accessibilityLabel="Abrir perfil"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Perfil', { isFisioterapeuta: true })}
                style={styles.profileButton}
            >
                <Feather color="#075FC5" name="user" size={20} />
            </TouchableOpacity>
            <AppLogo style={styles.logo} />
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

function ExerciseCard({ exercise, onPress }) {
    return (
        <TouchableOpacity
            activeOpacity={0.88}
            onPress={onPress}
            style={styles.card}
        >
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

            <View style={styles.cardDetails}>
                <View style={styles.cardHeaderRow}>
                    <Text numberOfLines={1} style={styles.cardName}>
                        {exercise.name}
                    </Text>
                </View>

                <View style={styles.cardBadgesRow}>
                    <View style={styles.jointBadge}>
                        <Text style={styles.jointBadgeText}>
                            {exercise.observationPoint}
                        </Text>
                    </View>

                    <View style={styles.paramBadge}>
                        <Feather color="#64748B" name="repeat" size={11} />
                        <Text style={styles.paramBadgeText}>
                            {exercise.series}x{exercise.repetitions}
                        </Text>
                    </View>

                    {exercise.angle ? (
                        <View style={styles.paramBadge}>
                            <Feather color="#64748B" name="compass" size={11} />
                            <Text style={styles.paramBadgeText}>
                                {exercise.angle} {exercise.tolerance}
                            </Text>
                        </View>
                    ) : null}
                </View>

                {exercise.description ? (
                    <Text numberOfLines={1} style={styles.cardDescription}>
                        {exercise.description}
                    </Text>
                ) : null}
            </View>

            <View style={styles.cardAction}>
                <Feather color="#94A3B8" name="edit-2" size={16} />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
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
    bellButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    content: {
        paddingBottom: 96,
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    titleRow: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    screenTitle: {
        color: '#101820',
        fontSize: 24,
        fontWeight: '800',
        letterSpacing: -0.4,
    },
    screenSubtitle: {
        color: '#64748B',
        fontSize: 12.5,
        marginTop: 3,
    },
    newButtonHeader: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    newButtonHeaderText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    statsRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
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
    statIconBadge: {
        alignItems: 'center',
        borderRadius: 10,
        height: 34,
        justifyContent: 'center',
        width: 34,
    },
    statNumber: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
    },
    statLabel: {
        color: '#64748B',
        fontSize: 10.5,
        fontWeight: '600',
    },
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
    searchInput: {
        color: '#101820',
        flex: 1,
        fontSize: 13.5,
        marginLeft: 8,
        paddingVertical: 4,
    },
    filterScroll: {
        gap: 8,
        marginBottom: 18,
        paddingRight: 10,
    },
    filterChip: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 18,
        borderWidth: 1,
        paddingHorizontal: 14,
        paddingVertical: 6,
    },
    filterChipActive: {
        backgroundColor: '#0058BC',
        borderColor: '#0058BC',
    },
    filterChipText: {
        color: '#475569',
        fontSize: 12,
        fontWeight: '600',
    },
    filterChipTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    listHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    listHeaderTitle: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
    },
    listCount: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    exerciseList: {
        gap: 10,
    },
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
    cardIconBox: {
        alignItems: 'center',
        borderRadius: 12,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    cardDetails: {
        flex: 1,
        marginLeft: 12,
        marginRight: 6,
    },
    cardHeaderRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardName: {
        color: '#101820',
        fontSize: 15,
        fontWeight: '700',
    },
    cardBadgesRow: {
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginTop: 5,
    },
    jointBadge: {
        backgroundColor: '#EBF3FF',
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    jointBadgeText: {
        color: '#0058BC',
        fontSize: 10.5,
        fontWeight: '700',
    },
    paramBadge: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 6,
        flexDirection: 'row',
        gap: 3,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    paramBadgeText: {
        color: '#475569',
        fontSize: 10.5,
        fontWeight: '600',
    },
    cardDescription: {
        color: '#64748B',
        fontSize: 11.5,
        marginTop: 5,
    },
    cardAction: {
        alignItems: 'center',
        height: 32,
        justifyContent: 'center',
        width: 32,
    },
    loadingContainer: {
        alignItems: 'center',
        gap: 8,
        paddingVertical: 28,
    },
    loadingText: {
        color: '#64748B',
        fontSize: 13,
    },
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
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 12.5,
    },
    emptyContainer: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 16,
        borderWidth: 1,
        padding: 28,
    },
    emptyIconCircle: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 28,
        height: 56,
        justifyContent: 'center',
        marginBottom: 12,
        width: 56,
    },
    emptyTitle: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
    },
    emptySubtitle: {
        color: '#64748B',
        fontSize: 12.5,
        marginTop: 4,
        textAlign: 'center',
    },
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
    emptyButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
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
