import { Text, TextInput } from '../components/AccessibleText';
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
import { altaPaciente, diarioPaciente, planoPaciente, registrarAltaPaciente, registrarObservacaoPaciente } from '../services/sprintMobile';

export default function EvolucaoPaciente({ navigation, route }) {
    const paciente = route.params?.patient;
    const pacienteId = paciente?.id;
    const [registros, setRegistros] = useState([]);
    const [alta, setAlta] = useState(null);
    const [estadoPlano, setEstadoPlano] = useState('ativo');
    const [observacao, setObservacao] = useState('');
    const [dor, setDor] = useState('');
    const [resumo, setResumo] = useState('');
    const [orientacoes, setOrientacoes] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');

    const carregar = useCallback(async () => {
        if (!pacienteId) return;
        setCarregando(true);
        try {
            const [diario, relatorio, plano] = await Promise.all([
                diarioPaciente(pacienteId), altaPaciente(pacienteId),
                planoPaciente(pacienteId).catch(() => null),
            ]);
            setRegistros(diario.registros || []);
            setAlta(relatorio.alta || null);
            if (plano) setEstadoPlano(plano.estado || 'ativo');
            setErro('');
        } catch (falha) {
            setErro(falha.message || 'Não foi possível carregar a evolução.');
        } finally {
            setCarregando(false);
        }
    }, [pacienteId]);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    async function salvarObservacao() {
        const texto = observacao.trim();
        const nota = dor.trim();
        if (!texto || texto.length > 2000 || (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10))) {
            Alert.alert('Confira a observação', 'Escreva uma observação e use nota de dor de 0 a 10, se necessário.');
            return;
        }
        setSalvando(true);
        try {
            await registrarObservacaoPaciente(pacienteId, texto, nota === '' ? null : Number(nota));
            setObservacao('');
            setDor('');
            await carregar();
        } catch (falha) {
            Alert.alert('Não foi possível salvar', falha.message);
        } finally {
            setSalvando(false);
        }
    }

    function confirmarAlta() {
        if (resumo.trim().length < 20 || orientacoes.trim().length < 20) {
            Alert.alert('Confira o relatório', 'Escreva pelo menos 20 caracteres no resumo clínico e nas orientações.');
            return;
        }
        Alert.alert('Registrar alta?', 'O plano ativo será encerrado e o paciente poderá consultar o relatório final.', [
            { text: 'Voltar', style: 'cancel' },
            { text: 'Registrar alta', onPress: async () => {
                setSalvando(true);
                try {
                    const resposta = await registrarAltaPaciente(pacienteId, resumo.trim(), orientacoes.trim());
                    setAlta(resposta.alta);
                    setEstadoPlano('concluido');
                    setResumo('');
                    setOrientacoes('');
                    await carregar();
                    Alert.alert('Alta registrada', 'O relatório está disponível para o paciente. Agora você pode criar um plano de manutenção.');
                } catch (falha) {
                    Alert.alert('Não foi possível registrar a alta', falha.message);
                } finally {
                    setSalvando(false);
                }
            } },
        ]);
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title={`Evolução de ${paciente?.name || 'paciente'}`} />
            <ScrollView contentContainerStyle={styles.conteudo}>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!!erro && <Text style={styles.erro}>{erro}</Text>}

                <Text style={styles.secao}>Diário de evolução</Text>
                <View style={styles.cartao}>
                    <Text style={styles.titulo}>Observação do fisioterapeuta</Text>
                    <TextInput multiline maxLength={2000} accessibilityLabel="Observação de evolução"
                        placeholder="Registre a evolução observada..." value={observacao}
                        onChangeText={setObservacao} style={[styles.entrada, styles.textoLongo]} />
                    <TextInput keyboardType="number-pad" maxLength={2} accessibilityLabel="Dor observada ou relatada, opcional"
                        placeholder="Dor relatada (0 a 10, opcional)" value={dor}
                        onChangeText={setDor} style={styles.entrada} />
                    <Pressable disabled={salvando} onPress={salvarObservacao} style={styles.botao}>
                        <Text style={styles.textoBotao}>Salvar observação</Text>
                    </Pressable>
                </View>
                {!carregando && !registros.length && <Text style={styles.ajuda}>Nenhum registro ainda.</Text>}
                {registros.map((registro) => <View key={registro.id} style={styles.cartao}>
                    <Text style={styles.meta}>{new Date(registro.data).toLocaleString('pt-BR')} · {registro.autor}</Text>
                    <Text style={styles.corpo}>{registro.texto}</Text>
                    {registro.dor != null && <Text style={styles.meta}>Dor informada: {registro.dor}/10</Text>}
                </View>)}

                <Text style={styles.secao}>Alta e relatório final</Text>
                {alta ? <View style={styles.cartao}>
                    <Text style={styles.titulo}>Alta registrada</Text>
                    <Text style={styles.corpo}>{alta.texto_relatorio}</Text>
                    <Text style={styles.ajuda}>O relatório também está disponível no aplicativo do paciente.</Text>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => navigation.navigate('EditarPlanoPaciente', { patient: paciente })}
                        style={styles.botao}
                    >
                        <Text style={styles.textoBotao}>
                            {estadoPlano === 'manutencao' ? 'Editar plano de manutenção' : 'Criar plano de manutenção'}
                        </Text>
                    </Pressable>
                </View> : <View style={styles.cartao}>
                    <Text style={styles.ajuda}>Após resolver as consultas futuras, escreva a conclusão clínica e as orientações para o paciente. Os totais registrados serão incluídos automaticamente.</Text>
                    <Text style={styles.rotulo}>Resumo clínico</Text>
                    <TextInput multiline maxLength={3000} accessibilityLabel="Resumo clínico da alta"
                        value={resumo} onChangeText={setResumo} style={[styles.entrada, styles.textoLongo]} />
                    <Text style={styles.rotulo}>Orientações após a alta</Text>
                    <TextInput multiline maxLength={3000} accessibilityLabel="Orientações após a alta"
                        value={orientacoes} onChangeText={setOrientacoes} style={[styles.entrada, styles.textoLongo]} />
                    <Pressable disabled={salvando} onPress={confirmarAlta} style={styles.botao}>
                        <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Registrar alta e gerar relatório'}</Text>
                    </Pressable>
                </View>}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 42 },
    secao: { fontSize: 19, fontWeight: '700', color: '#10264A', marginTop: 20, marginBottom: 10 },
    cartao: { backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#DFE7F1', padding: 16, marginBottom: 10 },
    titulo: { fontSize: 16, fontWeight: '700', color: '#10264A', marginBottom: 10 },
    corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    rotulo: { color: '#52637C', fontWeight: '700', marginBottom: 6 },
    meta: { color: '#52637C', fontSize: 13, marginBottom: 6 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 12 },
    erro: { color: '#B42318', marginBottom: 12 },
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginBottom: 10 },
    textoLongo: { minHeight: 95, textAlignVertical: 'top' },
    botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 4 },
    textoBotao: { color: '#FFF', fontWeight: '700' },
});
