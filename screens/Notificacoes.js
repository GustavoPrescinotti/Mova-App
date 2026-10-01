import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';

const INITIAL_NOTIFICATIONS = [
    {
        id: 'appointment',
        title: 'Sessão amanhã',
        description: 'Sua sessão com a Dra. Ana está marcada para amanhã às 10:00.',
        period: 'Hoje',
        time: 'Há 10 minutos',
        icon: 'calendar-blank-outline',
        color: '#146BE8',
        background: '#EAF2FF',
        unread: true,
    },
    {
        id: 'exercises',
        title: 'Exercícios pendentes',
        description: 'Você ainda possui 2 exercícios para concluir hoje.',
        period: 'Hoje',
        time: 'Há 1 hora',
        icon: 'dumbbell',
        color: '#146BE8',
        background: '#EAF2FF',
        unread: true,
    },
    {
        id: 'progress',
        title: 'Progresso semanal',
        description: 'Parabéns! Você concluiu 72% do seu plano de exercícios desta semana.',
        period: 'Ontem',
        time: 'Ontem, 18:30',
        icon: 'chart-line',
        color: '#19B878',
        background: '#E9FBF4',
        unread: false,
    },
    {
        id: 'treatment',
        title: 'Tratamento atualizado',
        description: 'Seu fisioterapeuta atualizou seu plano com um novo exercício.',
        period: 'Ontem',
        time: 'Ontem, 09:15',
        icon: 'clipboard-text-outline',
        color: '#7C5CE1',
        background: '#F0ECFF',
        unread: false,
    },
];

export default function Notificacoes({ navigation }) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

    const visibleNotifications = useMemo(
        () => notifications.filter((notification) => activeFilter === 'all' || notification.unread),
        [activeFilter, notifications],
    );

    const markAsRead = (id) => {
        setNotifications((currentNotifications) => currentNotifications.map((notification) => (
            notification.id === id ? { ...notification, unread: false } : notification
        )));
    };

    const periods = ['Hoje', 'Ontem'];

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Notificações" />

            <View style={styles.filters}>
                <FilterButton active={activeFilter === 'all'} label="Todas" onPress={() => setActiveFilter('all')} />
                <FilterButton active={activeFilter === 'unread'} label="Não lidas" onPress={() => setActiveFilter('unread')} />
            </View>

            <ScrollView bounces={false} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {periods.map((period) => {
                    const periodNotifications = visibleNotifications.filter((notification) => notification.period === period);

                    if (!periodNotifications.length) {
                        return null;
                    }

                    return (
                        <View key={period} style={styles.periodSection}>
                            <Text style={styles.periodTitle}>{period}</Text>
                            {periodNotifications.map((notification) => (
                                <Pressable
                                    key={notification.id}
                                    accessibilityRole="button"
                                    accessibilityLabel={notification.title}
                                    onPress={() => markAsRead(notification.id)}
                                    style={({ pressed }) => [styles.notificationCard, pressed && styles.cardPressed]}
                                >
                                    <View style={[styles.notificationIcon, { backgroundColor: notification.background }]}>
                                        <MaterialCommunityIcons color={notification.color} name={notification.icon} size={20} />
                                    </View>
                                    <View style={styles.notificationContent}>
                                        <Text style={styles.notificationTitle}>{notification.title}</Text>
                                        <Text style={styles.description}>{notification.description}</Text>
                                        <Text style={styles.time}>{notification.time}</Text>
                                    </View>
                                    {notification.unread && <View style={styles.unreadDot} />}
                                </Pressable>
                            ))}
                        </View>
                    );
                })}

                {!visibleNotifications.length && (
                    <View style={styles.emptyState}>
                        <Feather color="#94A3B8" name="check-circle" size={32} />
                        <Text style={styles.emptyTitle}>Tudo em dia!</Text>
                        <Text style={styles.emptyText}>Você não possui notificações não lidas.</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

function FilterButton({ active, label, onPress }) {
    return (
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={onPress} style={[styles.filterButton, active && styles.filterButtonActive]}>
            <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: '#F6F9FD', flex: 1 },
    filters: { backgroundColor: '#E9EFF7', borderRadius: 10, flexDirection: 'row', height: 38, marginHorizontal: 16, padding: 3 },
    filterButton: { alignItems: 'center', borderRadius: 8, flex: 1, justifyContent: 'center' },
    filterButtonActive: { backgroundColor: '#146BE8' },
    filterText: { color: '#667085', fontSize: 12, fontWeight: '700' },
    filterTextActive: { color: '#FFFFFF' },
    content: { paddingBottom: 28, paddingHorizontal: 16, paddingTop: 18 },
    periodSection: { marginBottom: 12 },
    periodTitle: { color: '#0B1B3B', fontSize: 14, fontWeight: '800', marginBottom: 10 },
    notificationCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderRadius: 12, borderWidth: 1, flexDirection: 'row', marginBottom: 10, minHeight: 78, paddingHorizontal: 12, paddingVertical: 10 },
    cardPressed: { backgroundColor: '#F4F8FF' },
    notificationIcon: { alignItems: 'center', borderRadius: 18, height: 36, justifyContent: 'center', marginRight: 11, width: 36 },
    notificationContent: { flex: 1, paddingRight: 8 },
    notificationTitle: { color: '#0B1B3B', fontSize: 12.5, fontWeight: '800' },
    description: { color: '#667085', fontSize: 10.5, lineHeight: 15, marginTop: 3 },
    time: { color: '#94A3B8', fontSize: 9.5, marginTop: 3 },
    unreadDot: { backgroundColor: '#146BE8', borderRadius: 4, height: 8, marginTop: 3, width: 8 },
    emptyState: { alignItems: 'center', marginTop: 110 },
    emptyTitle: { color: '#0B1B3B', fontSize: 16, fontWeight: '800', marginTop: 12 },
    emptyText: { color: '#667085', fontSize: 12, marginTop: 5 },
});
