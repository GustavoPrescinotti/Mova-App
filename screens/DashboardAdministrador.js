import { Text } from '../components/AccessibleText';
import { Feather } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../components/AppLogo/AppLogo';
import { logout } from '../services/usuario/logout';
import { getSession } from '../services/usuario/usuarioStorage';

export default function DashboardAdministrador({ navigation, route }) {
    const [account, setAccount] = useState({ name: route?.params?.nome || '', email: '' });
    const [loading, setLoading] = useState(true);
    const [authorized, setAuthorized] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadAccount() {
            try {
                const session = await getSession();
                if (!active) return;

                if (!session?.accessToken || Number(session.user?.profileType) !== 2) {
                    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                    return;
                }

                setAccount({
                    name: session.user?.name || route?.params?.nome || 'Administrador',
                    email: session.user?.email || '',
                });
                setAuthorized(true);
            } catch {
                if (active) navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
            } finally {
                if (active) setLoading(false);
            }
        }

        loadAccount();
        return () => { active = false; };
    }, [navigation, route?.params?.nome]);

    const handleLogout = () => {
        Alert.alert('Sair da conta', 'Deseja realmente sair?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Sair',
                style: 'destructive',
                onPress: async () => {
                    try {
                        setLoggingOut(true);
                        await logout();
                        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                    } catch (error) {
                        Alert.alert('Não foi possível sair', error.message || 'Tente novamente.');
                    } finally {
                        setLoggingOut(false);
                    }
                },
            },
        ]);
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.loading}>
                <ActivityIndicator color="#146BE8" size="large" />
            </SafeAreaView>
        );
    }

    if (!authorized) return null;

    return (
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <AppLogo style={styles.logo} />
                    <View style={styles.badge}>
                        <Feather name="shield" size={14} color="#075FC5" />
                        <Text style={styles.badgeText}>Administrador</Text>
                    </View>
                </View>

                <Text style={styles.eyebrow}>ÁREA ADMINISTRATIVA</Text>
                <Text style={styles.title}>Olá, {account.name.split(/\s+/)[0]}</Text>
                <Text style={styles.subtitle}>Gerencie sua conta pelo aplicativo.</Text>

                <View style={styles.accountCard}>
                    <View style={styles.accountIcon}>
                        <Feather name="user" size={24} color="#075FC5" />
                    </View>
                    <View style={styles.accountText}>
                        <Text style={styles.accountName}>{account.name}</Text>
                        {!!account.email && <Text style={styles.accountEmail}>{account.email}</Text>}
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Minha conta</Text>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('AlterarSenha')}
                    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                >
                    <Feather name="lock" size={21} color="#146BE8" />
                    <Text style={styles.actionText}>Alterar senha</Text>
                    <Feather name="chevron-right" size={20} color="#64748B" />
                </Pressable>
                <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('AjudaSuporte')}
                    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
                >
                    <Feather name="help-circle" size={21} color="#146BE8" />
                    <Text style={styles.actionText}>Ajuda e suporte</Text>
                    <Feather name="chevron-right" size={20} color="#64748B" />
                </Pressable>

                <Text style={styles.note}>O gerenciamento de usuários continua disponível no sistema web.</Text>

                <Pressable
                    accessibilityRole="button"
                    disabled={loggingOut}
                    onPress={handleLogout}
                    style={({ pressed }) => [styles.logout, pressed && styles.pressed]}
                >
                    {loggingOut ? <ActivityIndicator color="#B42318" /> : <Feather name="log-out" size={20} color="#B42318" />}
                    <Text style={styles.logoutText}>Sair da conta</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F6F9FD' },
    loading: { flex: 1, backgroundColor: '#F6F9FD', justifyContent: 'center' },
    content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 44 },
    logo: { width: 96, height: 36 },
    badge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#E4F0FF', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 18 },
    badgeText: { fontSize: 12, fontWeight: '700', color: '#075FC5' },
    eyebrow: { color: '#146BE8', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
    title: { color: '#101E36', fontSize: 29, fontWeight: '800', marginTop: 8 },
    subtitle: { color: '#64748B', fontSize: 15, marginTop: 6, marginBottom: 26 },
    accountCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: '#E2E8F0' },
    accountIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E4F0FF', justifyContent: 'center', alignItems: 'center' },
    accountText: { flex: 1 },
    accountName: { fontSize: 16, fontWeight: '700', color: '#101E36' },
    accountEmail: { color: '#64748B', fontSize: 13, marginTop: 3 },
    sectionTitle: { color: '#101E36', fontSize: 18, fontWeight: '800', marginTop: 30, marginBottom: 12 },
    action: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E2E8F0', paddingHorizontal: 16, marginBottom: 10 },
    actionText: { flex: 1, color: '#1E293B', fontSize: 15, fontWeight: '600' },
    pressed: { opacity: 0.7 },
    note: { color: '#64748B', fontSize: 13, lineHeight: 19, marginTop: 18 },
    logout: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, borderRadius: 14, backgroundColor: '#FEECEB', marginTop: 28 },
    logoutText: { color: '#B42318', fontSize: 15, fontWeight: '700' },
});
