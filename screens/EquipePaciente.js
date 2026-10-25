// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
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
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: adicionarColaborador,
    adicionarColaborador,
    // Continua a instrução iniciada nas linhas anteriores: consultarEquipe,
    consultarEquipe,
    // Continua a instrução iniciada nas linhas anteriores: listarFisioterapeutas,
    listarFisioterapeutas,
    // Continua a instrução iniciada nas linhas anteriores: removerColaborador,
    removerColaborador,
    // Continua a instrução iniciada nas linhas anteriores: transferirTratamento,
    transferirTratamento,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/fisioterapeuta/equipe';
} from '../services/fisioterapeuta/equipe';

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EquipePaciente({ navigation, route }) {
export default function EquipePaciente({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const paciente = route.params?.patient;
    const paciente = route.params?.patient;
    // Declara ou atualiza os dados usados por este trecho: const idPaciente = paciente?.id;
    const idPaciente = paciente?.id;
    // Declara ou atualiza os dados usados por este trecho: const [tratamentos, setTratamentos] = useState([]);
    const [tratamentos, setTratamentos] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [profissionais, setProfissionais] = useState([]);
    const [profissionais, setProfissionais] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [idVinculo, setIdVinculo] = useState(null);
    const [idVinculo, setIdVinculo] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [destino, setDestino] = useState(null);
    const [destino, setDestino] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [manterAnterior, setManterAnterior] = useState(false);
    const [manterAnterior, setManterAnterior] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [salvando, setSalvando] = useState(false);
    const [salvando, setSalvando] = useState(false);

    // Declara ou atualiza os dados usados por este trecho: const carregar = useCallback(async () => {
    const carregar = useCallback(async () => {
        // Controla este caminho condicional: if (!idPaciente) return;
        if (!idPaciente) return;
        // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
        setCarregando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [equipe, lista] = await Promise.all([
            const [equipe, lista] = await Promise.all([
                // Continua a instrução iniciada nas linhas anteriores: consultarEquipe(idPaciente), listarFisioterapeutas(),
                consultarEquipe(idPaciente), listarFisioterapeutas(),
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
            // Continua a instrução iniciada nas linhas anteriores: setTratamentos(equipe.tratamentos || []);
            setTratamentos(equipe.tratamentos || []);
            // Continua a instrução iniciada nas linhas anteriores: setProfissionais(lista.fisioterapeutas || []);
            setProfissionais(lista.fisioterapeutas || []);
            // Continua a instrução iniciada nas linhas anteriores: setIdVinculo((atual) => equipe.tratamentos?.some((item) => item.id_vinculo === atual)
            setIdVinculo((atual) => equipe.tratamentos?.some((item) => item.id_vinculo === atual)
                // Continua a instrução iniciada nas linhas anteriores: ? atual : equipe.tratamentos?.[0]?.id_vinculo);
                ? atual : equipe.tratamentos?.[0]?.id_vinculo);
        // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
        } catch (erro) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível carregar a equipe', erro.message);
            Alert.alert('Não foi possível carregar a equipe', erro.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [idPaciente]);
    }, [idPaciente]);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => { carregar(); }, [carregar]));
    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    // Declara ou atualiza os dados usados por este trecho: const tratamento = tratamentos.find((item) => item.id_vinculo === idVinculo);
    const tratamento = tratamentos.find((item) => item.id_vinculo === idVinculo);
    // Declara ou atualiza os dados usados por este trecho: const disponiveis = profissionais.filter((item) =>
    const disponiveis = profissionais.filter((item) =>
        // Continua a instrução iniciada nas linhas anteriores: item.id_usuario !== tratamento?.responsavel.id_usuario);
        item.id_usuario !== tratamento?.responsavel.id_usuario);

    // Define uma função para agrupar este comportamento: async function adicionar() {
    async function adicionar() {
        // Controla este caminho condicional: if (!destino || !tratamento) return;
        if (!destino || !tratamento) return;
        // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
        setSalvando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Aguarda a conclusão da operação assíncrona: await adicionarColaborador(paciente.id, idVinculo, destino);
            await adicionarColaborador(paciente.id, idVinculo, destino);
            // Continua a instrução iniciada nas linhas anteriores: setDestino(null);
            setDestino(null);
            // Aguarda a conclusão da operação assíncrona: await carregar();
            await carregar();
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Equipe atualizada', 'O profissional pode acompanhar este tratamento.');
            Alert.alert('Equipe atualizada', 'O profissional pode acompanhar este tratamento.');
        // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
        } catch (erro) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível adicionar', erro.message);
            Alert.alert('Não foi possível adicionar', erro.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
            setSalvando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function remover(idProfissional) {
    function remover(idProfissional) {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Remover profissional?', 'Ele perderá o acesso a este tratamento.', [
        Alert.alert('Remover profissional?', 'Ele perderá o acesso a este tratamento.', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Voltar', style: 'cancel' },
            { text: 'Voltar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Remover', style: 'destructive', onPress: async () => {
            { text: 'Remover', style: 'destructive', onPress: async () => {
                // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
                setSalvando(true);
                // Organiza o tratamento de erros neste trecho: try {
                try {
                    // Aguarda a conclusão da operação assíncrona: await removerColaborador(paciente.id, idVinculo, idProfissional);
                    await removerColaborador(paciente.id, idVinculo, idProfissional);
                    // Aguarda a conclusão da operação assíncrona: await carregar();
                    await carregar();
                // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
                } catch (erro) {
                    // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível remover', erro.message);
                    Alert.alert('Não foi possível remover', erro.message);
                // Continua a instrução iniciada nas linhas anteriores: } finally {
                } finally {
                    // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
                    setSalvando(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } },
            } },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function transferir() {
    function transferir() {
        // Controla este caminho condicional: if (!destino || !tratamento) return;
        if (!destino || !tratamento) return;
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Transferir tratamento?', 'As sessões pendentes passarão para o novo responsável.', [
        Alert.alert('Transferir tratamento?', 'As sessões pendentes passarão para o novo responsável.', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Voltar', style: 'cancel' },
            { text: 'Voltar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Transferir', onPress: async () => {
            { text: 'Transferir', onPress: async () => {
                // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
                setSalvando(true);
                // Organiza o tratamento de erros neste trecho: try {
                try {
                    // Aguarda a conclusão da operação assíncrona: await transferirTratamento(paciente.id, idVinculo, destino, manterAnterior);
                    await transferirTratamento(paciente.id, idVinculo, destino, manterAnterior);
                    // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Tratamento transferido', 'A equipe foi atualizada.', [
                    Alert.alert('Tratamento transferido', 'A equipe foi atualizada.', [
                        // Abre ou continua uma estrutura de dados ou chamada: { text: 'OK', onPress: () => navigation.goBack() },
                        { text: 'OK', onPress: () => navigation.goBack() },
                    // Fecha a estrutura aberta nas linhas anteriores.
                    ]);
                // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
                } catch (erro) {
                    // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível transferir', erro.message);
                    Alert.alert('Não foi possível transferir', erro.message);
                // Continua a instrução iniciada nas linhas anteriores: } finally {
                } finally {
                    // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
                    setSalvando(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } },
            } },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title={`Equipe de ${paciente?.name || 'paciente'}`} />
            <ScrollView contentContainerStyle={styles.conteudo}>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!carregando && tratamentos.length > 1 && <Text style={styles.rotulo}>Tratamento</Text>}
                {tratamentos.length > 1 && tratamentos.map((item) => (
                    // Insere este elemento na interface: <Pressable key={item.id_vinculo} onPress={() => {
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
                            // Insere este elemento na interface: <Pressable key={item.id_usuario} onPress={() => setDestino(item.id_usuario)}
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { flex: 1, backgroundColor: '#F6FAFD' },
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 20, gap: 12, paddingBottom: 40 },
    conteudo: { padding: 20, gap: 12, paddingBottom: 40 },
    // Continua a instrução iniciada nas linhas anteriores: cartao: { padding: 16, gap: 10, borderRadius: 12, backgroundColor: '#FFFFFF' },
    cartao: { padding: 16, gap: 10, borderRadius: 12, backgroundColor: '#FFFFFF' },
    // Continua a instrução iniciada nas linhas anteriores: rotulo: { color: '#46556A', fontSize: 13, fontWeight: '700' },
    rotulo: { color: '#46556A', fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: nome: { color: '#162840', fontSize: 15, fontWeight: '600', flex: 1 },
    nome: { color: '#162840', fontSize: 15, fontWeight: '600', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: linha: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 7 },
    linha: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 7 },
    // Continua a instrução iniciada nas linhas anteriores: opcao: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#D4DFEB', backgroundColor: '#FFFFFF' },
    opcao: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#D4DFEB', backgroundColor: '#FFFFFF' },
    // Continua a instrução iniciada nas linhas anteriores: selecionado: { borderColor: '#1471E6', backgroundColor: '#ECF5FF' },
    selecionado: { borderColor: '#1471E6', backgroundColor: '#ECF5FF' },
    // Continua a instrução iniciada nas linhas anteriores: remover: { color: '#B42318', fontWeight: '700' },
    remover: { color: '#B42318', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: botao: { padding: 14, borderRadius: 8, backgroundColor: '#1471E6', alignItems: 'center' },
    botao: { padding: 14, borderRadius: 8, backgroundColor: '#1471E6', alignItems: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFFFFF', fontWeight: '700' },
    textoBotao: { color: '#FFFFFF', fontWeight: '700' },
// Fecha a estrutura aberta nas linhas anteriores.
});
