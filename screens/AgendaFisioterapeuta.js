import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TextInput } from '../components/AccessibleText';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import {
    agendaFisioterapeuta, alterarConsultaFisioterapeuta,
} from '../services/fisioterapeuta/sessoes';

function dataBrasileira(valor) {
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor || '');
    return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : valor;
}

function dataParaAPI(valor) {
    const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor || '');
    if (!partes) return null;
    const data = new Date(Number(partes[3]), Number(partes[2]) - 1, Number(partes[1]));
    if (data.getDate() !== Number(partes[1]) || data.getMonth() !== Number(partes[2]) - 1) return null;
    return `${partes[3]}-${partes[2]}-${partes[1]}`;
}

function Botao({ titulo, onPress, secundario = false, disabled = false }) {
    return (
        <Pressable
            accessibilityRole="button"
            disabled={disabled}
            onPress={onPress}
            style={[styles.botao, secundario && styles.botaoSecundario, disabled && styles.desabilitado]}
        >
            <Text style={[styles.textoBotao, secundario && styles.textoSecundario]}>{titulo}</Text>
        </Pressable>
    );
}

export default function AgendaFisioterapeuta({ navigation }) {
    const [consultas, setConsultas] = useState([]);
    const [fila, setFila] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [ocupado, setOcupado] = useState(false);
    const [erro, setErro] = useState('');
    const [editando, setEditando] = useState(null);
    const [data, setData] = useState('');
    const [hora, setHora] = useState('');

    const carregar = useCallback(async () => {
        setCarregando(true);
        try {
            const resposta = await agendaFisioterapeuta();
            setConsultas(resposta.consultas || []);
            setFila(resposta.fila || []);
            setErro('');
        } catch (falha) {
            setErro(falha.message || 'Não foi possível carregar a agenda.');
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        carregar();
    }, [carregar]));

    async function executar(id, acao, dados = {}) {
        setOcupado(true);
        try {
            const resposta = await alterarConsultaFisioterapeuta(id, acao, dados);
            setEditando(null);
            await carregar();
            Alert.alert('Pronto', resposta.mensagem || 'Consulta atualizada.');
        } catch (falha) {
            Alert.alert('Não foi possível concluir', falha.message);
        } finally {
            setOcupado(false);
        }
    }

    function confirmarCancelamento(consulta) {
        Alert.alert(
            'Cancelar consulta?',
            `O horário de ${consulta.paciente} poderá ser oferecido à lista de espera.`,
            [
                { text: 'Voltar', style: 'cancel' },
                { text: 'Cancelar consulta', style: 'destructive',
                    onPress: () => executar(consulta.id_sessao, 'cancelar') },
            ],
        );
    }

    function salvarReagendamento(consulta) {
        const dataISO = dataParaAPI(data.trim());
        const horaValida = /^([01]\d|2[0-3]):[0-5]\d$/.test(hora.trim());
        if (!dataISO || !horaValida) {
            Alert.alert('Confira o horário', 'Informe a data em DD/MM/AAAA e a hora em HH:MM.');
            return;
        }
        executar(consulta.id_sessao, 'reagendar', { data: dataISO, hora: hora.trim() });
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title="Agenda e lista de espera" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <Text style={styles.titulo}>Consultas</Text>
                <Text style={styles.ajuda}>Gerencie os horários dos seus pacientes. Após a consulta, confirme o atendimento realizado.</Text>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!!erro && <View>
                    <Text style={styles.erro}>{erro}</Text>
                    <Botao titulo="Tentar novamente" secundario onPress={carregar} />
                </View>}
                {!carregando && !erro && !consultas.length &&
                    <Text style={styles.ajuda}>Nenhuma consulta pendente nos últimos 30 dias.</Text>}
                {consultas.map((consulta) => (
                    <View key={consulta.id_sessao} style={styles.cartao}>
                        <Text style={styles.nome}>{consulta.paciente}</Text>
                        <Text style={styles.ajuda}>
                            {dataBrasileira(consulta.data)} às {consulta.hora} · {consulta.duracao} minutos
                        </Text>
                        <Text style={styles.estado}>
                            {consulta.confirmada_pelo_paciente ? 'Paciente confirmou' : 'Aguardando confirmação do paciente'}
                        </Text>
                        {consulta.passada ? (
                            <Botao
                                titulo="Confirmar atendimento realizado"
                                disabled={ocupado}
                                onPress={() => executar(consulta.id_sessao, 'confirmar-atendimento')}
                            />
                        ) : (
                            <>
                                {editando === consulta.id_sessao ? (
                                    <View>
                                        <TextInput
                                            accessibilityLabel="Nova data da consulta"
                                            keyboardType="numeric"
                                            placeholder="DD/MM/AAAA"
                                            value={data}
                                            onChangeText={setData}
                                            style={styles.entrada}
                                        />
                                        <TextInput
                                            accessibilityLabel="Nova hora da consulta"
                                            keyboardType="numeric"
                                            placeholder="HH:MM"
                                            value={hora}
                                            onChangeText={setHora}
                                            style={styles.entrada}
                                        />
                                        <Botao titulo="Salvar novo horário" disabled={ocupado}
                                            onPress={() => salvarReagendamento(consulta)} />
                                        <Botao titulo="Voltar" secundario onPress={() => setEditando(null)} />
                                    </View>
                                ) : (
                                    <Botao titulo="Reagendar" secundario disabled={ocupado}
                                        onPress={() => {
                                            setData(dataBrasileira(consulta.data));
                                            setHora(consulta.hora);
                                            setEditando(consulta.id_sessao);
                                        }} />
                                )}
                                <Botao titulo="Cancelar consulta" secundario disabled={ocupado}
                                    onPress={() => confirmarCancelamento(consulta)} />
                            </>
                        )}
                    </View>
                ))}

                <Text style={styles.titulo}>Lista de espera · {fila.length}</Text>
                <Text style={styles.ajuda}>A vaga liberada é oferecida automaticamente ao primeiro paciente com horário compatível. Ele pode aceitá-la pelo aplicativo.</Text>
                {!carregando && !erro && !fila.length &&
                    <Text style={styles.ajuda}>Nenhum paciente está aguardando vaga.</Text>}
                {fila.map((item) => (
                    <View key={item.id_vinculo} style={styles.cartao}>
                        <Text style={styles.nome}>{item.posicao}º · {item.paciente}</Text>
                        {item.entrou_em && <Text style={styles.ajuda}>
                            Entrou em {dataBrasileira(item.entrou_em.slice(0, 10))}
                        </Text>}
                        {item.oferta && <Text style={styles.estado}>
                            Oferta enviada: {dataBrasileira(item.oferta.data)} às {item.oferta.hora} · R$ {Number(item.oferta.valor).toFixed(2).replace('.', ',')}
                        </Text>}
                    </View>
                ))}
            </ScrollView>
            <MenuFisioterapeuta activeTab="Sessoes" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 40 },
    titulo: { fontSize: 21, fontWeight: '800', color: '#10264A', marginTop: 16, marginBottom: 8 },
    cartao: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DFE7F1',
        borderRadius: 12, padding: 15, marginBottom: 12 },
    nome: { fontSize: 16, fontWeight: '700', color: '#10264A', marginBottom: 4 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 9 },
    estado: { color: '#146BE8', fontWeight: '700', marginBottom: 6 },
    erro: { color: '#B42318', marginBottom: 10 },
    entrada: { borderWidth: 1, borderColor: '#B8C8DD', borderRadius: 8, padding: 11,
        marginTop: 8, color: '#10264A', backgroundColor: '#FFF' },
    botao: { backgroundColor: '#146BE8', borderRadius: 8, padding: 12,
        alignItems: 'center', marginTop: 9 },
    botaoSecundario: { backgroundColor: '#EAF2FF' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    textoSecundario: { color: '#146BE8' },
    desabilitado: { opacity: 0.5 },
});
