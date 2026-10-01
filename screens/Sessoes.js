import { Feather } from '@expo/vector-icons';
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

const FILTER_OPTIONS = ['Hoje', 'Semana', 'Todas'];
const PERIODS = ['Hoje', 'Amanhã'];

const DEMO_SESSIONS = [
    {
        id: 'carlos',
        period: 'Hoje',
        date: '01 de agosto',
        time: '09:00',
        patient: 'Carlos Silva',
        status: 'Concluída',
        detail: 'Avaliação de mobilidade • 45 minutos',
        statusColor: '#00A86B',
    },
    {
        id: 'rafael',
        period: 'Hoje',
        date: '01 de agosto',
        time: '14:00',
        patient: 'Rafael Nunes',
        status: 'Próxima',
        detail: 'Fortalecimento do joelho • 60 minutos',
        statusColor: '#1471E6',
        featured: true,
    },
    {
        id: 'mariana',
        period: 'Hoje',
        date: '01 de agosto',
        time: '16:30',
        patient: 'Mariana Costa',
        status: 'Agendada',
        detail: 'Reabilitação do ombro • 45 minutos',
        statusColor: '#B76B00',
    },
    {
        id: 'joao',
        period: 'Amanhã',
        date: '02 de agosto',
        time: '09:30',
        patient: 'João Souza',
        detail: 'Avaliação de retorno',
        statusColor: '#1471E6',
    },
];

export default function Sessoes({ navigation }) {
    const [selectedFilter, setSelectedFilter] = useState('Hoje');
    const [searchText, setSearchText] = useState('');

    const filteredSessions = useMemo(() => {
        const normalizedSearch = searchText.trim().toLocaleLowerCase('pt-BR');

        if (!normalizedSearch) return DEMO_SESSIONS;

        return DEMO_SESSIONS.filter((session) => (
            session.patient.toLocaleLowerCase('pt-BR').includes(normalizedSearch)
        ));
    }, [searchText]);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6FAFE" />

            <SessionsHeader />

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.titleRow}>
                    <Text style={styles.title}>Sessões</Text>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('NovaSessao')}
                        style={styles.newSessionButton}
                    >
                        <Feather name="plus" size={22} color="#FFFFFF" />
                        <Text style={styles.newSessionText}>Nova sessão</Text>
                    </TouchableOpacity>
                </View>

                <SearchField value={searchText} onChangeText={setSearchText} />

                <View style={styles.filters}>
                    {FILTER_OPTIONS.map((option) => {
                        const isSelected = selectedFilter === option;

                        return (
                            <TouchableOpacity
                                key={option}
                                activeOpacity={0.8}
                                onPress={() => setSelectedFilter(option)}
                                style={[styles.filter, isSelected && styles.filterActive]}
                            >
                                <Text style={[styles.filterText, isSelected && styles.filterTextActive]}>
                                    {option}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {PERIODS.map((period) => (
                    <SessionPeriod
                        key={period}
                        period={period}
                        sessions={filteredSessions.filter((session) => session.period === period)}
                    />
                ))}
            </ScrollView>

            <MenuFisioterapeuta activeTab="Sessoes" navigation={navigation} />
        </SafeAreaView>
    );
}

function SessionsHeader() {
    return (
        <View style={styles.header}>
            <View style={styles.avatar}>
                <Feather name="user" size={20} color="#0867CF" />
            </View>
            <AppLogo style={styles.logo} />
            <TouchableOpacity accessibilityLabel="Notificações" style={styles.bellButton}>
                <Feather name="bell" size={21} color="#0867CF" />
            </TouchableOpacity>
        </View>
    );
}

function SearchField({ value, onChangeText }) {
    return (
        <View style={styles.searchField}>
            <Feather name="search" size={24} color="#526276" />
            <TextInput
                onChangeText={onChangeText}
                placeholder="Pesquisar sessões..."
                placeholderTextColor="#748299"
                style={styles.searchInput}
                value={value}
            />
        </View>
    );
}

function SessionPeriod({ period, sessions }) {
    if (!sessions.length) return null;

    return (
        <View>
            <View style={styles.periodHeader}>
                <Text style={styles.periodTitle}>{period}</Text>
                <Text style={styles.periodDate}>{sessions[0].date}</Text>
            </View>

            {sessions.map((session) => (
                <SessionCard key={session.id} session={session} />
            ))}
        </View>
    );
}

function SessionCard({ session }) {
    return (
        <TouchableOpacity
            activeOpacity={0.85}
            style={[styles.sessionCard, session.featured && styles.featuredCard]}
        >
            <View style={[styles.timeBox, session.featured && styles.featuredTimeBox]}>
                <Text style={[styles.timeText, session.featured && styles.featuredTimeText]}>
                    {session.time}
                </Text>
            </View>

            <View style={styles.sessionInfo}>
                <Text style={styles.patientName}>{session.patient}</Text>
                {session.status ? (
                    <Text style={[styles.status, { color: session.statusColor }]}>
                        {session.status}
                    </Text>
                ) : null}
            </View>

            <Feather
                name="chevron-right"
                size={24}
                color={session.featured ? '#1471E6' : '#617087'}
            />

            <View style={styles.cardDivider} />
            <Text style={styles.sessionDetail}>{session.detail}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6FAFE',
        flex: 1,
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#F0F4F7',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    avatar: {
        alignItems: 'center',
        backgroundColor: '#E5E9EC',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    logo: {
        height: 48,
        left: '50%',
        position: 'absolute',
        transform: [{ translateX: -42 }],
        width: 84,
    },
    bellButton: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    content: {
        paddingBottom: 22,
        paddingHorizontal: 26,
        paddingTop: 20,
    },
    titleRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        color: '#09245A',
        fontSize: 28,
        fontWeight: '800',
    },
    newSessionButton: {
        alignItems: 'center',
        backgroundColor: '#1268E8',
        borderRadius: 12,
        flexDirection: 'row',
        gap: 8,
        height: 49,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    newSessionText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '800',
    },
    searchField: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD8E8',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        height: 54,
        marginTop: 17,
        paddingHorizontal: 13,
    },
    searchInput: {
        color: '#334155',
        flex: 1,
        fontSize: 15,
        height: '100%',
        marginLeft: 13,
    },
    filters: {
        flexDirection: 'row',
        gap: 9,
        marginTop: 17,
    },
    filter: {
        alignItems: 'center',
        borderColor: '#C5D0DD',
        borderRadius: 22,
        borderWidth: 1,
        height: 42,
        justifyContent: 'center',
        minWidth: 80,
        paddingHorizontal: 12,
    },
    filterActive: {
        backgroundColor: '#D9E8FF',
        borderColor: '#D9E8FF',
    },
    filterText: {
        color: '#536275',
        fontSize: 13,
    },
    filterTextActive: {
        color: '#284260',
        fontWeight: '700',
    },
    periodHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        marginTop: 20,
    },
    periodTitle: {
        color: '#09245A',
        fontSize: 18,
        fontWeight: '800',
    },
    periodDate: {
        color: '#728096',
        fontSize: 12,
    },
    sessionCard: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D6E0EB',
        borderRadius: 14,
        borderWidth: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
        minHeight: 110,
        padding: 13,
    },
    featuredCard: {
        borderColor: '#1471E6',
        borderWidth: 2,
    },
    timeBox: {
        alignItems: 'center',
        backgroundColor: '#E6F0FF',
        borderRadius: 9,
        height: 39,
        justifyContent: 'center',
        width: 65,
    },
    featuredTimeBox: {
        backgroundColor: '#1471E6',
    },
    timeText: {
        color: '#1471E6',
        fontSize: 15,
        fontWeight: '800',
    },
    featuredTimeText: {
        color: '#FFFFFF',
    },
    sessionInfo: {
        flex: 1,
        marginLeft: 12,
    },
    patientName: {
        color: '#10264A',
        fontSize: 15,
        fontWeight: '800',
    },
    status: {
        alignSelf: 'flex-start',
        backgroundColor: '#E4F9EF',
        borderRadius: 14,
        fontSize: 11,
        fontWeight: '700',
        marginTop: 8,
        overflow: 'hidden',
        paddingHorizontal: 9,
        paddingVertical: 4,
    },
    cardDivider: {
        backgroundColor: '#E0E7EF',
        height: 1,
        marginTop: 10,
        width: '100%',
    },
    sessionDetail: {
        color: '#68778E',
        fontSize: 12,
        marginTop: 10,
        width: '100%',
    },
});
