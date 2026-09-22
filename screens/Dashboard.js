import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';

export default function Dashboard({ navigation, userPerformance }) {
    const [activeTab, setActiveTab] = useState('Home');

    const data = userPerformance || {};

    const nomeUsuario = data.nome ? `, ${data.nome}` : '';
    const progressoGeral = data.progressoGeral ?? 0;
    const faseAtual = data.faseAtual || 'Sem fase definida';
    const exerciciosConcluidos = data.exerciciosConcluidos ?? 0;
    const exerciciosTotal = data.exerciciosTotal ?? 0;
    const exerciciosPendentes = data.exerciciosPendentes ?? 0;
    const quandoConsulta = data.proximaConsulta?.quando || 'Sem agendamento';
    const detalheConsulta =
        data.proximaConsulta?.horario && data.proximaConsulta?.tipo
            ? `${data.proximaConsulta.horario} - ${data.proximaConsulta.tipo}`
            : 'Nenhuma consulta marcada';

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >

                <View style={styles.header}>
                    <TouchableOpacity style={styles.avatarButton}>
                        <Text style={styles.avatarText}>
                            {data.nome ? data.nome.charAt(0).toUpperCase() : '-'}
                        </Text>
                    </TouchableOpacity>

                    <Image
                        source={require('../assets/Logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />

                    <TouchableOpacity style={styles.iconButton}>
                        <View style={styles.notificationDot} />
                    </TouchableOpacity>
                </View>


                <View style={styles.greetingSection}>
                    <Text style={styles.greetingTitle}>Olá{nomeUsuario}!</Text>
                    <Text style={styles.greetingSubtitle}>
                        Acompanhe aqui o seu progresso diário.
                    </Text>
                </View>


                <View style={styles.card}>
                    <View style={styles.cardHeaderRow}>
                        <Text style={styles.cardTitle}>Progresso Geral</Text>
                    </View>

                    <View style={styles.progressCircleContainer}>
                        <View style={styles.progressCircleDashed}>
                            <Text style={styles.progressValue}>{progressoGeral}%</Text>
                        </View>
                    </View>

                    <Text style={styles.phaseText}>{faseAtual}</Text>
                </View>


                <View style={styles.row}>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.metricNumber}>
                            {exerciciosConcluidos}/{exerciciosTotal}
                        </Text>
                        <Text style={styles.metricLabel}>Exercícios hoje</Text>
                    </View>

                    <View style={[styles.card, styles.halfCard, styles.blueCard]}>
                        <Text style={styles.blueCardTitle}>{quandoConsulta}</Text>
                        <Text style={styles.blueCardSubtitle}>{detalheConsulta}</Text>
                    </View>
                </View>


                <View style={styles.card}>
                    <Text style={styles.actionTitle}>Continue seu tratamento</Text>
                    <Text style={styles.actionSubtitle}>
                        {exerciciosPendentes > 0
                            ? `Você tem ${exerciciosPendentes} exercícios pendentes para completar sua meta diária.`
                            : 'Nenhum exercício pendente no momento.'}
                    </Text>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        activeOpacity={0.85}
                        onPress={() => navigation?.navigate('Exercicios')}
                    >
                        <Text style={styles.primaryButtonText}>Ver exercícios  →</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <MenuUsuario
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                navigation={navigation}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    avatarButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1363DF',
    },
    logo: {
        width: 100,
        height: 35,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    notificationDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#1363DF',
    },
    greetingSection: {
        marginBottom: 20,
    },
    greetingTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: '#0D172A',
        marginBottom: 4,
    },
    greetingSubtitle: {
        fontSize: 14,
        color: '#64748B',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0D172A',
    },
    progressCircleContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 18,
    },
    progressCircleDashed: {
        width: 110,
        height: 110,
        borderRadius: 55,
        borderWidth: 4,
        borderColor: '#1363DF',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressValue: {
        fontSize: 26,
        fontWeight: '800',
        color: '#0D172A',
    },
    phaseText: {
        textAlign: 'center',
        fontSize: 13,
        color: '#64748B',
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfCard: {
        flex: 0.48,
        padding: 16,
        justifyContent: 'center',
        minHeight: 110,
    },
    metricNumber: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0D172A',
    },
    metricLabel: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 4,
    },
    blueCard: {
        backgroundColor: '#1363DF',
        borderColor: '#1363DF',
    },
    blueCardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    blueCardSubtitle: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.85)',
        marginTop: 4,
    },
    actionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#0D172A',
        marginBottom: 6,
    },
    actionSubtitle: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
        marginBottom: 20,
    },
    primaryButton: {
        width: '100%',
        height: 48,
        backgroundColor: '#0056C6',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});