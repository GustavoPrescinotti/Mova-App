import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';
import { logout } from '../../services/usuario/logout';

export default function LogoutButton({ navigation }) {
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true);
            await logout();
            navigation?.reset({
                index: 0,
                routes: [{ name: 'Login' }],
            });
        } catch (error) {
            Alert.alert(
                'Não foi possível sair',
                error.message || 'Tente novamente em instantes.',
            );
        } finally {
            setIsLoggingOut(false);
        }
    };

    const confirmLogout = () => {
        Alert.alert(
            'Sair da conta',
            'Deseja realmente sair?',
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Sair', style: 'destructive', onPress: handleLogout },
            ],
        );
    };

    return (
        <TouchableOpacity
            accessibilityLabel="Sair da conta"
            accessibilityRole="button"
            activeOpacity={0.75}
            disabled={isLoggingOut}
            onPress={confirmLogout}
            style={[styles.button, isLoggingOut && styles.buttonDisabled]}
        >
            {isLoggingOut ? (
                <ActivityIndicator color="#B42318" size="small" />
            ) : (
                <>
                    <Feather color="#B42318" name="log-out" size={16} />
                    <Text style={styles.label}>Sair</Text>
                </>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 5,
        height: 36,
        justifyContent: 'center',
        minWidth: 62,
    },
    buttonDisabled: {
        opacity: 0.65,
    },
    label: {
        color: '#B42318',
        fontSize: 12,
        fontWeight: '700',
    },
});
