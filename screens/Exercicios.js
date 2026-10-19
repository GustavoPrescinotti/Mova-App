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
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import { finalizarAvaliacao, iniciarAvaliacao, meuHistoricoPlano, meuPlano, meusExercicios } from '../services/sprintMobile';

const CAMPOS = [
    ['dor', 'Dor'],
    ['desconforto', 'Desconforto'],
    ['dificuldade', 'Dificuldade'],
];

function Notas({ titulo, notas, mudar }) {
    return (
        <View style={styles.notas}>
            <Text style={styles.subtitulo}>{titulo}</Text>
            {CAMPOS.map(([campo, rotulo]) => (
                <View key={campo} style={styles.linha}>
                    <Text style={styles.rotulo}>{rotulo} (0 a 10)</Text>
                    <TextInput
                        accessibilityLabel={`${rotulo} ${titulo}`}
                        keyboardType="number-pad"
                        maxLength={2}
                        onChangeText={(valor) => mudar({ ...notas, [campo]: valor })}
                        placeholder="0–10"
                        style={styles.entrada}
                        value={notas[campo]}
                    />
                </View>
            ))}
        </View>
    );
}

function notasValidas(notas) {
    return CAMPOS.every(([campo]) => {
        const texto = notas[campo];
        return /^\d{1,2}$/.test(texto) && Number(texto) <= 10;
    });
}

export default function Exercicios({ navigation }) {
    const [exercicios, setExercicios] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [ocupado, setOcupado] = useState(false);
    const [erro, setErro] = useState('');
    const [selecionado, setSelecionado] = useState(null);
    const [idAvaliacao, setIdAvaliacao] = useState(null);
    const [antes, setAntes] = useState({ dor: '', desconforto: '', dificuldade: '' });
    const [depois, setDepois] = useState({ dor: '', desconforto: '', dificuldade: '' });
    const [resultado, setResultado] = useState({ corretas: '', incorretas: '', erros: '' });
    const [historico, setHistorico] = useState([]);
    const [estadoPlano, setEstadoPlano] = useState('ativo');

    const carregar = useCallback(async () => {
        setCarregando(true);
        try {
            const [resposta, plano, registros] = await Promise.all([meusExercicios(), meuPlano(), meuHistoricoPlano()]);
            setExercicios(resposta.exercicios || []);
            setEstadoPlano(plano.estado || 'ativo');
            setHistorico((registros.historico || []).slice(0, 5));
            setErro('');
        } catch (falha) {
            setErro(falha.message);
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    async function registrarAntes() {
        if (!notasValidas(antes)) {
            Alert.alert('Confira as notas', 'Preencha dor, desconforto e dificuldade com números de 0 a 10.');
            return;
        }
        setOcupado(true);
        try {
            const resposta = await iniciarAvaliacao(selecionado.id_paciente_exercicio, antes);
            setIdAvaliacao(resposta.id_avaliacao);
        } catch (falha) {
            Alert.alert('Não foi possível iniciar', falha.message);
        } finally {
            setOcupado(false);
        }
    }

    async function registrarDepois() {
        if (!notasValidas(depois)) {
            Alert.alert('Confira as notas', 'Preencha dor, desconforto e dificuldade com números de 0 a 10.');
            return;
        }
        if (!/^\d+$/.test(resultado.corretas) || !/^\d+$/.test(resultado.incorretas)) {
            Alert.alert('Confira as repetições', 'Informe quantas repetições foram corretas e incorretas. Use zero se não houver.');
            return;
        }
        setOcupado(true);
        try {
            await finalizarAvaliacao(idAvaliacao, {
                ...depois,
                repeticoes_corretas: Number(resultado.corretas),
                repeticoes_incorretas: Number(resultado.incorretas),
                erros: resultado.erros.trim(),
            });
            Alert.alert('Concluído', 'Suas respostas antes e depois foram registradas.');
            setSelecionado(null);
            setIdAvaliacao(null);
            setAntes({ dor: '', desconforto: '', dificuldade: '' });
            setDepois({ dor: '', desconforto: '', dificuldade: '' });
            setResultado({ corretas: '', incorretas: '', erros: '' });
            carregar();
        } catch (falha) {
            Alert.alert('Não foi possível finalizar', falha.message);
        } finally {
            setOcupado(false);
        }
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title="Meus exercícios" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <Text style={styles.detalhe}>Plano: {estadoPlano === 'manutencao' ? 'manutenção' : estadoPlano === 'concluido' ? 'concluído' : 'tratamento'}</Text>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!!erro && <Text style={styles.erro}>{erro}</Text>}
                {!carregando && !erro && !exercicios.length && (
                    <Text style={styles.vazio}>Seu fisioterapeuta ainda não publicou exercícios.</Text>
                )}
                {exercicios.map((exercicio) => (
                    <View key={exercicio.id_paciente_exercicio} style={styles.cartao}>
                        <Text style={styles.titulo}>{exercicio.nome}</Text>
                        <Text style={styles.detalhe}>
                            {exercicio.series} séries · {exercicio.repeticoes} repetições · {exercicio.tempo || 0}s · intervalo {exercicio.intervalo || 0}s · dificuldade {exercicio.dificuldade}/5
                        </Text>
                        {!!exercicio.orientacao && <Text style={styles.detalhe}>{exercicio.orientacao}</Text>}
                        {exercicio.angulo_minimo != null && <Text style={styles.detalhe}>Movimento: {exercicio.angulo_minimo}° a {exercicio.angulo_maximo}°</Text>}
                        {!!exercicio.criterios && <Text style={styles.detalhe}>Cuidados: {exercicio.criterios}</Text>}
                        {selecionado?.id_paciente_exercicio === exercicio.id_paciente_exercicio ? (
                            <>
                                {idAvaliacao ? (
                                    <>
                                        <Notas titulo="Depois do exercício" notas={depois} mudar={setDepois} />
                                        <Text style={styles.subtitulo}>Resultado informado por você</Text>
                                        <TextInput accessibilityLabel="Repetições corretas" keyboardType="number-pad" placeholder="Repetições corretas" value={resultado.corretas} onChangeText={(valor) => setResultado((atual) => ({ ...atual, corretas: valor }))} style={styles.resultadoEntrada} />
                                        <TextInput accessibilityLabel="Repetições incorretas" keyboardType="number-pad" placeholder="Repetições incorretas" value={resultado.incorretas} onChangeText={(valor) => setResultado((atual) => ({ ...atual, incorretas: valor }))} style={styles.resultadoEntrada} />
                                        <TextInput accessibilityLabel="Erros ou observações" placeholder="Erros ou observações (opcional)" value={resultado.erros} onChangeText={(valor) => setResultado((atual) => ({ ...atual, erros: valor }))} maxLength={500} multiline style={styles.resultadoEntrada} />
                                    </>
                                ) : (
                                    <Notas titulo="Antes do exercício" notas={antes} mudar={setAntes} />
                                )}
                                <Pressable disabled={ocupado} onPress={idAvaliacao ? registrarDepois : registrarAntes} style={styles.botao}>
                                    <Text style={styles.textoBotao}>{idAvaliacao ? 'Concluir e salvar' : 'Registrar antes e começar'}</Text>
                                </Pressable>
                            </>
                        ) : (
                            <Pressable onPress={() => { setSelecionado(exercicio); setIdAvaliacao(null); }} style={styles.botao}>
                                <Text style={styles.textoBotao}>Iniciar exercício</Text>
                            </Pressable>
                        )}
                    </View>
                ))}
                {!!historico.length && <View style={styles.cartao}>
                    <Text style={styles.titulo}>Últimas execuções</Text>
                    {historico.map((registro) => <Text key={registro.id_avaliacao} style={styles.detalhe}>
                        {registro.exercicio} · {new Date(registro.data).toLocaleDateString('pt-BR')}
                        {registro.percentual_acerto == null ? '' : ` · ${registro.percentual_acerto}% de acerto informado`}
                    </Text>)}
                </View>}
            </ScrollView>
            <MenuUsuario activeTab="Exercises" navigation={navigation} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 40 },
    cartao: { backgroundColor: '#FFF', borderRadius: 14, padding: 17, marginBottom: 12, borderColor: '#DFE7F1', borderWidth: 1 },
    titulo: { fontSize: 17, fontWeight: '700', color: '#10264A' },
    detalhe: { color: '#52637C', marginTop: 7, lineHeight: 21 },
    notas: { marginTop: 18 },
    subtitulo: { fontWeight: '700', color: '#10264A', marginBottom: 8 },
    linha: { flexDirection: 'row', alignItems: 'center', marginVertical: 5, gap: 10 },
    rotulo: { color: '#344054', flex: 1, flexShrink: 1 },
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, minWidth: 72, textAlign: 'center', padding: 8, color: '#10264A' },
    resultadoEntrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginTop: 8 },
    botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 14 },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    erro: { color: '#B42318' },
    vazio: { color: '#52637C', textAlign: 'center', marginTop: 60 },
});
