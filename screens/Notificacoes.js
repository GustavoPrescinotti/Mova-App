import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import { getStoredNotifications, markNotificationAsRead } from '../services/pushNotifications';

const FILTERS = { ALL: 'all', UNREAD: 'unread' };

function isSameDay(firstDate, secondDate) {
    const first = new Date(firstDate);
    const second = new Date(secondDate);
    return first.getFullYear() === second.getFullYear()
        && first.getMonth() === second.getMonth()
        && first.getDate() === second.getDate();
}

function formatNotificationDate(date) {
    const parsedDate = new Date(date);
    return Number.isNaN(parsedDate.getTime()) ? '' : parsedDate.toLocaleString('pt-BR');
}

function groupNotifications(notifications) {
    const today = new Date();
    return [
        { title: 'Hoje', items: notifications.filter((item) => isSameDay(item.createdAt, today)) },
        { title: 'Anteriores', items: notifications.filter((item) => !isSameDay(item.createdAt, today)) },
    ];
}

export default function Notificacoes({ navigation }) {
    const [activeFilter, setActiveFilter] = useState(FILTERS.ALL);
    const [notifications, setNotifications] = useState([]);

    useFocusEffect(
        useCallback(() => {
            let isMounted = true;

            getStoredNotifications().then((storedNotifications) => {
                if (isMounted) {
                    setNotifications(Array.isArray(storedNotifications) ? storedNotifications : []);
                }
            });

            return () => { isMounted = false; };
        }, []),
    );

    const visibleNotifications = useMemo(
        () => notifications.filter((notification) => (
            activeFilter === FILTERS.ALL || notification.unread
        )),
        [activeFilter, notifications],
    );

    const notificationGroups = useMemo(
        () => groupNotifications(visibleNotifications),
        [visibleNotifications],
    );

    const handleNotificationPress = useCallback(async (notificationId) => {
        const updatedNotifications = await markNotificationAsRead(notificationId);
        setNotifications(updatedNotifications);
    }, []);

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Notificações" />

            <View style={styles.filters}>
                <FilterButton active={activeFilter === FILTERS.ALL} label="Todas" onPress={() => setActiveFilter(FILTERS.ALL)} />
                <FilterButton active={activeFilter === FILTERS.UNREAD} label="Não lidas" onPress={() => setActiveFilter(FILTERS.UNREAD)} />
            </View>

            <ScrollView bounces={false} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {notificationGroups.map((group) => (
                    <NotificationGroup key={group.title} group={group} onNotificationPress={handleNotificationPress} />
                ))}
                {!visibleNotifications.length && <EmptyState />}
            </ScrollView>
        </SafeAreaView>
    );
}

function NotificationGroup({ group, onNotificationPress }) {
    if (!group.items.length) return null;

    return (
        <View style={styles.periodSection}>
            <Text style={styles.periodTitle}>{group.title}</Text>
            {group.items.map((notification) => (
                <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onPress={onNotificationPress}
                />
            ))}
        </View>
    );
}

function NotificationCard({ notification, onPress }) {
    return (
        <Pressable
            accessibilityLabel={notification.title}
            accessibilityRole="button"
            onPress={() => onPress(notification.id)}
            style={({ pressed }) => [styles.notificationCard, pressed && styles.notificationCardPressed]}
        >
            <View style={styles.notificationIcon}>
                <MaterialCommunityIcons color="#146BE8" name="bell-outline" size={24} />
            </View>
            <View style={styles.notificationContent}>
                <Text style={styles.notificationTitle}>{notification.title}</Text>
                <Text style={styles.description}>{notification.description}</Text>
                <Text style={styles.time}>{formatNotificationDate(notification.createdAt)}</Text>
            </View>
            {notification.unread && <View style={styles.unreadDot} />}
        </Pressable>
    );
}

function EmptyState() {
    return (
        <View style={styles.emptyState}>
            <Feather color="#94A3B8" name="bell" size={32} />
            <Text style={styles.emptyTitle}>Nenhuma notificação</Text>
            <Text style={styles.emptyText}>Avisos de consultas e atualizações do seu plano aparecerão aqui.</Text>
        </View>
    );
}

function FilterButton({ active, label, onPress }) {
    return (
        <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={onPress}
            style={({ pressed }) => [styles.filterButton, active && styles.filterButtonActive, pressed && styles.filterButtonPressed]}
        >
            <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6F9FD',
        flex: 1,
    },
    filters: {
        backgroundColor: '#E9EFF7',
        borderRadius: 11,
        flexDirection: 'row',
        height: 46,
        marginHorizontal: 20,
        marginTop: 4,
        padding: 4,
    },
    filterButton: {
        alignItems: 'center',
        borderRadius: 8,
        flex: 1,
        justifyContent: 'center',
    },
    filterButtonActive: {
        backgroundColor: '#146BE8',
    },
    filterButtonPressed: {
        opacity: 0.8,
    },
    filterText: {
        color: '#667085',
        fontSize: 14,
        fontWeight: '700',
    },
    filterTextActive: {
        color: '#FFFFFF',
    },
    content: {
        paddingBottom: 36,
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    periodSection: {
        marginBottom: 18,
    },
    periodTitle: {
        color: '#0B1B3B',
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 14,
    },
    notificationCard: {
        alignItems: 'flex-start',
        backgroundColor: '#FFFFFF',
        borderColor: '#DCE5F0',
        borderRadius: 14,
        borderWidth: 1,
        flexDirection: 'row',
        marginBottom: 13,
        minHeight: 98,
        paddingHorizontal: 14,
        paddingVertical: 14,
    },
    notificationCardPressed: {
        backgroundColor: '#F4F8FF',
    },
    notificationIcon: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        marginRight: 13,
        width: 44,
    },
    notificationContent: {
        flex: 1,
        paddingRight: 9,
    },
    notificationTitle: {
        color: '#0B1B3B',
        fontSize: 15,
        fontWeight: '800',
    },
    description: {
        color: '#667085',
        fontSize: 13,
        lineHeight: 18,
        marginTop: 5,
    },
    time: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 5,
    },
    unreadDot: {
        backgroundColor: '#146BE8',
        borderRadius: 5,
        height: 9,
        marginTop: 3,
        width: 9,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 110,
    },
    emptyTitle: {
        color: '#0B1B3B',
        fontSize: 17,
        fontWeight: '800',
        marginTop: 14,
    },
    emptyText: {
        color: '#667085',
        fontSize: 13,
        marginTop: 4,
        textAlign: 'center',
    },
});
