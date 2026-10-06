import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { authenticatedRequest } from './authenticatedApi';

const NOTIFICATIONS_KEY = '@mova:notificacoes';

function getExpoProjectId() {
    return process.env.EXPO_PUBLIC_EAS_PROJECT_ID
        || (Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId);
}

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
    }),
});

export async function registerForPushNotifications() {
    if (Platform.OS === 'web') return null;
    if (!Constants.isDevice) return null;

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'Notificações',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#146BE8',
        });
    }

    const currentPermission = await Notifications.getPermissionsAsync();
    let status = currentPermission.status;
    if (status !== 'granted') {
        status = (await Notifications.requestPermissionsAsync()).status;
    }
    if (status !== 'granted') return null;

    const projectId = getExpoProjectId();
    if (!projectId) {
        console.warn('[Push] Configure extra.eas.projectId no app.json/app.config antes de registrar push.');
        return null;
    }

    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    await authenticatedRequest('/notificacoes/token', {
        method: 'POST',
        body: JSON.stringify({ token, plataforma: Platform.OS }),
    });
    return token;
}

export async function unregisterPushToken() {
    try {
        const projectId = getExpoProjectId();
        if (!projectId || Platform.OS === 'web') return;
        const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
        await authenticatedRequest('/notificacoes/token', {
            method: 'DELETE',
            body: JSON.stringify({ token }),
        });
    } catch (error) {
        console.warn('[Push] Não foi possível remover o token remoto:', error.message);
    }
}

export async function getStoredNotifications() {
    try {
        return JSON.parse(await AsyncStorage.getItem(NOTIFICATIONS_KEY) || '[]');
    } catch {
        return [];
    }
}

export async function saveReceivedNotification(notification) {
    const content = notification?.request?.content;
    if (!content) return;
    const current = await getStoredNotifications();
    const id = notification.request.identifier;
    if (current.some((item) => item.id === id)) return;
    const next = [{
        id,
        title: content.title || 'Notificação',
        description: content.body || '',
        data: content.data || {},
        createdAt: new Date().toISOString(),
        unread: true,
    }, ...current].slice(0, 100);
    await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
}

export async function markNotificationAsRead(id) {
    const current = await getStoredNotifications();
    const next = current.map((item) => item.id === id ? { ...item, unread: false } : item);
    await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
    return next;
}
