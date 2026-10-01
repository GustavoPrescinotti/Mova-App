import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';

const EXERCISES = [
    {
        id: 'alongamento',
        title: 'Alongamento de pernas',
        description: 'Melhore sua flexibilidade e reduza a tensão muscular.',
        duration: '8 min',
        icon: 'human-handsup',
        iconColor: '#1976E9',
        iconBackground: '#E8F1FF',
    },
    {
        id: 'fortalecimento',
        title: 'Fortalecimento do joelho',
        description: 'Exercícios para fortalecer e estabilizar a articulação.',
        duration: '12 min',
        icon: 'run-fast',
        iconColor: '#13A66A',
        iconBackground: '#E7F8F0',
    },
    {
        id: 'mobilidade',
        title: 'Mobilidade de ombros',
        description: 'Movimentos leves para ampliar a mobilidade dos ombros.',
        duration: '10 min',
        icon: 'arm-flex-outline',
        iconColor: '#7C5CE1',
        iconBackground: '#F0ECFF',
    },
];

export default function Exercicios({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFD" />
            <PatientHeader navigation={navigation} />

            <ScrollView
                bounces={false}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Exercícios</Text>
                <Text style={styles.subtitle}>
                    Siga seu plano de tratamento e complete os exercícios de hoje.
                </Text>

                <DailyProgress />

                <Text style={styles.sectionTitle}>Seu plano</Text>
                <View style={styles.exerciseList}>
                    {EXERCISES.map((exercise) => (
                        <ExerciseCard key={exercise.id} exercise={exercise} />
                    ))}
                </View>
            </ScrollView>

            <MenuUsuario activeTab="Exercises" navigation={navigation} />
        </SafeAreaView>
    );
}

function PatientHeader({ navigation }) {
    return (
        <View style={styles.header}>
            <TouchableOpacity
                accessibilityLabel="Abrir perfil"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Perfil')}
                style={styles.avatarButton}
            >
                <Feather name="user" size={20} color="#0867CF" />
            </TouchableOpacity>
            <AppLogo style={styles.logo} />
            <TouchableOpacity
                accessibilityLabel="Abrir notificações"
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Notificacoes')}
                style={styles.bellButton}
            >
                <Feather name="bell" size={21} color="#0867CF" />
            </TouchableOpacity>
        </View>
    );
}

function DailyProgress() {
    return (
        <View style={styles.progressSummary}>
            <View style={styles.summaryIcon}>
                <Feather name="activity" size={19} color="#0867CF" />
            </View>
            <View style={styles.summaryCopy}>
                <Text style={styles.summaryTitle}>Exercícios de hoje</Text>
                <Text style={styles.summaryDescription}>Você concluiu 2 de 5 exercícios.</Text>
            </View>
            <Text style={styles.summaryValue}>2/5</Text>
        </View>
    );
}

function ExerciseCard({ exercise }) {
    return (
        <TouchableOpacity
            accessibilityLabel={`Abrir ${exercise.title}`}
            activeOpacity={0.84}
            style={styles.exerciseCard}
        >
            <View style={[
                styles.exerciseArtwork,
                { backgroundColor: exercise.iconBackground },
            ]}>
                <MaterialCommunityIcons
                    color={exercise.iconColor}
                    name={exercise.icon}
                    size={43}
                />
            </View>

            <View style={styles.exerciseInfo}>
                <Text numberOfLines={2} style={styles.exerciseTitle}>
                    {exercise.title}
                </Text>
                <Text numberOfLines={2} style={styles.exerciseDescription}>
                    {exercise.description}
                </Text>
                <View style={styles.durationRow}>
                    <Feather name="clock" size={13} color="#64748B" />
                    <Text style={styles.durationText}>{exercise.duration}</Text>
                </View>
            </View>

            <View style={styles.playButton}>
                <Feather name="play" size={16} color="#FFFFFF" />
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
    avatarButton: {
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
        transform: [{ translateX: -46 }],
        width: 92,
    },
    bellButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    content: {
        paddingBottom: 24,
        paddingHorizontal: 16,
        paddingTop: 25,
    },
    title: {
        color: '#10264A',
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    subtitle: {
        color: '#64748B',
        fontSize: 14,
        lineHeight: 21,
        marginTop: 8,
        maxWidth: 310,
    },
    progressSummary: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E1E9F2',
        borderRadius: 16,
        borderWidth: 1,
        elevation: 2,
        flexDirection: 'row',
        marginTop: 25,
        padding: 16,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
    },
    summaryIcon: {
        alignItems: 'center',
        backgroundColor: '#E9F2FF',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    summaryCopy: {
        flex: 1,
        marginLeft: 12,
    },
    summaryTitle: {
        color: '#10264A',
        fontSize: 15,
        fontWeight: '700',
    },
    summaryDescription: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 3,
    },
    summaryValue: {
        color: '#1471E6',
        fontSize: 18,
        fontWeight: '800',
    },
    sectionTitle: {
        color: '#10264A',
        fontSize: 19,
        fontWeight: '800',
        marginBottom: 12,
        marginTop: 27,
    },
    exerciseList: {
        gap: 14,
    },
    exerciseCard: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E1E9F2',
        borderRadius: 16,
        borderWidth: 1,
        elevation: 1,
        flexDirection: 'row',
        minHeight: 135,
        padding: 14,
        shadowColor: '#9AA9BA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
    },
    exerciseArtwork: {
        alignItems: 'center',
        borderRadius: 14,
        height: 80,
        justifyContent: 'center',
        overflow: 'hidden',
        width: 80,
    },
    exerciseInfo: {
        alignSelf: 'stretch',
        flex: 1,
        justifyContent: 'center',
        marginHorizontal: 12,
    },
    exerciseTitle: {
        color: '#10264A',
        fontSize: 15,
        fontWeight: '800',
        lineHeight: 20,
    },
    exerciseDescription: {
        color: '#64748B',
        fontSize: 12,
        lineHeight: 17,
        marginTop: 4,
    },
    durationRow: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 5,
        marginTop: 9,
    },
    durationText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },
    playButton: {
        alignItems: 'center',
        backgroundColor: '#1471E6',
        borderRadius: 18,
        height: 36,
        justifyContent: 'center',
        width: 36,
    },
});
