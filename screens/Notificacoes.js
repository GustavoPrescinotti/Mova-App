// Importa ícones das famílias Feather e MaterialCommunityIcons da Expo.
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
// Importa o React e hooks para memorização (useMemo) e estado (useState).
import React, { useMemo, useState } from 'react';
// Importa componentes visuais do React Native para lista rolável, textos e toques.
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
// Importa o componente SafeAreaView para respeitar os entalhes superiores e laterais.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o cabeçalho padronizado do aplicativo.
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';

// Notificações iniciais demonstrativas sobre sessões, exercícios e progresso.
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

// Tela da Central de Notificações com filtro de lidas/não lidas e agrupamento por período.
export default function Notificacoes({ navigation }) {
    // Filtro ativo: 'all' (todas) ou 'unread' (somente não lidas).
    const [activeFilter, setActiveFilter] = useState('all');
    // Lista de notificações armazenada em memória.
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

    // Filtra dinamicamente as notificações visíveis com base na aba de filtro selecionada.
    const visibleNotifications = useMemo(
        () => notifications.filter((notification) => activeFilter === 'all' || notification.unread),
        [activeFilter, notifications],
    );

    // Marca uma notificação individual como lida ao tocar sobre ela.
    const markAsRead = (id) => {
        setNotifications((currentNotifications) => currentNotifications.map((notification) => (
            notification.id === id ? { ...notification, unread: false } : notification
        )));
    };

    // Períodos temporais de agrupamento dos avisos.
    const periods = ['Hoje', 'Ontem'];

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            {/* Cabeçalho superior com botão voltar. */}
            <ScreenHeader navigation={navigation} title="Notificações" />

            {/* Abas superiores para alternar entre "Todas" e "Não lidas". */}
            <View style={styles.filters}>
                <FilterButton active={activeFilter === 'all'} label="Todas" onPress={() => setActiveFilter('all')} />
                <FilterButton active={activeFilter === 'unread'} label="Não lidas" onPress={() => setActiveFilter('unread')} />
            </View>

            {/* Lista rolável agrupada por período temporal. */}
            <ScrollView bounces={false} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {periods.map((period) => {
                    // Filtra as notificações deste período que estão visíveis no filtro atual.
                    const periodNotifications = visibleNotifications.filter((notification) => notification.period === period);

                    // Se não houver avisos neste período, não renderiza a seção.
                    if (!periodNotifications.length) {
                        return null;
                    }

                    return (
                        <View key={period} style={styles.periodSection}>
                            {/* Título do agrupamento temporal (ex: "Hoje", "Ontem"). */}
                            <Text style={styles.periodTitle}>{period}</Text>
                            {periodNotifications.map((notification) => (
                                <Pressable
                                    key={notification.id}
                                    accessibilityRole="button"
                                    accessibilityLabel={notification.title}
                                    onPress={() => markAsRead(notification.id)}
                                    style={({ pressed }) => [styles.notificationCard, pressed && styles.cardPressed]}
                                >
                                    {/* Ícone contextual colorido dentro de um círculo suave. */}
                                    <View style={[styles.notificationIcon, { backgroundColor: notification.background }]}>
                                        <MaterialCommunityIcons color={notification.color} name={notification.icon} size={25} />
                                    </View>
                                    {/* Conteúdo do aviso: título, descrição e tempo decorrido. */}
                                    <View style={styles.notificationContent}>
                                        <Text style={styles.notificationTitle}>{notification.title}</Text>
                                        <Text style={styles.description}>{notification.description}</Text>
                                        <Text style={styles.time}>{notification.time}</Text>
                                    </View>
                                    {/* Bolinha azul indicadora de mensagem não lida. */}
                                    {notification.unread && <View style={styles.unreadDot} />}
                                </Pressable>
                            ))}
                        </View>
                    );
                })}

                {/* Exibição amigável de estado vazio quando não há notificações no filtro. */}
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

// Botão de seleção de filtro com destaque em azul quando ativo.
function FilterButton({ active, label, onPress }) {
    return (
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={onPress} style={[styles.filterButton, active && styles.filterButtonActive]}>
            <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
        </Pressable>
    );
}

// Estilos visuais da tela de notificações.
const styles = StyleSheet.create({
    container: { backgroundColor: '#F6F9FD', flex: 1 },
    filters: { backgroundColor: '#E9EFF7', borderRadius: 11, flexDirection: 'row', height: 46, marginHorizontal: 20, marginTop: 4, padding: 4 },
    filterButton: { alignItems: 'center', borderRadius: 8, flex: 1, justifyContent: 'center' },
    filterButtonActive: { backgroundColor: '#146BE8' },
    filterText: { color: '#667085', fontSize: 14, fontWeight: '700' },
    filterTextActive: { color: '#FFFFFF' },
    content: { paddingBottom: 36, paddingHorizontal: 20, paddingTop: 24 },
    periodSection: { marginBottom: 18 },
    periodTitle: { color: '#0B1B3B', fontSize: 17, fontWeight: '800', marginBottom: 14 },
    notificationCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE5F0', borderRadius: 14, borderWidth: 1, flexDirection: 'row', marginBottom: 13, minHeight: 98, paddingHorizontal: 14, paddingVertical: 14 },
    cardPressed: { backgroundColor: '#F4F8FF' },
    notificationIcon: { alignItems: 'center', borderRadius: 22, height: 44, justifyContent: 'center', marginRight: 13, width: 44 },
    notificationContent: { flex: 1, paddingRight: 9 },
    notificationTitle: { color: '#0B1B3B', fontSize: 15, fontWeight: '800' },
    description: { color: '#667085', fontSize: 13, lineHeight: 18, marginTop: 5 },
    time: { color: '#94A3B8', fontSize: 11, marginTop: 5 },
    unreadDot: { backgroundColor: '#146BE8', borderRadius: 5, height: 9, marginTop: 3, width: 9 },
    emptyState: { alignItems: 'center', marginTop: 110 },
    emptyTitle: { color: '#0B1B3B', fontSize: 17, fontWeight: '800', marginTop: 14 },
    emptyText: { color: '#667085', fontSize: 13, marginTop: 4 },
});
