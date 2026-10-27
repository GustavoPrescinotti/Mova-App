// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import {
import {
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import { mostrarAvisoLocal } from '../services/localNotifications';
import { mostrarAvisoLocal } from '../services/localNotifications';
import { minhaFila } from '../services/sprintMobile';
import { getSession } from '../services/usuario/usuarioStorage';

// Esta tela não consulta API nem banco. Os avisos ficam somente no aparelho.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Notificacoes({ navigation }) {
export default function Notificacoes({ navigation }) {
    const [ofertas, setOfertas] = useState([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');
    useFocusEffect(useCallback(() => {
        let ativo = true;
        (async () => {
            const sessao = await getSession();
            if (Number(sessao?.user?.profileType) !== 0) {
                if (ativo) setOfertas([]);
                return;
            }
            setCarregando(true);
            try {
                const resposta = await minhaFila();
                if (ativo) {
                    setOfertas((resposta.vinculos || []).filter((vinculo) => vinculo.oferta));
                    setErro('');
                }
            } catch (falha) {
                if (ativo) setErro(falha.message);
            } finally {
                if (ativo) setCarregando(false);
            }
        })();
        return () => { ativo = false; };
    }, []));
    // Declara ou atualiza os dados usados por este trecho: const [enviandoTeste, setEnviandoTeste] = useState(false);
    const [enviandoTeste, setEnviandoTeste] = useState(false);

    // Define uma função para agrupar este comportamento: async function testarNotificacao() {
    async function testarNotificacao() {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setEnviandoTeste(true);
            setEnviandoTeste(true);
            // Declara ou atualiza os dados usados por este trecho: const identificador = await mostrarAvisoLocal('atividade');
            const identificador = await mostrarAvisoLocal('atividade');

            // Controla este caminho condicional: if (!identificador) {
            if (!identificador) {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                Alert.alert(
                    // Continua a instrução iniciada nas linhas anteriores: 'Permissão necessária',
                    'Permissão necessária',
                    // Continua a instrução iniciada nas linhas anteriores: 'Ative as notificações do Mova nas configurações do celular para receber lembretes.',
                    'Ative as notificações do Mova nas configurações do celular para receber lembretes.',
                // Fecha a estrutura aberta nas linhas anteriores.
                );
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível enviar o aviso', 'Tente novamente em alguns instantes.');
            Alert.alert('Não foi possível enviar o aviso', 'Tente novamente em alguns instantes.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setEnviandoTeste(false);
            setEnviandoTeste(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <ScreenHeader navigation={navigation} title="Notificações" />

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.iconContainer}>
                    <Feather color="#146BE8" name="bell" size={34} />
                </View>
                <Text style={styles.title}>Lembretes no seu aparelho</Text>
                <Text style={styles.description}>
                    O Mova mostra lembretes locais de atividades e vagas da lista de espera enquanto o aplicativo está aberto. As ofertas também aparecem aqui ao retornar ao app.
                </Text>
                {carregando && <ActivityIndicator color="#146BE8" style={{ marginTop: 20 }} />}
                {!!erro && <Text style={styles.description}>{erro}</Text>}
                {ofertas.map((vinculo) => (
                    <Pressable
                        key={vinculo.id_vinculo}
                        accessibilityRole="button"
                        onPress={() => navigation.navigate('MinhaAgenda')}
                        style={styles.oferta}
                    >
                        <Text style={styles.ofertaTitulo}>Vaga disponível · {vinculo.fisioterapeuta}</Text>
                        <Text style={styles.ofertaTexto}>
                            {vinculo.oferta.data.split('-').reverse().join('/')} às {vinculo.oferta.hora}. R$ {Number(vinculo.oferta.valor).toFixed(2).replace('.', ',')}. Toque para aceitar.
                        </Text>
                    </Pressable>
                ))}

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
            </ScrollView>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6F9FD',
        backgroundColor: '#F6F9FD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flexGrow: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 90,
        paddingBottom: 90,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 32,
        paddingHorizontal: 32,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: iconContainer: {
    iconContainer: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF2FF',
        backgroundColor: '#EAF2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 40,
        borderRadius: 40,
        // Continua a instrução iniciada nas linhas anteriores: height: 80,
        height: 80,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 80,
        width: 80,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: title: {
    title: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#0B1B3B',
        color: '#0B1B3B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 22,
        marginTop: 22,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: description: {
    description: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#667085',
        color: '#667085',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 21,
        lineHeight: 21,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 10,
        marginTop: 10,
        // Continua a instrução iniciada nas linhas anteriores: textAlign: 'center',
        textAlign: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: button: {
    button: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#146BE8',
        backgroundColor: '#146BE8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 9,
        gap: 9,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 28,
        marginTop: 28,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 50,
        minHeight: 50,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: buttonPressed: {
    buttonPressed: {
        // Continua a instrução iniciada nas linhas anteriores: opacity: 0.75,
        opacity: 0.75,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: buttonText: {
    buttonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    oferta: {
        width: '100%', backgroundColor: '#EAF2FF', borderRadius: 12,
        borderWidth: 1, borderColor: '#B9D6FF', padding: 14, marginTop: 15,
    },
    ofertaTitulo: { color: '#10264A', fontWeight: '800' },
    ofertaTexto: { color: '#52637C', marginTop: 5 },
// Fecha a estrutura aberta nas linhas anteriores.
});
