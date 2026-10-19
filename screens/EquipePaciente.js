import { Text } from '../components/AccessibleText';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import {
    adicionarColaborador,
    consultarEquipe,
    listarFisioterapeutas,
    removerColaborador,
    transferirTratamento,
} from '../services/fisioterapeuta/equipe';

export default function EquipePaciente({ navigation, route }) {
    const paciente = route.params?.patient;
    const idPaciente = paciente?.id;
    const [tratamentos, setTratamentos] = useState([]);
    const [profissionais, setProfissionais] = useState([]);
    const [idVinculo, setIdVinculo] = useState(null);
    const [destino, setDestino] = useState(null);
    const [manterAnterior, setManterAnterior] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const carregar = useCallback(async () => {
        if (!idPaciente) return;
        setCarregando(true);
        try {
            const [equipe, lista] = await Promise.all([
                consultarEquipe(idPaciente), listarFisioterapeutas(),
            ]);
            setTratamentos(equipe.tratamentos || []);
            setProfissionais(lista.fisioterapeutas || []);
            setIdVinculo((atual) => equipe.tratamentos?.some((item) => item.id_vinculo === atual)
                ? atual : equipe.tratamentos?.[0]?.id_vinculo);
        } catch (erro) {
            Alert.alert('Não foi possível carregar a equipe', erro.message);
        } finally {
            setCarregando(false);
        }
    }, [idPaciente]);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    const tratamento = tratamentos.find((item) => item.id_vinculo === idVinculo);
    const disponiveis = profissionais.filter((item) =>
        item.id_usuario !== tratamento?.responsavel.id_usuario);

    async function adicionar() {
        if (!destino || !tratamento) return;
        setSalvando(true);
        try {
            await adicionarColaborador(paciente.id, idVinculo, destino);
            setDestino(null);
            await carregar();
            Alert.alert('Equipe atualizada', 'O profissional pode acompanhar este tratamento.');
        } catch (erro) {
            Alert.alert('Não foi possível adicionar', erro.message);
        } finally {
            setSalvando(false);
        }
    }

    function remover(idProfissional) {
        Alert.alert('Remover profissional?', 'Ele perderá o acesso a este tratamento.', [
            { text: 'Voltar', style: 'cancel' },
            { text: 'Remover', style: 'destructive', onPress: async () => {
                setSalvando(true);
                try {
                    await removerColaborador(paciente.id, idVinculo, idProfissional);
                    await carregar();
                } catch (erro) {
                    Alert.alert('Não foi possível remover', erro.message);
                } finally {
                    setSalvando(false);
                }
            } },
        ]);
    }

    function transferir() {
        if (!destino || !tratamento) return;
        Alert.alert('Transferir tratamento?', 'As sessões pendentes passarão para o novo responsável.', [
            { text: 'Voltar', style: 'cancel' },
            { text: 'Transferir', onPress: async () => {
                setSalvando(true);
                try {
                    await transferirTratamento(paciente.id, idVinculo, destino, manterAnterior);
                    Alert.alert('Tratamento transferido', 'A equipe foi atualizada.', [
                        { text: 'OK', onPress: () => navigation.goBack() },
                    ]);
                } catch (erro) {
                    Alert.alert('Não foi possível transferir', erro.message);
                } finally {
                    setSalvando(false);
                }
            } },
        ]);
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title={`Equipe de ${paciente?.name || 'paciente'}`} />
            <ScrollView contentContainerStyle={styles.conteudo}>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!carregando && tratamentos.length > 1 && <Text style={styles.rotulo}>Tratamento</Text>}
                {tratamentos.length > 1 && tratamentos.map((item) => (
                    <Pressable key={item.id_vinculo} onPress={() => {
                        setIdVinculo(item.id_vinculo);
                        setDestino(null);
                    }} style={[styles.opcao, idVinculo === item.id_vinculo && styles.selecionado]}>
                        <Text>Tratamento #{item.id_vinculo} · {item.data_inicio || 'sem data'}</Text>
                    </Pressable>
                ))}
                {tratamento && <>
                    <View style={styles.cartao}>
                        <Text style={styles.rotulo}>Responsável</Text>
                        <Text style={styles.nome}>{tratamento.responsavel.nome}</Text>
                        <Text style={styles.rotulo}>Outros profissionais</Text>
                        {tratamento.colaboradores.length === 0 && <Text>Nenhum profissional adicional.</Text>}
                        {tratamento.colaboradores.map((item) => (
                            <View key={item.id_usuario} style={styles.linha}>
                                <Text style={styles.nome}>{item.nome}</Text>
                                {tratamento.pode_gerenciar && <Pressable disabled={salvando}
                                    onPress={() => remover(item.id_usuario)}><Text style={styles.remover}>Remover</Text></Pressable>}
                            </View>
                        ))}
                    </View>
                    {tratamento.pode_gerenciar && <>
                        <Text style={styles.rotulo}>Selecione um fisioterapeuta</Text>
                        {disponiveis.map((item) => (
                            <Pressable key={item.id_usuario} onPress={() => setDestino(item.id_usuario)}
                                style={[styles.opcao, destino === item.id_usuario && styles.selecionado]}>
                                <Text>{item.nome}{destino === item.id_usuario ? ' ✓' : ''}</Text>
                            </Pressable>
                        ))}
                        <Pressable onPress={() => setManterAnterior((valor) => !valor)} style={styles.opcao}>
                            <Text>{manterAnterior ? '☑' : '☐'} Manter responsável atual como colaborador após transferir</Text>
                        </Pressable>
                        <Pressable disabled={!destino || salvando} onPress={adicionar} style={styles.botao}>
                            <Text style={styles.textoBotao}>Adicionar ao acompanhamento</Text>
                        </Pressable>
                        <Pressable disabled={!destino || salvando} onPress={transferir} style={styles.botao}>
                            <Text style={styles.textoBotao}>Transferir tratamento</Text>
                        </Pressable>
                    </>}
                </>}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 20, gap: 12, paddingBottom: 40 },
    cartao: { padding: 16, gap: 10, borderRadius: 12, backgroundColor: '#FFFFFF' },
    rotulo: { color: '#46556A', fontSize: 13, fontWeight: '700' },
    nome: { color: '#162840', fontSize: 15, fontWeight: '600', flex: 1 },
    linha: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 7 },
    opcao: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#D4DFEB', backgroundColor: '#FFFFFF' },
    selecionado: { borderColor: '#1471E6', backgroundColor: '#ECF5FF' },
    remover: { color: '#B42318', fontWeight: '700' },
    botao: { padding: 14, borderRadius: 8, backgroundColor: '#1471E6', alignItems: 'center' },
    textoBotao: { color: '#FFFFFF', fontWeight: '700' },
});
