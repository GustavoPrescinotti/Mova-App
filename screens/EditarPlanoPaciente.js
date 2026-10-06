import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import { listExercises } from '../services/fisioterapeuta/exercicios';
import { planoPaciente, salvarPlanoPaciente } from '../services/sprintMobile';

const PADRAO = { series: '3', repeticoes: '10', tempo: '60', dificuldade: '1' };

export default function EditarPlanoPaciente({ navigation, route }) {
    const paciente = route.params?.patient;
    const pacienteId = paciente?.id;
    const [catalogo, setCatalogo] = useState([]);
    const [itens, setItens] = useState({});
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const carregar = useCallback(async () => {
        if (!pacienteId) return;
        setCarregando(true);
        try {
            const [todos, plano] = await Promise.all([listExercises(), planoPaciente(pacienteId)]);
            setCatalogo(Array.isArray(todos) ? todos : []);
            setItens(Object.fromEntries((plano.exercicios || []).map((item) => [
                item.id_exercicio,
                Object.fromEntries(Object.entries(item).map(([chave, valor]) => [chave, String(valor ?? '')])),
            ])));
        } catch (erro) {
            Alert.alert('Não foi possível carregar o plano', erro.message);
        } finally {
            setCarregando(false);
        }
    }, [pacienteId]);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    function alternar(exercicio) {
        setItens((atual) => {
            const proximo = { ...atual };
            if (proximo[exercicio.id_exercicio]) delete proximo[exercicio.id_exercicio];
            else proximo[exercicio.id_exercicio] = { ...PADRAO, nome: exercicio.nome };
            return proximo;
        });
    }

    function alterar(id, campo, valor) {
        setItens((atual) => ({ ...atual, [id]: { ...atual[id], [campo]: valor } }));
    }

    async function salvar() {
        const exercicios = Object.entries(itens).map(([id, item]) => ({
            id_exercicio: Number(id),
            series: Number(item.series),
            repeticoes: Number(item.repeticoes),
            tempo: Number(item.tempo),
            dificuldade: Number(item.dificuldade),
        }));
        if (exercicios.some((item) => !(
            item.series >= 1 && item.series <= 30 && item.repeticoes >= 1 && item.repeticoes <= 200
            && item.tempo >= 1 && item.tempo <= 3600 && item.dificuldade >= 1 && item.dificuldade <= 5
        ))) {
            Alert.alert('Confira o plano', 'Preencha séries, repetições, tempo e dificuldade de cada exercício selecionado.');
            return;
        }
        setSalvando(true);
        try {
            await salvarPlanoPaciente(paciente.id, exercicios);
            Alert.alert('Plano salvo', 'Os exercícios do paciente foram atualizados.', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (erro) {
            Alert.alert('Não foi possível salvar', erro.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title={`Plano de ${paciente?.name || 'paciente'}`} />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <Text style={styles.ajuda}>Selecione exercícios e ajuste a prescrição individual. Os removidos saem do plano ativo.</Text>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {catalogo.map((exercicio) => {
                    const item = itens[exercicio.id_exercicio];
                    return (
                        <View key={exercicio.id_exercicio} style={styles.cartao}>
                            <Pressable onPress={() => alternar(exercicio)} style={styles.cabecalho}>
                                <Text style={styles.nome}>{exercicio.nome}</Text>
                                <Text style={styles.selecao}>{item ? '✓ Selecionado' : '+ Adicionar'}</Text>
                            </Pressable>
                            {item && <View style={styles.campos}>
                                {[
                                    ['series', 'Séries'], ['repeticoes', 'Repetições'],
                                    ['tempo', 'Tempo (s)'], ['dificuldade', 'Dificuldade (1–5)'],
                                ].map(([campo, titulo]) => (
                                    <View key={campo} style={styles.campo}>
                                        <Text style={styles.rotulo}>{titulo}</Text>
                                        <TextInput keyboardType="number-pad" value={item[campo]}
                                            onChangeText={(valor) => alterar(exercicio.id_exercicio, campo, valor)}
                                            style={styles.entrada} />
                                    </View>
                                ))}
                            </View>}
                        </View>
                    );
                })}
                {!carregando && <Pressable disabled={salvando} onPress={salvar} style={styles.botao}>
                    <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Salvar plano personalizado'}</Text>
                </Pressable>}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 40 },
    ajuda: { color: '#52637C', marginBottom: 18, lineHeight: 21 },
    cartao: { backgroundColor: '#FFF', padding: 15, marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: '#DFE7F1' },
    cabecalho: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    nome: { color: '#10264A', fontWeight: '700', flex: 1 },
    selecao: { color: '#146BE8', fontWeight: '700', marginLeft: 10 },
    campos: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 15 },
    campo: { width: '47%' },
    rotulo: { color: '#52637C', marginBottom: 5 },
    entrada: { borderColor: '#BDC9D8', borderWidth: 1, borderRadius: 8, padding: 8, color: '#10264A' },
    botao: { backgroundColor: '#146BE8', padding: 15, borderRadius: 9, alignItems: 'center', marginTop: 12 },
    textoBotao: { color: '#FFF', fontWeight: '700' },
});
