import { Text } from '../components/AccessibleText';
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Pressable,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import { mostrarAvisoLocal } from '../services/localNotifications';

// Esta tela não consulta API nem banco. Os avisos ficam somente no aparelho.
export default function Notificacoes({ navigation }) {
    const [enviandoTeste, setEnviandoTeste] = useState(false);

    async function testarNotificacao() {
        try {
            setEnviandoTeste(true);
            const identificador = await mostrarAvisoLocal('atividade');

            if (!identificador) {
                Alert.alert(
                    'Permissão necessária',
                    'Ative as notificações do Mova nas configurações do celular para receber lembretes.',
                );
            }
        } catch {
            Alert.alert('Não foi possível enviar o aviso', 'Tente novamente em alguns instantes.');
        } finally {
            setEnviandoTeste(false);
        }
    }

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Notificações" />

            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Feather color="#146BE8" name="bell" size={34} />
                </View>
                <Text style={styles.title}>Lembretes no seu aparelho</Text>
                <Text style={styles.description}>
                    O Mova mostra lembretes locais de atividades. Nenhum token ou histórico de notificações é enviado ou salvo no servidor.
                </Text>

                <Pressable
                    accessibilityLabel="Testar notificação local"
                    accessibilityRole="button"
                    disabled={enviandoTeste}
                    onPress={testarNotificacao}
                    style={({ pressed }) => [
                        styles.button,
                        (pressed || enviandoTeste) && styles.buttonPressed,
                    ]}
                >
                    <Feather color="#FFFFFF" name="send" size={18} />
                    <Text style={styles.buttonText}>
                        {enviandoTeste ? 'Enviando aviso...' : 'Testar notificação'}
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6F9FD',
        flex: 1,
    },
    content: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        paddingBottom: 90,
        paddingHorizontal: 32,
    },
    iconContainer: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderRadius: 40,
        height: 80,
        justifyContent: 'center',
        width: 80,
    },
    title: {
        color: '#0B1B3B',
        fontSize: 20,
        fontWeight: '800',
        marginTop: 22,
        textAlign: 'center',
    },
    description: {
        color: '#667085',
        fontSize: 14,
        lineHeight: 21,
        marginTop: 10,
        textAlign: 'center',
    },
    button: {
        alignItems: 'center',
        backgroundColor: '#146BE8',
        borderRadius: 10,
        flexDirection: 'row',
        gap: 9,
        justifyContent: 'center',
        marginTop: 28,
        minHeight: 50,
        paddingHorizontal: 20,
    },
    buttonPressed: {
        opacity: 0.75,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '800',
    },
});
