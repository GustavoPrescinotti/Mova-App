import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import { getPatientDashboard } from '../services/dashboard/getPatientDashboard';
import { sincronizarLembretesDoPaciente } from '../services/localNotifications';
import {
    aceitarVaga, cancelarConsulta, confirmarConsulta, entrarNaFila,
    minhaFila, minhasConsultas, reagendarConsulta, sairDaFila,
} from '../services/sprintMobile';

function Acao({ texto, onPress, secondary = false }) {
    return (
        <Pressable onPress={onPress} style={[styles.botao, secondary && styles.secundario]}>
            <Text style={[styles.textoBotao, secondary && styles.textoSecundario]}>{texto}</Text>
        </Pressable>
    );
}

export default function MinhaAgenda({ navigation }) {
    const [consultas, setConsultas] = useState([]);
    const [vinculos, setVinculos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [editando, setEditando] = useState(null);
    const [data, setData] = useState('');
    const [hora, setHora] = useState('');

    const carregar = useCallback(async () => {
        setCarregando(true);
        try {
            const [agenda, fila] = await Promise.all([minhasConsultas(), minhaFila()]);
            setConsultas(agenda.consultas || []);
            setVinculos(fila.vinculos || []);
            setErro('');
        } catch (falha) {
            setErro(falha.message);
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    async function executar(operacao, mensagem) {
        try {
            await operacao();
            await carregar();
            // Atualiza os lembretes locais depois de confirmar, cancelar ou mudar horário.
            try {
                const resumo = await getPatientDashboard();
                await sincronizarLembretesDoPaciente(resumo);
            } catch {
                // Falha dos lembretes não desfaz a ação salva na agenda.
            }
            Alert.alert('Pronto', mensagem);
        } catch (falha) {
            Alert.alert('Não foi possível concluir', falha.message);
        }
    }

    function pedirCancelamento(id) {
        Alert.alert('Cancelar consulta?', 'O horário poderá ser oferecido à lista de espera.', [
            { text: 'Voltar', style: 'cancel' },
            { text: 'Cancelar consulta', style: 'destructive', onPress: () => executar(
                () => cancelarConsulta(id), 'Consulta cancelada.',
            ) },
        ]);
    }

    function salvarReagendamento(id) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || !/^\d{2}:\d{2}$/.test(hora)) {
            Alert.alert('Data ou horário inválido', 'Use AAAA-MM-DD e HH:MM.');
            return;
        }
        executar(() => reagendarConsulta(id, data, hora), 'Consulta reagendada.');
        setEditando(null);
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title="Minha agenda" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!!erro && <Text style={styles.erro}>{erro}</Text>}
                <Text style={styles.titulo}>Próximas consultas</Text>
                {!consultas.length && !carregando && <Text style={styles.ajuda}>Nenhuma consulta futura agendada.</Text>}
                {consultas.map((consulta) => (
                    <View key={consulta.id_sessao} style={styles.cartao}>
                        <Text style={styles.nome}>{consulta.fisioterapeuta}</Text>
                        <Text style={styles.ajuda}>{consulta.data} às {consulta.hora} · {consulta.duracao} minutos</Text>
                        <Text style={styles.estado}>{consulta.confirmada ? 'Confirmada' : 'Aguardando confirmação'}</Text>
                        {!consulta.confirmada && <Acao texto="Confirmar" onPress={() => executar(
                            () => confirmarConsulta(consulta.id_sessao), 'Consulta confirmada.',
                        )} />}
                        {editando === consulta.id_sessao ? (
                            <View>
                                <TextInput accessibilityLabel="Nova data" placeholder="AAAA-MM-DD" value={data}
                                    onChangeText={setData} style={styles.entrada} />
                                <TextInput accessibilityLabel="Novo horário" placeholder="HH:MM" value={hora}
                                    onChangeText={setHora} style={styles.entrada} />
                                <Acao texto="Salvar novo horário" onPress={() => salvarReagendamento(consulta.id_sessao)} />
                            </View>
                        ) : <Acao texto="Reagendar" secondary onPress={() => {
                            setData(consulta.data); setHora(consulta.hora); setEditando(consulta.id_sessao);
                        }} />}
                        <Acao texto="Cancelar consulta" secondary onPress={() => pedirCancelamento(consulta.id_sessao)} />
                    </View>
                ))}

                <Text style={styles.titulo}>Lista de espera</Text>
                <Text style={styles.ajuda}>Quando surgir uma vaga, você receberá um e-mail e poderá aceitá-la aqui em até 24 horas.</Text>
                {vinculos.map((vinculo) => (
                    <View key={vinculo.id_vinculo} style={styles.cartao}>
                        <Text style={styles.nome}>{vinculo.fisioterapeuta}</Text>
                        <Text style={styles.ajuda}>{vinculo.aguardando ? 'Você está na lista de espera.' : 'Você ainda não está na lista.'}</Text>
                        {vinculo.oferta && <View>
                            <Text style={styles.estado}>Vaga disponível: {vinculo.oferta.data} às {vinculo.oferta.hora}</Text>
                            <Acao texto="Aceitar vaga" onPress={() => executar(
                                () => aceitarVaga(vinculo.id_vinculo), 'Horário reservado.',
                            )} />
                        </View>}
                        <Acao secondary texto={vinculo.aguardando ? 'Sair da lista' : 'Entrar na lista'}
                            onPress={() => executar(
                                () => vinculo.aguardando
                                    ? sairDaFila(vinculo.id_vinculo)
                                    : entrarNaFila(vinculo.id_vinculo),
                                'Lista de espera atualizada.',
                            )} />
                    </View>
                ))}
            </ScrollView>
            <MenuUsuario activeTab="Home" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 40 },
    titulo: { fontSize: 20, fontWeight: '800', color: '#10264A', marginTop: 15, marginBottom: 10 },
    cartao: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DFE7F1', borderRadius: 12, padding: 15, marginBottom: 12 },
    nome: { color: '#10264A', fontWeight: '700', fontSize: 16 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 8 },
    estado: { color: '#146BE8', fontWeight: '700', marginTop: 5 },
    botao: { padding: 12, backgroundColor: '#146BE8', borderRadius: 8, alignItems: 'center', marginTop: 10 },
    secundario: { backgroundColor: '#EAF2FF' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    textoSecundario: { color: '#146BE8' },
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, marginTop: 10, color: '#10264A' },
    erro: { color: '#B42318' },
});
