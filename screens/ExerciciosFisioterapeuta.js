import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useCallback, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import { listExercises } from '../services/fisioterapeuta/exercicios';

const ICON_STYLES = [
    { icon: 'human-handsup', color: '#0867CF', background: '#D6E3FA' },
    { icon: 'run-fast', color: '#087C53', background: '#DDF8E9' },
    { icon: 'arm-flex-outline', color: '#5B55C9', background: '#D8E2FF' },
];

function mapExercise(exercise, index) {
    const iconStyle = ICON_STYLES[index % ICON_STYLES.length];

    return {
        id: exercise.id_exercicio,
        name: exercise.nome,
        observationPoint: exercise.articulacao,
        category: exercise.articulacao,
        initialAngle: exercise.angulo_inicial,
        angle: exercise.angulo_final,
        tolerance: exercise.tolerancia,
        description: exercise.orientacao || '',
        series: exercise.series || '3',
        repetitions: exercise.repeticoes || '12',
        duration: exercise.tempo ? `${exercise.tempo} min` : '',
        icon: iconStyle.icon,
        iconColor: iconStyle.color,
        iconBackground: iconStyle.background,
    };
}

export default function ExerciciosFisioterapeuta({ navigation }) {
    const [searchText, setSearchText] = useState('');
    const [exercises, setExercises] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    const loadExercises = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await listExercises();
            setExercises((response || []).map(mapExercise));
            setErrorMessage('');
        } catch (error) {
            setErrorMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        loadExercises();
    }, [loadExercises]));

    const filteredExercises = useMemo(() => {
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');

        if (!normalizedSearch) return exercises;

        return exercises.filter((exercise) => (
            exercise.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch)
        ));
    }, [exercises, searchText]);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFD" />

            <ProfessionalHeader navigation={navigation} />

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Exercícios</Text>

                <View style={styles.searchField}>
                    <Feather name="search" size={19} color="#64748B" />
                    <TextInput
                        onChangeText={setSearchText}
                        placeholder="Buscar exercício"
                        placeholderTextColor="#94A3B8"
                        style={styles.searchInput}
                        value={searchText}
                    />
                </View>

                <View style={styles.metrics}>
                    <MetricCard icon="activity" label="Exercícios" value={exercises.length} />
                    <MetricCard icon="users" label="Em uso" value={exercises.length} />
                </View>

                <Text style={styles.sectionTitle}>Catálogo de exercícios</Text>

                <View style={styles.exerciseList}>
                    {isLoading ? <ActivityIndicator color="#1471E6" /> : null}
                    {errorMessage ? (
                        <TouchableOpacity onPress={loadExercises} style={styles.errorBanner}>
                            <Text style={styles.errorText}>{errorMessage}</Text>
                            <Feather name="refresh-cw" size={16} color="#B42318" />
                        </TouchableOpacity>
                    ) : null}
                    {filteredExercises.map((exercise) => (
                        <ExerciseCard
                            key={exercise.id}
                            exercise={exercise}
                            onPress={() => navigation.navigate('EditarExercicio', { exercise })}
                        />
                    ))}
                </View>
            </ScrollView>

            <TouchableOpacity
                accessibilityLabel="Cadastrar exercício"
                activeOpacity={0.85}
                onPress={() => navigation.navigate('CadastrarExercicio')}
                style={styles.floatingButton}
            >
                <Feather name="plus" size={27} color="#FFFFFF" />
            </TouchableOpacity>

            <MenuFisioterapeuta activeTab="Exercicios" navigation={navigation} />
        </SafeAreaView>
    );
}

function ProfessionalHeader({ navigation }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity
                accessibilityLabel="Voltar ao painel"
                onPress={() => navigation.navigate('DashboardFisioterapeuta')}
                style={styles.profileButton}
            >
                <Feather name="user" size={20} color="#075FC5" />
            </TouchableOpacity>
            <AppLogo style={styles.logo} />
            <TouchableOpacity accessibilityLabel="Notificações" style={styles.bellButton}>
                <Feather name="bell" size={20} color="#075FC5" />
            </TouchableOpacity>
        </View>
    );
}

function MetricCard({ icon, label, value }) {
    return (
        <View style={styles.metricCard}>
            <View style={styles.metricIcon}>
                <Feather name={icon} size={20} color="#0867CF" />
            </View>
            <Text style={styles.metricValue}>{value}</Text>
            <Text style={styles.metricLabel}>{label}</Text>
        </View>
    );
}

function ExerciseCard({ exercise, onPress }) {
    return (
        <TouchableOpacity activeOpacity={0.84} onPress={onPress} style={styles.exerciseCard}>
            <View style={[
                styles.exerciseIcon,
                { backgroundColor: exercise.iconBackground },
            ]}>
                <MaterialCommunityIcons
                    color={exercise.iconColor}
                    name={exercise.icon}
                    size={29}
                />
            </View>

            <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Text style={styles.exerciseCategory}>{exercise.category}</Text>
                <View style={styles.tags}>
                    <Text style={styles.tag}>{exercise.duration}</Text>
                    <Text style={styles.tag}>{exercise.repetitions}</Text>
                </View>
            </View>

            <Feather name="chevron-right" size={21} color="#64748B" />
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
        paddingBottom: 116,
        paddingHorizontal: 16,
        paddingTop: 13,
    },
    title: {
        color: '#171C1F',
        fontSize: 25,
        fontWeight: '800',
        marginBottom: 14,
    },
    searchField: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#DFE3E6',
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        height: 45,
        paddingHorizontal: 14,
    },
    searchInput: {
        color: '#27364A',
        flex: 1,
        fontSize: 14,
        height: '100%',
        marginLeft: 9,
    },
    metrics: {
        flexDirection: 'row',
        gap: 16,
        marginTop: 24,
    },
    metricCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        elevation: 1,
        flex: 1,
        height: 88,
        justifyContent: 'center',
        paddingHorizontal: 17,
        shadowColor: '#9AA9BA',
        shadowOpacity: 0.07,
        shadowRadius: 8,
    },
    metricIcon: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderRadius: 16,
        height: 32,
        justifyContent: 'center',
        marginBottom: 5,
        width: 32,
    },
    metricValue: {
        color: '#172239',
        fontSize: 23,
        fontWeight: '800',
    },
    metricLabel: {
        color: '#64748B',
        fontSize: 11,
        marginTop: 1,
    },
    sectionTitle: {
        color: '#10264A',
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 13,
        marginTop: 33,
    },
    exerciseList: {
        gap: 16,
    },
    exerciseCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        elevation: 1,
        flexDirection: 'row',
        height: 85,
        paddingHorizontal: 16,
        shadowColor: '#9AA9BA',
        shadowOpacity: 0.06,
        shadowRadius: 8,
    },
    exerciseIcon: {
        alignItems: 'center',
        borderRadius: 8,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    exerciseInfo: {
        flex: 1,
        marginLeft: 16,
    },
    exerciseName: {
        color: '#172239',
        fontSize: 14,
        fontWeight: '800',
    },
    exerciseCategory: {
        color: '#64748B',
        fontSize: 11,
        marginTop: 2,
    },
    tags: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 6,
    },
    tag: {
        backgroundColor: '#F0F4F7',
        borderRadius: 4,
        color: '#536275',
        fontSize: 10,
        fontWeight: '600',
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    floatingButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 16,
        bottom: 81,
        elevation: 5,
        height: 56,
        justifyContent: 'center',
        position: 'absolute',
        right: 16,
        width: 56,
    },
    errorBanner: {
        alignItems: 'center',
        backgroundColor: '#FEF3F2',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 10,
        padding: 12,
    },
    errorText: {
        color: '#B42318',
        flex: 1,
        fontSize: 12,
    },
});
