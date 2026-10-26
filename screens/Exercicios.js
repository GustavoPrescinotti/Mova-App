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
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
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
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa os módulos ou valores indicados: import { enviarVideoAvaliacao, finalizarAvaliacao, iniciarAvaliacao, meuHistoricoPlano, meuPlano, me
import { enviarVideoAvaliacao, finalizarAvaliacao, iniciarAvaliacao, meuHistoricoPlano, meuPlano, meusExercicios } from '../services/sprintMobile';
// Importa os módulos ou valores indicados: import { deleteRecording } from '../modules/mova-pose-camera';
import { deleteRecording } from '../modules/mova-pose-camera';
// Importa os módulos ou valores indicados: import { validarConfiguracaoVisao } from '../services/vision';
import { validarConfiguracaoVisao } from '../services/vision';
import { mostrarAvisoLocal } from '../services/localNotifications';
// Importa os módulos ou valores indicados: import VideoTutorial from '../components/VideoTutorial/VideoTutorial';
import VideoTutorial from '../components/VideoTutorial/VideoTutorial';

// Declara ou atualiza os dados usados por este trecho: const CAMPOS = [
const CAMPOS = [
    // Abre ou continua uma estrutura de dados ou chamada: ['dor', 'Dor'],
    ['dor', 'Dor'],
    // Abre ou continua uma estrutura de dados ou chamada: ['desconforto', 'Desconforto'],
    ['desconforto', 'Desconforto'],
    // Abre ou continua uma estrutura de dados ou chamada: ['dificuldade', 'Dificuldade'],
    ['dificuldade', 'Dificuldade'],
    // Fecha a estrutura aberta nas linhas anteriores.
];

// Define uma função para agrupar este comportamento: function Notas({ titulo, notas, mudar }) {
function Notas({ titulo, notas, mudar }) {
    // Devolve o resultado desta função: return (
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
        // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function ComparacaoNotas({ antes, depois }) {
function ComparacaoNotas({ antes, depois }) {
    // Declara ou atualiza os dados usados por este trecho: const comparacoes = CAMPOS.map(([campo, rotulo]) => {
    const comparacoes = CAMPOS.map(([campo, rotulo]) => {
        // Controla este caminho condicional: if (!/^\d{1,2}$/.test(depois[campo]) || Number(depois[campo]) > 10) return null;
        if (!/^\d{1,2}$/.test(depois[campo]) || Number(depois[campo]) > 10) return null;

        // Declara ou atualiza os dados usados por este trecho: const diferenca = Number(antes[campo]) - Number(depois[campo]);
        const diferenca = Number(antes[campo]) - Number(depois[campo]);
        // Declara ou atualiza os dados usados por este trecho: const situacao = diferenca > 0
        const situacao = diferenca > 0
            // Continua a instrução iniciada nas linhas anteriores: ? `melhorou ${diferenca} ponto${diferenca === 1 ? '' : 's'}`
            ? `melhorou ${diferenca} ponto${diferenca === 1 ? '' : 's'}`
            // Continua a instrução iniciada nas linhas anteriores: : diferenca < 0
            : diferenca < 0
                // Continua a instrução iniciada nas linhas anteriores: ? `aumentou ${Math.abs(diferenca)} ponto${diferenca === -1 ? '' : 's'}`
                ? `aumentou ${Math.abs(diferenca)} ponto${diferenca === -1 ? '' : 's'}`
                // Continua a instrução iniciada nas linhas anteriores: : 'permaneceu igual';
                : 'permaneceu igual';

        // Devolve o resultado desta função: return { campo, rotulo, situacao, melhorou: diferenca > 0, piorou: diferenca < 0 };
        return { campo, rotulo, situacao, melhorou: diferenca > 0, piorou: diferenca < 0 };
        // Continua a instrução iniciada nas linhas anteriores: }).filter(Boolean);
    }).filter(Boolean);

    // Controla este caminho condicional: if (!comparacoes.length) return null;
    if (!comparacoes.length) return null;

    // Devolve o resultado desta função: return (
    return (
        <View style={styles.comparisonCard}>
            <Text style={styles.comparisonTitle}>Comparação com antes do exercício</Text>
            {comparacoes.map((item) => (
                // Insere este elemento na interface: <Text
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
        // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function notasValidas(notas) {
function notasValidas(notas) {
    // Devolve o resultado desta função: return CAMPOS.every(([campo]) => {
    return CAMPOS.every(([campo]) => {
        // Declara ou atualiza os dados usados por este trecho: const texto = notas[campo];
        const texto = notas[campo];
        // Devolve o resultado desta função: return /^\d{1,2}$/.test(texto) && Number(texto) <= 10;
        return /^\d{1,2}$/.test(texto) && Number(texto) <= 10;
        // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Exercicios({ navigation, route }) {
export default function Exercicios({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const [exercicios, setExercicios] = useState([]);
    const [exercicios, setExercicios] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [ocupado, setOcupado] = useState(false);
    const [ocupado, setOcupado] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [erro, setErro] = useState('');
    const [erro, setErro] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [selecionado, setSelecionado] = useState(null);
    const [selecionado, setSelecionado] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [idAvaliacao, setIdAvaliacao] = useState(null);
    const [idAvaliacao, setIdAvaliacao] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [antes, setAntes] = useState({ dor: '', desconforto: '', dificuldade: '' });
    const [antes, setAntes] = useState({ dor: '', desconforto: '', dificuldade: '' });
    // Declara ou atualiza os dados usados por este trecho: const [depois, setDepois] = useState({ dor: '', desconforto: '', dificuldade: '' });
    const [depois, setDepois] = useState({ dor: '', desconforto: '', dificuldade: '' });
    // Declara ou atualiza os dados usados por este trecho: const [resultado, setResultado] = useState({ corretas: '', incorretas: '', erros: '' });
    const [resultado, setResultado] = useState({ corretas: '', incorretas: '', erros: '' });
    // Declara ou atualiza os dados usados por este trecho: const [resultadoDaCamera, setResultadoDaCamera] = useState(false);
    const [resultadoDaCamera, setResultadoDaCamera] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [metricasVisao, setMetricasVisao] = useState(null);
    const [metricasVisao, setMetricasVisao] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [videoUri, setVideoUri] = useState(null);
    const [videoUri, setVideoUri] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [historico, setHistorico] = useState([]);
    const [historico, setHistorico] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [estadoPlano, setEstadoPlano] = useState('ativo');
    const [estadoPlano, setEstadoPlano] = useState('ativo');

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Declara ou atualiza os dados usados por este trecho: const retorno = route.params?.resultadoVisao || route.params?.resultadoGuiado;
        const retorno = route.params?.resultadoVisao || route.params?.resultadoGuiado;
        // Controla este caminho condicional: if (!retorno) return;
        if (!retorno) return;

        // Continua a instrução iniciada nas linhas anteriores: setSelecionado(retorno.exercicio);
        setSelecionado(retorno.exercicio);
        // Continua a instrução iniciada nas linhas anteriores: setIdAvaliacao(retorno.idAvaliacao);
        setIdAvaliacao(retorno.idAvaliacao);
        // Continua a instrução iniciada nas linhas anteriores: setDepois({ dor: '', desconforto: '', dificuldade: '' });
        setDepois({ dor: '', desconforto: '', dificuldade: '' });
        // Continua a instrução iniciada nas linhas anteriores: setResultado({
        setResultado({
            // Continua a instrução iniciada nas linhas anteriores: corretas: retorno.corretas == null ? '' : String(retorno.corretas),
            corretas: retorno.corretas == null ? '' : String(retorno.corretas),
            // Continua a instrução iniciada nas linhas anteriores: incorretas: retorno.incorretas == null ? '' : String(retorno.incorretas),
            incorretas: retorno.incorretas == null ? '' : String(retorno.incorretas),
            // Continua a instrução iniciada nas linhas anteriores: erros: retorno.erros || '',
            erros: retorno.erros || '',
            // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Continua a instrução iniciada nas linhas anteriores: setResultadoDaCamera(Boolean(route.params?.resultadoVisao));
        setResultadoDaCamera(Boolean(route.params?.resultadoVisao));
        // Continua a instrução iniciada nas linhas anteriores: setMetricasVisao(retorno.metricasVisao || null);
        setMetricasVisao(retorno.metricasVisao || null);
        // Continua a instrução iniciada nas linhas anteriores: setVideoUri(retorno.videoUri || null);
        setVideoUri(retorno.videoUri || null);
        // Continua a instrução iniciada nas linhas anteriores: navigation.setParams({ resultadoGuiado: undefined, resultadoVisao: undefined });
        navigation.setParams({ resultadoGuiado: undefined, resultadoVisao: undefined });
        // Continua a instrução iniciada nas linhas anteriores: }, [navigation, route.params?.resultadoGuiado, route.params?.resultadoVisao]));
    }, [navigation, route.params?.resultadoGuiado, route.params?.resultadoVisao]));

    // Declara ou atualiza os dados usados por este trecho: const carregar = useCallback(async () => {
    const carregar = useCallback(async () => {
        // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
        setCarregando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [resposta, plano, registros] = await Promise.all([meusExercicios(), meuPlano(), meuHistoricoPlano()
            const [resposta, plano, registros] = await Promise.all([meusExercicios(), meuPlano(), meuHistoricoPlano()]);
            // Continua a instrução iniciada nas linhas anteriores: setExercicios(resposta.exercicios || []);
            setExercicios(resposta.exercicios || []);
            // Continua a instrução iniciada nas linhas anteriores: setEstadoPlano(plano.estado || 'ativo');
            setEstadoPlano(plano.estado || 'ativo');
            // Continua a instrução iniciada nas linhas anteriores: setHistorico((registros.historico || []).slice(0, 5));
            setHistorico((registros.historico || []).slice(0, 5));
            // Continua a instrução iniciada nas linhas anteriores: setErro('');
            setErro('');
            // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: setErro(falha.message);
            setErro(falha.message);
            // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => { carregar(); }, [carregar]));
    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    // Define uma função para agrupar este comportamento: async function registrarAntes() {
    async function registrarAntes() {
        // Controla este caminho condicional: if (!notasValidas(antes)) {
        if (!notasValidas(antes)) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Confira as notas', 'Preencha dor, desconforto e dificuldade com números de 0 a 10.');
            Alert.alert('Confira as notas', 'Preencha dor, desconforto e dificuldade com números de 0 a 10.');
            // Devolve o resultado desta função: return;
            return;
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: setOcupado(true);
        setOcupado(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const resposta = await iniciarAvaliacao(selecionado.id_paciente_exercicio, antes);
            const resposta = await iniciarAvaliacao(selecionado.id_paciente_exercicio, antes);
            // Continua a instrução iniciada nas linhas anteriores: setIdAvaliacao(resposta.id_avaliacao);
            setIdAvaliacao(resposta.id_avaliacao);
            // Declara ou atualiza os dados usados por este trecho: const visao = validarConfiguracaoVisao(selecionado);
            const visao = validarConfiguracaoVisao(selecionado);
            // Controla este caminho condicional: if (Platform.OS === 'android' && visao.disponivel) {
            if (Platform.OS === 'android' && visao.disponivel) {
                // Continua a instrução iniciada nas linhas anteriores: navigation.navigate('ExecutarExercicio', {
                navigation.navigate('ExecutarExercicio', {
                    // Continua a instrução iniciada nas linhas anteriores: exercicio: selecionado,
                    exercicio: selecionado,
                    // Continua a instrução iniciada nas linhas anteriores: idAvaliacao: resposta.id_avaliacao,
                    idAvaliacao: resposta.id_avaliacao,
                    // Fecha a estrutura aberta nas linhas anteriores.
                });
                // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Continua a instrução iniciada nas linhas anteriores: navigation.navigate('ExecutarExercicioManual', {
                navigation.navigate('ExecutarExercicioManual', {
                    // Continua a instrução iniciada nas linhas anteriores: exercicio: selecionado,
                    exercicio: selecionado,
                    // Continua a instrução iniciada nas linhas anteriores: idAvaliacao: resposta.id_avaliacao,
                    idAvaliacao: resposta.id_avaliacao,
                    // Fecha a estrutura aberta nas linhas anteriores.
                });
                // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível iniciar', falha.message);
            Alert.alert('Não foi possível iniciar', falha.message);
            // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setOcupado(false);
            setOcupado(false);
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function registrarDepois() {
    async function registrarDepois() {
        // Controla este caminho condicional: if (!notasValidas(depois)) {
        if (!notasValidas(depois)) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Confira as notas', 'Preencha dor, desconforto e dificuldade com números de 0 a 10.');
            Alert.alert('Confira as notas', 'Preencha dor, desconforto e dificuldade com números de 0 a 10.');
            // Devolve o resultado desta função: return;
            return;
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (!/^\d+$/.test(resultado.corretas) || !/^\d+$/.test(resultado.incorretas)) {
        if (!/^\d+$/.test(resultado.corretas) || !/^\d+$/.test(resultado.incorretas)) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Confira as repetições', 'Informe quantas repetições foram corretas e incorretas. Use zero se não
            Alert.alert('Confira as repetições', 'Informe quantas repetições foram corretas e incorretas. Use zero se não houver.');
            // Devolve o resultado desta função: return;
            return;
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: setOcupado(true);
        setOcupado(true);
        // Mantém a etapa atual para que a mensagem de falha indique se o
        // problema ocorreu no upload do vídeo ou na gravação do resultado.
        let etapa = 'salvar o resultado';
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const avaliacaoConcluida = {
            const avaliacaoConcluida = {
                // Continua a instrução iniciada nas linhas anteriores: exercicio: selecionado,
                exercicio: selecionado,
                // Continua a instrução iniciada nas linhas anteriores: antes: { ...antes },
                antes: { ...antes },
                // Continua a instrução iniciada nas linhas anteriores: depois: { ...depois },
                depois: { ...depois },
                // Continua a instrução iniciada nas linhas anteriores: resultado: { ...resultado },
                resultado: { ...resultado },
                // Continua a instrução iniciada nas linhas anteriores: medidoPelaCamera: resultadoDaCamera,
                medidoPelaCamera: resultadoDaCamera,
                // Continua a instrução iniciada nas linhas anteriores: metricasVisao,
                metricasVisao,
                // Fecha a estrutura aberta nas linhas anteriores.
            };
            // Controla este caminho condicional: if (resultadoDaCamera) {
            if (resultadoDaCamera) {
                // Controla este caminho condicional: if (!videoUri) throw new Error('O vídeo do exercício não foi finalizado. Refaça a execução pela câmera.')
                if (!videoUri) throw new Error('O vídeo do exercício não foi finalizado. Refaça a execução pela câmera.');
                // Aguarda a conclusão da operação assíncrona: await enviarVideoAvaliacao(idAvaliacao, videoUri);
                etapa = 'enviar o vídeo da execução';
                await enviarVideoAvaliacao(idAvaliacao, videoUri);
                // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Aguarda a conclusão da operação assíncrona: await finalizarAvaliacao(idAvaliacao, {
            etapa = 'salvar o resultado';
            await finalizarAvaliacao(idAvaliacao, {
                // Continua a instrução iniciada nas linhas anteriores: ...depois,
                ...depois,
                // Continua a instrução iniciada nas linhas anteriores: repeticoes_corretas: Number(resultado.corretas),
                repeticoes_corretas: Number(resultado.corretas),
                // Continua a instrução iniciada nas linhas anteriores: repeticoes_incorretas: Number(resultado.incorretas),
                repeticoes_incorretas: Number(resultado.incorretas),
                // Continua a instrução iniciada nas linhas anteriores: erros: resultado.erros.trim(),
                erros: resultado.erros.trim(),
                // Continua a instrução iniciada nas linhas anteriores: ...(resultadoDaCamera && metricasVisao ? { metricas_visao: metricasVisao } : {}),
                ...(resultadoDaCamera && metricasVisao ? { metricas_visao: metricasVisao } : {}),
                // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Continua a instrução iniciada nas linhas anteriores: setSelecionado(null);
            setSelecionado(null);
            // Continua a instrução iniciada nas linhas anteriores: setIdAvaliacao(null);
            setIdAvaliacao(null);
            // Continua a instrução iniciada nas linhas anteriores: setAntes({ dor: '', desconforto: '', dificuldade: '' });
            setAntes({ dor: '', desconforto: '', dificuldade: '' });
            // Continua a instrução iniciada nas linhas anteriores: setDepois({ dor: '', desconforto: '', dificuldade: '' });
            setDepois({ dor: '', desconforto: '', dificuldade: '' });
            // Continua a instrução iniciada nas linhas anteriores: setResultado({ corretas: '', incorretas: '', erros: '' });
            setResultado({ corretas: '', incorretas: '', erros: '' });
            // Continua a instrução iniciada nas linhas anteriores: setResultadoDaCamera(false);
            setResultadoDaCamera(false);
            // Continua a instrução iniciada nas linhas anteriores: setMetricasVisao(null);
            setMetricasVisao(null);
            // Controla este caminho condicional: if (videoUri) deleteRecording(videoUri).catch(() => {});
            if (videoUri) deleteRecording(videoUri).catch(() => { });
            // Continua a instrução iniciada nas linhas anteriores: setVideoUri(null);
            setVideoUri(null);
            // Continua a instrução iniciada nas linhas anteriores: carregar().catch(() => {});
            carregar().catch(() => { });
            // A confirmação só é exibida após a API persistir a avaliação.
            // A falha de uma notificação local não deve impedir a tela de resultado.
            mostrarAvisoLocal('avaliacao').catch(() => { });
            // Continua a instrução iniciada nas linhas anteriores: navigation.navigate('ResultadoExercicio', avaliacaoConcluida);
            navigation.navigate('ResultadoExercicio', avaliacaoConcluida);
            // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(`Não foi possível ${etapa}`, falha.message || 'Tente novamente.');
            Alert.alert(`Não foi possível ${etapa}`, falha.message || 'Tente novamente.');
            // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setOcupado(false);
            setOcupado(false);
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function escolherExercicio(exercicio) {
    function escolherExercicio(exercicio) {
        // Declara ou atualiza os dados usados por este trecho: const selecionar = () => {
        const selecionar = () => {
            // Controla este caminho condicional: if (videoUri) deleteRecording(videoUri).catch(() => {});
            if (videoUri) deleteRecording(videoUri).catch(() => { });
            // Continua a instrução iniciada nas linhas anteriores: setSelecionado(exercicio);
            setSelecionado(exercicio);
            // Continua a instrução iniciada nas linhas anteriores: setIdAvaliacao(null);
            setIdAvaliacao(null);
            // Continua a instrução iniciada nas linhas anteriores: setAntes({ dor: '', desconforto: '', dificuldade: '' });
            setAntes({ dor: '', desconforto: '', dificuldade: '' });
            // Continua a instrução iniciada nas linhas anteriores: setDepois({ dor: '', desconforto: '', dificuldade: '' });
            setDepois({ dor: '', desconforto: '', dificuldade: '' });
            // Continua a instrução iniciada nas linhas anteriores: setResultado({ corretas: '', incorretas: '', erros: '' });
            setResultado({ corretas: '', incorretas: '', erros: '' });
            // Continua a instrução iniciada nas linhas anteriores: setResultadoDaCamera(false);
            setResultadoDaCamera(false);
            // Continua a instrução iniciada nas linhas anteriores: setMetricasVisao(null);
            setMetricasVisao(null);
            // Continua a instrução iniciada nas linhas anteriores: setVideoUri(null);
            setVideoUri(null);
            // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Controla este caminho condicional: if (videoUri) {
        if (videoUri) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'Descartar vídeo não enviado?',
                'Descartar vídeo não enviado?',
                // Continua a instrução iniciada nas linhas anteriores: 'A gravação atual ainda não foi salva no histórico. Ao mudar de exercício, ela será descartada.',
                'A gravação atual ainda não foi salva no histórico. Ao mudar de exercício, ela será descartada.',
                // Abre ou continua uma estrutura de dados ou chamada: [
                [
                    // Abre ou continua uma estrutura de dados ou chamada: { text: 'Continuar avaliação', style: 'cancel' },
                    { text: 'Continuar avaliação', style: 'cancel' },
                    // Abre ou continua uma estrutura de dados ou chamada: { text: 'Descartar e mudar', style: 'destructive', onPress: selecionar },
                    { text: 'Descartar e mudar', style: 'destructive', onPress: selecionar },
                    // Fecha a estrutura aberta nas linhas anteriores.
                ],
                // Fecha a estrutura aberta nas linhas anteriores.
            );
            // Continua a instrução iniciada nas linhas anteriores: } else {
        } else {
            // Continua a instrução iniciada nas linhas anteriores: selecionar();
            selecionar();
            // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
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
                                    // Continua a instrução iniciada nas linhas anteriores: ) : (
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
                                            // Continua a instrução iniciada nas linhas anteriores: ? 'Salvar e ver resultado'
                                            ? 'Salvar e ver resultado'
                                            // Continua a instrução iniciada nas linhas anteriores: : validarConfiguracaoVisao(exercicio).disponivel && Platform.OS === 'android'
                                            : validarConfiguracaoVisao(exercicio).disponivel && Platform.OS === 'android'
                                                // Continua a instrução iniciada nas linhas anteriores: ? 'Registrar antes e abrir câmera'
                                                ? 'Registrar antes e abrir câmera'
                                                : 'Registrar antes e abrir guia'}
                                    </Text>
                                </Pressable>
                            </>
                            // Continua a instrução iniciada nas linhas anteriores: ) : (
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
    // Continua a instrução iniciada nas linhas anteriores: cartao: { backgroundColor: '#FFF', borderRadius: 14, padding: 17, marginBottom: 12, borderColor: '#DFE7F1', bo
    cartao: { backgroundColor: '#FFF', borderRadius: 14, padding: 17, marginBottom: 12, borderColor: '#DFE7F1', borderWidth: 1 },
    // Continua a instrução iniciada nas linhas anteriores: titulo: { fontSize: 17, fontWeight: '700', color: '#10264A' },
    titulo: { fontSize: 17, fontWeight: '700', color: '#10264A' },
    // Continua a instrução iniciada nas linhas anteriores: visionBadge: { alignSelf: 'flex-start', backgroundColor: '#E5F8F0', borderRadius: 20, marginTop: 8, paddingHor
    visionBadge: { alignSelf: 'flex-start', backgroundColor: '#E5F8F0', borderRadius: 20, marginTop: 8, paddingHorizontal: 10, paddingVertical: 5 },
    // Continua a instrução iniciada nas linhas anteriores: visionBadgeText: { color: '#087A50', fontSize: 12, fontWeight: '700' },
    visionBadgeText: { color: '#087A50', fontSize: 12, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: detalhe: { color: '#52637C', marginTop: 7, lineHeight: 21 },
    detalhe: { color: '#52637C', marginTop: 7, lineHeight: 21 },
    // Continua a instrução iniciada nas linhas anteriores: notas: { marginTop: 18 },
    notas: { marginTop: 18 },
    // Continua a instrução iniciada nas linhas anteriores: subtitulo: { fontWeight: '700', color: '#10264A', marginBottom: 8 },
    subtitulo: { fontWeight: '700', color: '#10264A', marginBottom: 8 },
    // Continua a instrução iniciada nas linhas anteriores: linha: { flexDirection: 'row', alignItems: 'center', marginVertical: 5, gap: 10 },
    linha: { flexDirection: 'row', alignItems: 'center', marginVertical: 5, gap: 10 },
    // Continua a instrução iniciada nas linhas anteriores: rotulo: { color: '#344054', flex: 1, flexShrink: 1 },
    rotulo: { color: '#344054', flex: 1, flexShrink: 1 },
    // Continua a instrução iniciada nas linhas anteriores: entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, minWidth: 72, textAlign: 'center', padding
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, minWidth: 72, textAlign: 'center', padding: 8, color: '#10264A' },
    // Continua a instrução iniciada nas linhas anteriores: resultadoEntrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', ma
    resultadoEntrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginTop: 8 },
    // Continua a instrução iniciada nas linhas anteriores: resultadoMedido: { backgroundColor: '#EEF6FF', color: '#146BE8', fontWeight: '700' },
    resultadoMedido: { backgroundColor: '#EEF6FF', color: '#146BE8', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: comparisonCard: { backgroundColor: '#F2F7FF', borderColor: '#C9DCF8', borderRadius: 10, borderWidth: 1, margin
    comparisonCard: { backgroundColor: '#F2F7FF', borderColor: '#C9DCF8', borderRadius: 10, borderWidth: 1, marginBottom: 14, marginTop: 8, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: comparisonTitle: { color: '#10264A', fontWeight: '700', marginBottom: 5 },
    comparisonTitle: { color: '#10264A', fontWeight: '700', marginBottom: 5 },
    // Continua a instrução iniciada nas linhas anteriores: comparisonText: { color: '#52637C', marginTop: 3 },
    comparisonText: { color: '#52637C', marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: comparisonBetter: { color: '#087A50', fontWeight: '700' },
    comparisonBetter: { color: '#087A50', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: comparisonWorse: { color: '#B42318', fontWeight: '700' },
    comparisonWorse: { color: '#B42318', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: tutorialCard: { backgroundColor: '#F8FBFF', borderColor: '#C9DCF8', borderRadius: 12, borderWidth: 1, marginTo
    tutorialCard: { backgroundColor: '#F8FBFF', borderColor: '#C9DCF8', borderRadius: 12, borderWidth: 1, marginTop: 15, padding: 11 },
    // Continua a instrução iniciada nas linhas anteriores: guideSummary: { backgroundColor: '#EEF6FF', borderRadius: 10, marginTop: 12, padding: 12 },
    guideSummary: { backgroundColor: '#EEF6FF', borderRadius: 10, marginTop: 12, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: guideTitle: { color: '#10264A', fontWeight: '800' },
    guideTitle: { color: '#10264A', fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: guideText: { color: '#52637C', lineHeight: 19, marginTop: 4 },
    guideText: { color: '#52637C', lineHeight: 19, marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 14 },
    botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 14 },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFF', fontWeight: '700' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: erro: { color: '#B42318' },
    erro: { color: '#B42318' },
    // Continua a instrução iniciada nas linhas anteriores: vazio: { color: '#52637C', textAlign: 'center', marginTop: 60 },
    vazio: { color: '#52637C', textAlign: 'center', marginTop: 60 },
    // Fecha a estrutura aberta nas linhas anteriores.
});
