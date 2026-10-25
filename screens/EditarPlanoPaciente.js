// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import React, { useCallback, useState } from 'react';
import React, { useCallback, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import { listExercises } from '../services/fisioterapeuta/exercicios';
import { listExercises } from '../services/fisioterapeuta/exercicios';
// Importa os módulos ou valores indicados: import { detalhesModeloPlano, modelosPlano, planoPaciente, salvarPlanoPaciente } from '../services/s
import { detalhesModeloPlano, modelosPlano, planoPaciente, salvarPlanoPaciente } from '../services/sprintMobile';

// Declara ou atualiza os dados usados por este trecho: const PADRAO = { series: '3', repeticoes: '10', tempo: '60', intervalo: '30', dificuldade: '1', angulo_mi
const PADRAO = { series: '3', repeticoes: '10', tempo: '60', intervalo: '30', dificuldade: '1', angulo_minimo: '', angulo_maximo: '', criterios: '' };

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EditarPlanoPaciente({ navigation, route }) {
export default function EditarPlanoPaciente({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const paciente = route.params?.patient;
    const paciente = route.params?.patient;
    // Declara ou atualiza os dados usados por este trecho: const pacienteId = paciente?.id;
    const pacienteId = paciente?.id;
    // Declara ou atualiza os dados usados por este trecho: const [catalogo, setCatalogo] = useState([]);
    const [catalogo, setCatalogo] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [itens, setItens] = useState({});
    const [itens, setItens] = useState({});
    // Declara ou atualiza os dados usados por este trecho: const [modelos, setModelos] = useState([]);
    const [modelos, setModelos] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [modeloId, setModeloId] = useState(null);
    const [modeloId, setModeloId] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [estado, setEstado] = useState('ativo');
    const [estado, setEstado] = useState('ativo');
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [salvando, setSalvando] = useState(false);
    const [salvando, setSalvando] = useState(false);

    // Declara ou atualiza os dados usados por este trecho: const carregar = useCallback(async () => {
    const carregar = useCallback(async () => {
        // Controla este caminho condicional: if (!pacienteId) return;
        if (!pacienteId) return;
        // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
        setCarregando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [todos, plano, listaModelos] = await Promise.all([listExercises(), planoPaciente(pacienteId), model
            const [todos, plano, listaModelos] = await Promise.all([listExercises(), planoPaciente(pacienteId), modelosPlano()]);
            // Continua a instrução iniciada nas linhas anteriores: setCatalogo(Array.isArray(todos) ? todos : []);
            setCatalogo(Array.isArray(todos) ? todos : []);
            // Continua a instrução iniciada nas linhas anteriores: setModelos(listaModelos.modelos || []);
            setModelos(listaModelos.modelos || []);
            // Continua a instrução iniciada nas linhas anteriores: setEstado(plano.estado || 'ativo');
            setEstado(plano.estado || 'ativo');
            // Continua a instrução iniciada nas linhas anteriores: setModeloId(plano.id_plano || null);
            setModeloId(plano.id_plano || null);
            // Continua a instrução iniciada nas linhas anteriores: setItens(Object.fromEntries((plano.exercicios || []).map((item) => [
            setItens(Object.fromEntries((plano.exercicios || []).map((item) => [
                // Continua a instrução iniciada nas linhas anteriores: item.id_exercicio,
                item.id_exercicio,
                // Abre ou continua uma estrutura de dados ou chamada: { ...PADRAO, ...Object.fromEntries(Object.entries(item).map(([chave, valor]) => [chave, String(valor
                { ...PADRAO, ...Object.fromEntries(Object.entries(item).map(([chave, valor]) => [chave, String(valor ?? '')])) },
            // Fecha a estrutura aberta nas linhas anteriores.
            ])));
        // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
        } catch (erro) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível carregar o plano', erro.message);
            Alert.alert('Não foi possível carregar o plano', erro.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [pacienteId]);
    }, [pacienteId]);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => { carregar(); }, [carregar]));
    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    // Define uma função para agrupar este comportamento: function alternar(exercicio) {
    function alternar(exercicio) {
        // Continua a instrução iniciada nas linhas anteriores: setItens((atual) => {
        setItens((atual) => {
            // Declara ou atualiza os dados usados por este trecho: const proximo = { ...atual };
            const proximo = { ...atual };
            // Controla este caminho condicional: if (proximo[exercicio.id_exercicio]) delete proximo[exercicio.id_exercicio];
            if (proximo[exercicio.id_exercicio]) delete proximo[exercicio.id_exercicio];
            // Controla este caminho condicional: else proximo[exercicio.id_exercicio] = { ...PADRAO, nome: exercicio.nome };
            else proximo[exercicio.id_exercicio] = { ...PADRAO, nome: exercicio.nome };
            // Devolve o resultado desta função: return proximo;
            return proximo;
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function alterar(id, campo, valor) {
    function alterar(id, campo, valor) {
        // Continua a instrução iniciada nas linhas anteriores: setItens((atual) => ({ ...atual, [id]: { ...atual[id], [campo]: valor } }));
        setItens((atual) => ({ ...atual, [id]: { ...atual[id], [campo]: valor } }));
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function aplicarModelo(modelo) {
    async function aplicarModelo(modelo) {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const detalhes = await detalhesModeloPlano(modelo.id_plano);
            const detalhes = await detalhesModeloPlano(modelo.id_plano);
            // Continua a instrução iniciada nas linhas anteriores: setItens(Object.fromEntries(detalhes.exercicios.map((item) => [
            setItens(Object.fromEntries(detalhes.exercicios.map((item) => [
                // Continua a instrução iniciada nas linhas anteriores: item.id_exercicio,
                item.id_exercicio,
                // Abre ou continua uma estrutura de dados ou chamada: { ...PADRAO, ...Object.fromEntries(Object.entries(item).map(([chave, valor]) => [chave, String(valor
                { ...PADRAO, ...Object.fromEntries(Object.entries(item).map(([chave, valor]) => [chave, String(valor ?? '')])) },
            // Fecha a estrutura aberta nas linhas anteriores.
            ])));
            // Continua a instrução iniciada nas linhas anteriores: setModeloId(modelo.id_plano);
            setModeloId(modelo.id_plano);
        // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
        } catch (erro) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível abrir o modelo', erro.message);
            Alert.alert('Não foi possível abrir o modelo', erro.message);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function salvar() {
    async function salvar() {
        // Declara ou atualiza os dados usados por este trecho: const exercicios = Object.entries(itens).map(([id, item]) => ({
        const exercicios = Object.entries(itens).map(([id, item]) => ({
            // Continua a instrução iniciada nas linhas anteriores: id_exercicio: Number(id),
            id_exercicio: Number(id),
            // Continua a instrução iniciada nas linhas anteriores: series: Number(item.series),
            series: Number(item.series),
            // Continua a instrução iniciada nas linhas anteriores: repeticoes: Number(item.repeticoes),
            repeticoes: Number(item.repeticoes),
            // Continua a instrução iniciada nas linhas anteriores: tempo: Number(item.tempo),
            tempo: Number(item.tempo),
            // Continua a instrução iniciada nas linhas anteriores: intervalo: Number(item.intervalo),
            intervalo: Number(item.intervalo),
            // Continua a instrução iniciada nas linhas anteriores: dificuldade: Number(item.dificuldade),
            dificuldade: Number(item.dificuldade),
            // Continua a instrução iniciada nas linhas anteriores: angulo_minimo: item.angulo_minimo === '' ? null : Number(item.angulo_minimo),
            angulo_minimo: item.angulo_minimo === '' ? null : Number(item.angulo_minimo),
            // Continua a instrução iniciada nas linhas anteriores: angulo_maximo: item.angulo_maximo === '' ? null : Number(item.angulo_maximo),
            angulo_maximo: item.angulo_maximo === '' ? null : Number(item.angulo_maximo),
            // Continua a instrução iniciada nas linhas anteriores: criterios: item.criterios || '',
            criterios: item.criterios || '',
        // Fecha a estrutura aberta nas linhas anteriores.
        }));
        // Controla este caminho condicional: if (exercicios.some((item) => !(
        if (exercicios.some((item) => !(
            // Continua a instrução iniciada nas linhas anteriores: item.series >= 1 && item.series <= 30 && item.repeticoes >= 1 && item.repeticoes <= 200
            item.series >= 1 && item.series <= 30 && item.repeticoes >= 1 && item.repeticoes <= 200
            // Continua a instrução iniciada nas linhas anteriores: && item.tempo >= 1 && item.tempo <= 3600 && item.dificuldade >= 1 && item.dificuldade <= 5
            && item.tempo >= 1 && item.tempo <= 3600 && item.dificuldade >= 1 && item.dificuldade <= 5
            // Continua a instrução iniciada nas linhas anteriores: && item.intervalo >= 0 && item.intervalo <= 3600
            && item.intervalo >= 0 && item.intervalo <= 3600
            // Continua a instrução iniciada nas linhas anteriores: && ((item.angulo_minimo === null && item.angulo_maximo === null)
            && ((item.angulo_minimo === null && item.angulo_maximo === null)
                // Mesmo intervalo aceito pela API e pelo cálculo da câmera.
                // Continua a instrução iniciada nas linhas anteriores: || (item.angulo_minimo !== null && item.angulo_maximo !== null
                || (item.angulo_minimo !== null && item.angulo_maximo !== null
                    // Continua a instrução iniciada nas linhas anteriores: && item.angulo_minimo >= 0 && item.angulo_maximo <= 180
                    && item.angulo_minimo >= 0 && item.angulo_maximo <= 180
                    // Continua a instrução iniciada nas linhas anteriores: && item.angulo_minimo <= item.angulo_maximo))
                    && item.angulo_minimo <= item.angulo_maximo))
        // Continua a instrução iniciada nas linhas anteriores: ))) {
        ))) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Confira o plano', 'Preencha séries, repetições, tempo e dificuldade de cada exercício selecionado
            Alert.alert('Confira o plano', 'Preencha séries, repetições, tempo e dificuldade de cada exercício selecionado.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
        setSalvando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Aguarda a conclusão da operação assíncrona: await salvarPlanoPaciente(paciente.id, exercicios, modeloId, estado === 'concluido');
            await salvarPlanoPaciente(paciente.id, exercicios, modeloId, estado === 'concluido');
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Plano salvo', 'Os exercícios do paciente foram atualizados.', [
            Alert.alert('Plano salvo', 'Os exercícios do paciente foram atualizados.', [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'OK', onPress: () => navigation.goBack() },
                { text: 'OK', onPress: () => navigation.goBack() },
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
        // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
        } catch (erro) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível salvar', erro.message);
            Alert.alert('Não foi possível salvar', erro.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
            setSalvando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title={`Plano de ${paciente?.name || 'paciente'}`} />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <Text style={styles.ajuda}>Selecione exercícios e ajuste a prescrição individual. Os removidos saem do plano ativo.</Text>
                <Text style={styles.ajuda}>Fase: {estado === 'manutencao' ? 'manutenção' : estado === 'concluido' ? 'tratamento concluído' : 'tratamento ativo'}</Text>
                <Text style={styles.nome}>Modelos reutilizáveis</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.modelos}>
                    {modelos.filter((modelo) => (estado === 'concluido' || estado === 'manutencao')
                        // Continua a instrução iniciada nas linhas anteriores: ? modelo.tipo === 'MANUTENCAO' : modelo.tipo === 'TRATAMENTO').map((modelo) => (
                        ? modelo.tipo === 'MANUTENCAO' : modelo.tipo === 'TRATAMENTO').map((modelo) => (
                        <Pressable key={modelo.id_plano} onPress={() => aplicarModelo(modelo)} style={styles.modelo}>
                            <Text style={styles.selecao}>{modelo.nome}</Text>
                        </Pressable>
                    ))}
                </ScrollView>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {catalogo.map((exercicio) => {
                    // Declara ou atualiza os dados usados por este trecho: const item = itens[exercicio.id_exercicio];
                    const item = itens[exercicio.id_exercicio];
                    // Devolve o resultado desta função: return (
                    return (
                        <View key={exercicio.id_exercicio} style={styles.cartao}>
                            <Pressable onPress={() => alternar(exercicio)} style={styles.cabecalho}>
                                <Text style={styles.nome}>{exercicio.nome}</Text>
                                <Text style={styles.selecao}>{item ? '✓ Selecionado' : '+ Adicionar'}</Text>
                            </Pressable>
                            {item && <View style={styles.campos}>
                                {[
                                    // Abre ou continua uma estrutura de dados ou chamada: ['series', 'Séries'], ['repeticoes', 'Repetições'],
                                    ['series', 'Séries'], ['repeticoes', 'Repetições'],
                                    // Abre ou continua uma estrutura de dados ou chamada: ['tempo', 'Tempo (s)'], ['intervalo', 'Intervalo (s)'],
                                    ['tempo', 'Tempo (s)'], ['intervalo', 'Intervalo (s)'],
                                    // Abre ou continua uma estrutura de dados ou chamada: ['dificuldade', 'Dificuldade (1–5)'],
                                    ['dificuldade', 'Dificuldade (1–5)'],
                                    // Abre ou continua uma estrutura de dados ou chamada: ['angulo_minimo', 'Ângulo mínimo'], ['angulo_maximo', 'Ângulo máximo'],
                                    ['angulo_minimo', 'Ângulo mínimo'], ['angulo_maximo', 'Ângulo máximo'],
                                // Continua a instrução iniciada nas linhas anteriores: ].map(([campo, titulo]) => (
                                ].map(([campo, titulo]) => (
                                    <View key={campo} style={styles.campo}>
                                        <Text style={styles.rotulo}>{titulo}</Text>
                                        <TextInput keyboardType="number-pad" value={item[campo]}
                                            onChangeText={(valor) => alterar(exercicio.id_exercicio, campo, valor)}
                                            style={styles.entrada} />
                                    </View>
                                ))}
                                <View style={styles.campoLongo}>
                                    <Text style={styles.rotulo}>Critérios individuais</Text>
                                    <TextInput value={item.criterios} onChangeText={(valor) => alterar(exercicio.id_exercicio, 'criterios', valor)}
                                        maxLength={500} multiline style={styles.entrada} />
                                </View>
                            </View>}
                        </View>
                    // Fecha a estrutura aberta nas linhas anteriores.
                    );
                })}
                {!carregando && <Pressable disabled={salvando} onPress={salvar} style={styles.botao}>
                    <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Salvar plano personalizado'}</Text>
                </Pressable>}
                {!carregando && <Pressable onPress={() => navigation.navigate('EvolucaoPaciente', { patient: paciente })} style={styles.botaoSecundario}>
                    <Text style={styles.textoSecundario}>Diário e alta do paciente</Text>
                </Pressable>}
            </ScrollView>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { flex: 1, backgroundColor: '#F6FAFD' },
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 18, paddingBottom: 40 },
    conteudo: { padding: 18, paddingBottom: 40 },
    // Continua a instrução iniciada nas linhas anteriores: ajuda: { color: '#52637C', marginBottom: 18, lineHeight: 21 },
    ajuda: { color: '#52637C', marginBottom: 18, lineHeight: 21 },
    // Continua a instrução iniciada nas linhas anteriores: cartao: { backgroundColor: '#FFF', padding: 15, marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColo
    cartao: { backgroundColor: '#FFF', padding: 15, marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: '#DFE7F1' },
    // Continua a instrução iniciada nas linhas anteriores: cabecalho: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cabecalho: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: nome: { color: '#10264A', fontWeight: '700', flex: 1 },
    nome: { color: '#10264A', fontWeight: '700', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: selecao: { color: '#146BE8', fontWeight: '700', marginLeft: 10 },
    selecao: { color: '#146BE8', fontWeight: '700', marginLeft: 10 },
    // Continua a instrução iniciada nas linhas anteriores: campos: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 15 },
    campos: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 15 },
    // Continua a instrução iniciada nas linhas anteriores: campo: { width: '47%' },
    campo: { width: '47%' },
    // Continua a instrução iniciada nas linhas anteriores: campoLongo: { width: '100%' },
    campoLongo: { width: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: modelos: { marginVertical: 12 },
    modelos: { marginVertical: 12 },
    // Continua a instrução iniciada nas linhas anteriores: modelo: { padding: 10, marginRight: 8, borderRadius: 8, borderWidth: 1, borderColor: '#B9D4F8', backgroundColo
    modelo: { padding: 10, marginRight: 8, borderRadius: 8, borderWidth: 1, borderColor: '#B9D4F8', backgroundColor: '#F0F7FF' },
    // Continua a instrução iniciada nas linhas anteriores: rotulo: { color: '#52637C', marginBottom: 5 },
    rotulo: { color: '#52637C', marginBottom: 5 },
    // Continua a instrução iniciada nas linhas anteriores: entrada: { borderColor: '#BDC9D8', borderWidth: 1, borderRadius: 8, padding: 8, color: '#10264A' },
    entrada: { borderColor: '#BDC9D8', borderWidth: 1, borderRadius: 8, padding: 8, color: '#10264A' },
    // Continua a instrução iniciada nas linhas anteriores: botao: { backgroundColor: '#146BE8', padding: 15, borderRadius: 9, alignItems: 'center', marginTop: 12 },
    botao: { backgroundColor: '#146BE8', padding: 15, borderRadius: 9, alignItems: 'center', marginTop: 12 },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFF', fontWeight: '700' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: botaoSecundario: { alignItems: 'center', marginTop: 15, padding: 13 },
    botaoSecundario: { alignItems: 'center', marginTop: 15, padding: 13 },
    // Continua a instrução iniciada nas linhas anteriores: textoSecundario: { color: '#146BE8', fontWeight: '700' },
    textoSecundario: { color: '#146BE8', fontWeight: '700' },
// Fecha a estrutura aberta nas linhas anteriores.
});
