// Dashboard exibido para pacientes após o login.
import { Feather } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import LogoutButton from '../components/LogoutButton/LogoutButton';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import { getSession } from '../services/usuario/usuarioStorage';

// Valores usados como demonstração enquanto não há dados reais de desempenho.
const DEFAULT_PERFORMANCE = {
    progressoGeral: 65,
    faseAtual: 'Fase 2: Fortalecimento',
    exerciciosConcluidos: 2,
    exerciciosTotal: 5,
    exerciciosPendentes: 3,
    proximaConsulta: {
        quando: 'Amanhã',
        horario: '10:00',
        tipo: 'Fisioterapia',
    },
};

// Recebe navegação, rota e dados opcionais de desempenho do paciente.
export default function Dashboard({ navigation, route, userPerformance }) {
    // Controla a aba selecionada no menu inferior.
    const [activeTab, setActiveTab] = useState('Home');
    // Começa com o nome recebido pela navegação e o atualiza pela sessão salva.
    const [nomeUsuario, setNomeUsuario] = useState(route?.params?.nome || 'João');
    const [loadingSession, setLoadingSession] = useState(true);

    // Busca o nome salvo após um login anterior.
    useEffect(() => {
        let isMounted = true;

        async function loadSession() {
            try {
                const session = await getSession();

                if (isMounted && session?.user?.name) {
                    setNomeUsuario(session.user.name);
                }
            } finally {
                if (isMounted) {
                    setLoadingSession(false);
                }
            }
        }

        loadSession();

        return () => {
            isMounted = false;
        };
    }, []);

    const performance = useMemo(
        () => ({ ...DEFAULT_PERFORMANCE, ...userPerformance }),
        [userPerformance],
    );
    const { proximaConsulta } = performance;

    // Trata temporariamente o botão de exercícios até existir a tela correspondente.
    const handleTreatmentPress = () => {
        Alert.alert('Exercícios', 'A tela de exercícios será conectada aqui assim que estiver disponível.');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />

            {/* Área rolável que contém as informações do paciente. */}
            <ScrollView
                bounces={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Cabeçalho com perfil, logo e notificações. */}
                <View style={styles.header}>
                    <TouchableOpacity
                        accessibilityLabel="Abrir perfil"
                        onPress={() => navigation?.navigate('Perfil', { nome: nomeUsuario })}
                        style={styles.avatarButton}
                    >
                        <Feather name="user" size={19} color="#0867CF" />
                    </TouchableOpacity>

                    <AppLogo style={styles.logo} />

                    <View style={styles.headerActions}>
                        <TouchableOpacity accessibilityLabel="Notificações" style={styles.bellButton}>
                            <Feather name="bell" size={19} color="#075FC5" />
                        </TouchableOpacity>
                        <LogoutButton navigation={navigation} />
                    </View>
                </View>

                {/* Saudação personalizada com o nome salvo. */}
                <View style={styles.greetingSection}>
                    <Text style={styles.greetingTitle}>Olá, {nomeUsuario || 'João'}!</Text>
                    <Text style={styles.greetingSubtitle}>
                        Seu progresso está excelente. Continue assim!
                    </Text>
                </View>

                {/* Cartão principal que resume o progresso no tratamento. */}
                <View style={styles.progressCard}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>Progresso Geral</Text>
                        <Feather name="trending-up" size={20} color="#0867CF" />
                    </View>

                    <View style={styles.progressRing}>
                        <View style={[styles.progressSegment, styles.segmentTop]} />
                        <View style={[styles.progressSegment, styles.segmentRight]} />
                        <View style={[styles.progressSegment, styles.segmentBottom]} />
                        <View style={[styles.progressSegment, styles.segmentLeft]} />
                        <Text style={styles.progressValue}>{performance.progressoGeral}%</Text>
                    </View>

                    <Text style={styles.phaseText}>{performance.faseAtual}</Text>
                </View>

                {/* Mostra exercícios do dia e a próxima consulta lado a lado. */}
                <View style={styles.summaryRow}>
                    <View style={[styles.summaryCard, styles.exerciseCard]}>
                        <View style={styles.smallIconCircle}>
                            <Feather name="activity" size={17} color="#0867CF" />
                        </View>
                        <Text style={styles.exerciseValue}>
                            {performance.exerciciosConcluidos}/{performance.exerciciosTotal}
                        </Text>
                        <Text style={styles.exerciseCaption}>Exercícios hoje</Text>
                    </View>

                    <View style={[styles.summaryCard, styles.appointmentCard]}>
                        <View style={[styles.smallIconCircle, styles.calendarCircle]}>
                            <Feather name="calendar" size={17} color="#FFFFFF" />
                        </View>
                        <Text style={styles.appointmentTitle}>{proximaConsulta.quando}</Text>
                        <Text style={styles.appointmentCaption}>
                            {proximaConsulta.horario} - {proximaConsulta.tipo}
                        </Text>
                    </View>
                </View>

                {/* Direciona o paciente para os exercícios pendentes. */}
                <View style={styles.treatmentCard}>
                    <Text style={styles.treatmentTitle}>Continue seu tratamento</Text>
                    <Text style={styles.treatmentSubtitle}>
                        Você tem {performance.exerciciosPendentes} exercícios pendentes para completar sua meta diária.
                    </Text>

                    <TouchableOpacity
                        style={styles.treatmentButton}
                        activeOpacity={0.85}
                        onPress={handleTreatmentPress}
                    >
                        <Text style={styles.treatmentButtonText}>Ver exercícios</Text>
                        <Feather name="arrow-right" size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                {/* Mostra um indicador discreto durante a leitura da sessão. */}
                {loadingSession && (
                    <View style={styles.loadingSession}>
                        <ActivityIndicator size="small" color="#0867CF" />
                    </View>
                )}
            </ScrollView>

            {/* Menu fixo na parte inferior da tela. */}
            <MenuUsuario
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                navigation={navigation}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    // Fundo e dimensão principal do dashboard.
    container: {
        flex: 1,
        backgroundColor: '#F6F9FD',
    },
    // Espaçamentos do conteúdo rolável.
    scrollContent: {
        paddingHorizontal: 17,
        paddingTop: 10,
        paddingBottom: 24,
    },
    // Organiza os controles do cabeçalho em uma linha.
    header: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
    },
    avatarButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#E6F1FC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -46 }],
        width: 92,
        height: 39,
    },
    headerActions: {
        alignItems: 'center',
        flexDirection: 'row',
        marginLeft: 'auto',
    },
    bellButton: {
        alignItems: 'center',
        height: 36,
        justifyContent: 'center',
        width: 36,
    },
    greetingSection: {
        marginTop: 23,
        marginBottom: 39,
    },
    greetingTitle: {
        color: '#131B26',
        fontSize: 25,
        fontWeight: '700',
        letterSpacing: -0.35,
        marginBottom: 10,
    },
    greetingSubtitle: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
    },
    progressCard: {
        minHeight: 228,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 17,
        shadowColor: '#A6B5C7',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.12,
        shadowRadius: 11,
        elevation: 2,
    },
    progressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    progressLabel: {
        color: '#202A35',
        fontSize: 13,
        fontWeight: '700',
    },
    progressRing: {
        width: 95,
        height: 95,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 23,
        marginBottom: 18,
    },
    progressSegment: {
        position: 'absolute',
        backgroundColor: '#0867CF',
        borderRadius: 7,
    },
    segmentTop: {
        width: 38,
        height: 9,
        top: 0,
        transform: [{ rotate: '7deg' }],
    },
    segmentRight: {
        width: 9,
        height: 37,
        right: 0,
        transform: [{ rotate: '5deg' }],
    },
    segmentBottom: {
        width: 38,
        height: 9,
        bottom: 0,
        transform: [{ rotate: '7deg' }],
    },
    segmentLeft: {
        width: 9,
        height: 37,
        left: 0,
        transform: [{ rotate: '5deg' }],
    },
    progressValue: {
        color: '#1F2937',
        fontSize: 22,
        fontWeight: '700',
    },
    phaseText: {
        color: '#374151',
        fontSize: 11,
        textAlign: 'center',
    },
    summaryRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
    },
    // Estilo reutilizado pelos cartões de resumo.
    summaryCard: {
        minHeight: 92,
        borderRadius: 12,
        padding: 11,
    },
    exerciseCard: {
        flex: 0.96,
        backgroundColor: '#FFFFFF',
        shadowColor: '#A6B5C7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
    },
    appointmentCard: {
        flex: 1.04,
        backgroundColor: '#2476DB',
    },
    smallIconCircle: {
        width: 27,
        height: 27,
        borderRadius: 14,
        backgroundColor: '#E7F0FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
    },
    calendarCircle: {
        backgroundColor: 'rgba(255, 255, 255, 0.19)',
    },
    exerciseValue: {
        color: '#1F2937',
        fontSize: 21,
        fontWeight: '800',
        lineHeight: 23,
    },
    exerciseCaption: {
        color: '#374151',
        fontSize: 10,
        marginTop: 1,
    },
    appointmentTitle: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
        marginTop: 1,
    },
    appointmentCaption: {
        color: '#FFFFFF',
        fontSize: 10,
        marginTop: 2,
    },
    // Cartão que apresenta a chamada para continuar o tratamento.
    treatmentCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#DDE5EF',
        borderWidth: 1,
        borderRadius: 12,
        padding: 20,
        marginTop: 49,
        shadowColor: '#A6B5C7',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
    },
    treatmentTitle: {
        color: '#18202B',
        fontSize: 21,
        fontWeight: '700',
        marginBottom: 5,
    },
    treatmentSubtitle: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 20,
    },
    treatmentButton: {
        height: 36,
        borderRadius: 3,
        backgroundColor: '#075FC5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    treatmentButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    loadingSession: {
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
    },
});
    // Indica se a sessão ainda está sendo carregada.
        // Evita atualizar estado se a tela for fechada durante a leitura.
                // Lê a sessão armazenada no aparelho.
                // Atualiza o nome somente quando a sessão possui essa informação.
            // Remove a proteção ao sair da tela.
    // Combina dados padrão com dados recebidos do backend ou de outra tela.
    // Mantém a próxima consulta em uma variável de leitura mais simples.
