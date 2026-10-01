import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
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

const EXERCISES = [
    {
        id: 'alongamento',
        name: 'Alongamento de pernas',
        category: 'Mobilidade',
        duration: '8 min',
        repetitions: '3 x 12',
        icon: 'human-handsup',
        iconColor: '#0867CF',
        iconBackground: '#D6E3FA',
    },
    {
        id: 'joelho',
        name: 'Fortalecimento do joelho',
        category: 'Fortalecimento',
        duration: '12 min',
        repetitions: '3 x 10',
        icon: 'run-fast',
        iconColor: '#087C53',
        iconBackground: '#DDF8E9',
    },
    {
        id: 'ombros',
        name: 'Mobilidade de ombros',
        category: 'Mobilidade',
        duration: '10 min',
        repetitions: '2 x 15',
        icon: 'arm-flex-outline',
        iconColor: '#5B55C9',
        iconBackground: '#D8E2FF',
    },
];

export default function ExerciciosFisioterapeuta({ navigation }) {
    const [searchText, setSearchText] = useState('');

    const filteredExercises = useMemo(() => {
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');

        if (!normalizedSearch) return EXERCISES;

        return EXERCISES.filter((exercise) => (
            exercise.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch)
        ));
    }, [searchText]);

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
                    <MetricCard icon="activity" label="Exercícios" value="24" />
                    <MetricCard icon="users" label="Em uso" value="18" />
                </View>

                <Text style={styles.sectionTitle}>Catálogo de exercícios</Text>

                <View style={styles.exerciseList}>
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
});
