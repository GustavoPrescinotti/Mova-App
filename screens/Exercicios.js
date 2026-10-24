import { Text, TextInput } from '../components/AccessibleText';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import { enviarVideoAvaliacao, finalizarAvaliacao, iniciarAvaliacao, meuHistoricoPlano, meuPlano, meusExercicios } from '../services/sprintMobile';
import { deleteRecording } from '../modules/mova-pose-camera';
import { validarConfiguracaoVisao } from '../services/vision';
import VideoTutorial from '../components/VideoTutorial/VideoTutorial';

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

function ComparacaoNotas({ antes, depois }) {
    const comparacoes = CAMPOS.map(([campo, rotulo]) => {
        if (!/^\d{1,2}$/.test(depois[campo]) || Number(depois[campo]) > 10) return null;

        const diferenca = Number(antes[campo]) - Number(depois[campo]);
        const situacao = diferenca > 0
            ? `melhorou ${diferenca} ponto${diferenca === 1 ? '' : 's'}`
            : diferenca < 0
                ? `aumentou ${Math.abs(diferenca)} ponto${diferenca === -1 ? '' : 's'}`
                : 'permaneceu igual';

        return { campo, rotulo, situacao, melhorou: diferenca > 0, piorou: diferenca < 0 };
    }).filter(Boolean);

    if (!comparacoes.length) return null;

    return (
        <View style={styles.comparisonCard}>
            <Text style={styles.comparisonTitle}>Comparação com antes do exercício</Text>
            {comparacoes.map((item) => (
                <Text
                    key={item.campo}
                    style={[
                        styles.comparisonText,
                        item.melhorou && styles.comparisonBetter,
                        item.piorou && styles.comparisonWorse,
                    ]}
                >
                    {item.rotulo}: {item.situacao}
                </Text>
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

export default function Exercicios({ navigation, route }) {
    const [exercicios, setExercicios] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [ocupado, setOcupado] = useState(false);
    const [erro, setErro] = useState('');
    const [selecionado, setSelecionado] = useState(null);
    const [idAvaliacao, setIdAvaliacao] = useState(null);
    const [antes, setAntes] = useState({ dor: '', desconforto: '', dificuldade: '' });
    const [depois, setDepois] = useState({ dor: '', desconforto: '', dificuldade: '' });
    const [resultado, setResultado] = useState({ corretas: '', incorretas: '', erros: '' });
    const [resultadoDaCamera, setResultadoDaCamera] = useState(false);
    const [metricasVisao, setMetricasVisao] = useState(null);
    const [videoUri, setVideoUri] = useState(null);
    const [historico, setHistorico] = useState([]);
    const [estadoPlano, setEstadoPlano] = useState('ativo');

    useFocusEffect(useCallback(() => {
        const retorno = route.params?.resultadoVisao || route.params?.resultadoGuiado;
        if (!retorno) return;

        setSelecionado(retorno.exercicio);
        setIdAvaliacao(retorno.idAvaliacao);
        setDepois({ dor: '', desconforto: '', dificuldade: '' });
        setResultado({
            corretas: retorno.corretas == null ? '' : String(retorno.corretas),
            incorretas: retorno.incorretas == null ? '' : String(retorno.incorretas),
            erros: retorno.erros || '',
        });
        setResultadoDaCamera(Boolean(route.params?.resultadoVisao));
        setMetricasVisao(retorno.metricasVisao || null);
        setVideoUri(retorno.videoUri || null);
        navigation.setParams({ resultadoGuiado: undefined, resultadoVisao: undefined });
    }, [navigation, route.params?.resultadoGuiado, route.params?.resultadoVisao]));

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
            const visao = validarConfiguracaoVisao(selecionado);
            if (Platform.OS === 'android' && visao.disponivel) {
                navigation.navigate('ExecutarExercicio', {
                    exercicio: selecionado,
                    idAvaliacao: resposta.id_avaliacao,
                });
            } else {
                navigation.navigate('ExecutarExercicioManual', {
                    exercicio: selecionado,
                    idAvaliacao: resposta.id_avaliacao,
                });
            }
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
            const avaliacaoConcluida = {
                exercicio: selecionado,
                antes: { ...antes },
                depois: { ...depois },
                resultado: { ...resultado },
                medidoPelaCamera: resultadoDaCamera,
                metricasVisao,
            };
            if (resultadoDaCamera) {
                if (!videoUri) throw new Error('O vídeo do exercício não foi finalizado. Refaça a execução pela câmera.');
                await enviarVideoAvaliacao(idAvaliacao, videoUri);
            }
            await finalizarAvaliacao(idAvaliacao, {
                ...depois,
                repeticoes_corretas: Number(resultado.corretas),
                repeticoes_incorretas: Number(resultado.incorretas),
                erros: resultado.erros.trim(),
                ...(resultadoDaCamera && metricasVisao ? { metricas_visao: metricasVisao } : {}),
            });
            setSelecionado(null);
            setIdAvaliacao(null);
            setAntes({ dor: '', desconforto: '', dificuldade: '' });
            setDepois({ dor: '', desconforto: '', dificuldade: '' });
            setResultado({ corretas: '', incorretas: '', erros: '' });
            setResultadoDaCamera(false);
            setMetricasVisao(null);
            if (videoUri) deleteRecording(videoUri).catch(() => {});
            setVideoUri(null);
            carregar().catch(() => {});
            navigation.navigate('ResultadoExercicio', avaliacaoConcluida);
        } catch (falha) {
            Alert.alert('Não foi possível finalizar', falha.message);
        } finally {
            setOcupado(false);
        }
    }

    function escolherExercicio(exercicio) {
        const selecionar = () => {
            if (videoUri) deleteRecording(videoUri).catch(() => {});
            setSelecionado(exercicio);
            setIdAvaliacao(null);
            setAntes({ dor: '', desconforto: '', dificuldade: '' });
            setDepois({ dor: '', desconforto: '', dificuldade: '' });
            setResultado({ corretas: '', incorretas: '', erros: '' });
            setResultadoDaCamera(false);
            setMetricasVisao(null);
            setVideoUri(null);
        };
        if (videoUri) {
            Alert.alert(
                'Descartar vídeo não enviado?',
                'A gravação atual ainda não foi salva no histórico. Ao mudar de exercício, ela será descartada.',
                [
                    { text: 'Continuar avaliação', style: 'cancel' },
                    { text: 'Descartar e mudar', style: 'destructive', onPress: selecionar },
                ],
            );
        } else {
            selecionar();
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
                        {validarConfiguracaoVisao(exercicio).disponivel && Platform.OS === 'android' && (
                            <View style={styles.visionBadge}>
                                <Text style={styles.visionBadgeText}>Acompanhamento pela câmera</Text>
                            </View>
                        )}
                        <Text style={styles.detalhe}>
                            {exercicio.series} séries · {exercicio.repeticoes} repetições · {exercicio.tempo || 0}s · intervalo {exercicio.intervalo || 0}s · dificuldade {exercicio.dificuldade}/5
                        </Text>
                        {!!exercicio.orientacao && <Text style={styles.detalhe}>{exercicio.orientacao}</Text>}
                        {exercicio.angulo_minimo != null && <Text style={styles.detalhe}>Movimento: {exercicio.angulo_minimo}° a {exercicio.angulo_maximo}°</Text>}
                        {!!exercicio.criterios && <Text style={styles.detalhe}>Cuidados: {exercicio.criterios}</Text>}
                        {selecionado?.id_paciente_exercicio === exercicio.id_paciente_exercicio ? (
                            <>
                                {!idAvaliacao && exercicio.video_disponivel && (
                                    <View style={styles.tutorialCard}>
                                        <Text style={styles.subtitulo}>Assista antes de começar</Text>
                                        <VideoTutorial caminho={`/mobile/me/exercicios/${exercicio.id_paciente_exercicio}/video-tutorial`} />
                                    </View>
                                )}
                                {!idAvaliacao && (
                                    <View style={styles.guideSummary}>
                                        <Text style={styles.guideTitle}>Sua execução guiada</Text>
                                        <Text style={styles.guideText}>
                                            {exercicio.series} séries de {exercicio.repeticoes} repetições · {exercicio.intervalo || 0}s de intervalo · tempo estimado {exercicio.tempo || 0}s
                                        </Text>
                                    </View>
                                )}
                                {idAvaliacao ? (
                                    <>
                                        <Notas titulo="Depois do exercício" notas={depois} mudar={setDepois} />
                                        <ComparacaoNotas antes={antes} depois={depois} />
                                        <Text style={styles.subtitulo}>{resultadoDaCamera ? 'Resultado medido pela câmera' : 'Resultado informado por você'}</Text>
                                        {resultadoDaCamera && Number.isFinite(metricasVisao?.resumo?.notaMedia) && <View style={styles.guideSummary}>
                                            <Text style={styles.guideTitle}>Qualidade dos movimentos: {Math.round(metricasVisao.resumo.notaMedia)} / 100</Text>
                                            <Text style={styles.guideText}>Amplitude média {Math.round(metricasVisao.resumo.amplitudeMedia || 0)}°. {metricasVisao.resumo.mensagem || 'Confira o resultado com seu fisioterapeuta.'}</Text>
                                        </View>}
                                        {resultadoDaCamera && <Text style={styles.detalhe}>O vídeo será enviado com segurança ao salvar. Ficará disponível por 30 dias no histórico do fisioterapeuta.</Text>}
                                        <TextInput accessibilityLabel="Repetições corretas" editable={!resultadoDaCamera} keyboardType="number-pad" placeholder="Repetições corretas" value={resultado.corretas} onChangeText={(valor) => setResultado((atual) => ({ ...atual, corretas: valor }))} style={[styles.resultadoEntrada, resultadoDaCamera && styles.resultadoMedido]} />
                                        <TextInput accessibilityLabel="Repetições incorretas" editable={!resultadoDaCamera} keyboardType="number-pad" placeholder="Repetições incorretas" value={resultado.incorretas} onChangeText={(valor) => setResultado((atual) => ({ ...atual, incorretas: valor }))} style={[styles.resultadoEntrada, resultadoDaCamera && styles.resultadoMedido]} />
                                        <TextInput accessibilityLabel="Erros ou observações" placeholder="Erros ou observações (opcional)" value={resultado.erros} onChangeText={(valor) => setResultado((atual) => ({ ...atual, erros: valor }))} maxLength={500} multiline style={styles.resultadoEntrada} />
                                    </>
                                ) : (
                                    <>
                                        <Notas titulo="Antes do exercício" notas={antes} mudar={setAntes} />
                                        {validarConfiguracaoVisao(exercicio).disponivel && Platform.OS === 'android' && (
                                            <Text style={styles.detalhe}>
                                                A execução será gravada em vídeo, sem áudio, para análise do fisioterapeuta. O vídeo ficará disponível por 30 dias.
                                            </Text>
                                        )}
                                    </>
                                )}
                                <Pressable disabled={ocupado} onPress={idAvaliacao ? registrarDepois : registrarAntes} style={styles.botao}>
                                    <Text style={styles.textoBotao}>
                                        {idAvaliacao
                                            ? 'Salvar e ver resultado'
                                            : validarConfiguracaoVisao(exercicio).disponivel && Platform.OS === 'android'
                                                ? 'Registrar antes e abrir câmera'
                                                : 'Registrar antes e abrir guia'}
                                    </Text>
                                </Pressable>
                            </>
                        ) : (
                            <Pressable onPress={() => escolherExercicio(exercicio)} style={styles.botao}>
                                <Text style={styles.textoBotao}>Iniciar exercício</Text>
                            </Pressable>
                        )}
                    </View>
                ))}
                {!!historico.length && <View style={styles.cartao}>
                    <Text style={styles.titulo}>Últimas execuções</Text>
                    {historico.map((registro) => <Text key={registro.id_avaliacao} style={styles.detalhe}>
                        {registro.exercicio} · {new Date(registro.data).toLocaleDateString('pt-BR')}
                        {registro.percentual_acerto == null ? '' : ` · ${registro.percentual_acerto}% de acerto`}
                        {!registro.qualidade_execucao ? '' : ` · ${registro.qualidade_execucao}`}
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
    visionBadge: { alignSelf: 'flex-start', backgroundColor: '#E5F8F0', borderRadius: 20, marginTop: 8, paddingHorizontal: 10, paddingVertical: 5 },
    visionBadgeText: { color: '#087A50', fontSize: 12, fontWeight: '700' },
    detalhe: { color: '#52637C', marginTop: 7, lineHeight: 21 },
    notas: { marginTop: 18 },
    subtitulo: { fontWeight: '700', color: '#10264A', marginBottom: 8 },
    linha: { flexDirection: 'row', alignItems: 'center', marginVertical: 5, gap: 10 },
    rotulo: { color: '#344054', flex: 1, flexShrink: 1 },
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, minWidth: 72, textAlign: 'center', padding: 8, color: '#10264A' },
    resultadoEntrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginTop: 8 },
    resultadoMedido: { backgroundColor: '#EEF6FF', color: '#146BE8', fontWeight: '700' },
    comparisonCard: { backgroundColor: '#F2F7FF', borderColor: '#C9DCF8', borderRadius: 10, borderWidth: 1, marginBottom: 14, marginTop: 8, padding: 12 },
    comparisonTitle: { color: '#10264A', fontWeight: '700', marginBottom: 5 },
    comparisonText: { color: '#52637C', marginTop: 3 },
    comparisonBetter: { color: '#087A50', fontWeight: '700' },
    comparisonWorse: { color: '#B42318', fontWeight: '700' },
    tutorialCard: { backgroundColor: '#F8FBFF', borderColor: '#C9DCF8', borderRadius: 12, borderWidth: 1, marginTop: 15, padding: 11 },
    guideSummary: { backgroundColor: '#EEF6FF', borderRadius: 10, marginTop: 12, padding: 12 },
    guideTitle: { color: '#10264A', fontWeight: '800' },
    guideText: { color: '#52637C', lineHeight: 19, marginTop: 4 },
    botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 14 },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    erro: { color: '#B42318' },
    vazio: { color: '#52637C', textAlign: 'center', marginTop: 60 },
});
