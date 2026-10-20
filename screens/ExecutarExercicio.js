import { Feather } from '@expo/vector-icons';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    PermissionsAndroid,
    Platform,
    Pressable,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/AccessibleText';
import MovaPoseCamera from '../modules/mova-pose-camera';
import { getSession } from '../services/usuario/usuarioStorage';
import {
    criarSessaoExercicio,
    ESTADOS,
    NOMES_ARTICULACOES,
    prepararConfiguracao,
    processarQuadro,
    resetarMovimento,
} from '../services/vision';

const ETAPAS = {
    [ESTADOS.AGUARDANDO]: 'Assuma a posição inicial',
    [ESTADOS.INICIO]: 'Vá até a posição final',
    [ESTADOS.FINAL]: 'Volte à posição inicial',
    [ESTADOS.CONCLUIDO]: 'Exercício concluído',
};

export default function ExecutarExercicio({ navigation, route }) {
    const { exercicio, idAvaliacao } = route.params || {};
    const [acessoPaciente, setAcessoPaciente] = useState(null);
    const configuracao = useMemo(() => {
        try {
            return { valor: prepararConfiguracao(exercicio), erro: '' };
        } catch (erro) {
            return { valor: null, erro: erro.message };
        }
    }, [exercicio]);

    const [permissao, setPermissao] = useState(
        Platform.OS === 'android' ? 'verificando' : 'indisponivel',
    );
    const [cameraPosition, setCameraPosition] = useState('front');
    const [cameraStatus, setCameraStatus] = useState({ state: 'starting', pointCount: 0 });
    const [sessao, setSessao] = useState(() => criarSessaoExercicio());
    const sessaoRef = useRef(sessao);
    const corretasRef = useRef(0);
    const incorretasRef = useRef(0);
    const [descansoRestante, setDescansoRestante] = useState(0);
    const descansoAteRef = useRef(0);
    const finalizadoRef = useRef(false);
    const emDescanso = descansoRestante > 0;

    useEffect(() => {
        let ativo = true;
        getSession()
            .then((sessao) => {
                if (ativo) setAcessoPaciente(Number(sessao?.user?.profileType) === 0);
            })
            .catch(() => {
                if (ativo) setAcessoPaciente(false);
            });
        return () => { ativo = false; };
    }, []);

    const solicitarCamera = useCallback(async () => {
        if (Platform.OS !== 'android') return;
        const jaPermitida = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
        if (jaPermitida) {
            setPermissao('permitida');
            return;
        }

        const resultado = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
                title: 'Câmera para acompanhar o exercício',
                message: 'O Mova usa a câmera durante o exercício para avaliar seus movimentos em tempo real.',
                buttonPositive: 'Permitir',
                buttonNegative: 'Agora não',
            },
        );
        setPermissao(
            resultado === PermissionsAndroid.RESULTS.GRANTED ? 'permitida' : 'negada',
        );
    }, []);

    useEffect(() => {
        if (acessoPaciente !== true) return undefined;
        const timer = setTimeout(() => {
            solicitarCamera().catch(() => setPermissao('negada'));
        }, 0);
        return () => clearTimeout(timer);
    }, [acessoPaciente, solicitarCamera]);

    useEffect(() => {
        if (!descansoAteRef.current) return undefined;
        const atualizar = () => {
            const restante = Math.max(0, Math.ceil((descansoAteRef.current - Date.now()) / 1000));
            setDescansoRestante(restante);
            if (!restante) descansoAteRef.current = 0;
        };
        atualizar();
        const timer = setInterval(atualizar, 250);
        return () => clearInterval(timer);
    }, [emDescanso]);

    useEffect(() => navigation.addListener('beforeRemove', (event) => {
        if (finalizadoRef.current || acessoPaciente !== true) return;
        event.preventDefault();
        Alert.alert(
            'Interromper exercício?',
            'A avaliação já foi iniciada. Se sair agora, você poderá informar o resultado manualmente.',
            [
                { text: 'Continuar exercício', style: 'cancel' },
                {
                    text: 'Sair',
                    style: 'destructive',
                    onPress: () => navigation.dispatch(event.data.action),
                },
            ],
        );
    }), [acessoPaciente, navigation]);

    const receberPose = useCallback((event) => {
        if (
            finalizadoRef.current
            || !configuracao.valor
            || descansoAteRef.current > Date.now()
        ) return;

        const proxima = processarQuadro(
            sessaoRef.current,
            event.nativeEvent.points,
            configuracao.valor,
        );
        sessaoRef.current = proxima;
        setSessao(proxima);

        if (proxima.repeticaoContada) {
            corretasRef.current += 1;
        }
        if (proxima.tentativaIncorreta) {
            incorretasRef.current += 1;
        }

        if (proxima.serieConcluida && !proxima.exercicioConcluido) {
            const intervalo = Math.max(0, Number(exercicio?.intervalo) || 0);
            if (intervalo > 0) {
                descansoAteRef.current = Date.now() + intervalo * 1000;
                setDescansoRestante(intervalo);
            }
        }

        if (proxima.exercicioConcluido) {
            finalizadoRef.current = true;
            navigation.popTo('Exercicios', {
                resultadoVisao: {
                    exercicio,
                    idAvaliacao,
                    corretas: corretasRef.current,
                    incorretas: incorretasRef.current,
                    erros: `Visão computacional: ${corretasRef.current} repetição(ões) válida(s) e ${incorretasRef.current} tentativa(s) rejeitada(s).`,
                },
            });
        }
    }, [configuracao.valor, exercicio, idAvaliacao, navigation]);

    const reiniciar = useCallback(() => {
        const novaSessao = criarSessaoExercicio();
        sessaoRef.current = novaSessao;
        descansoAteRef.current = 0;
        setDescansoRestante(0);
        corretasRef.current = 0;
        incorretasRef.current = 0;
        setSessao(novaSessao);
    }, []);

    const trocarCamera = useCallback(() => {
        const proxima = {
            ...resetarMovimento(sessaoRef.current),
            anguloAtual: null,
            historicoAngulos: [],
            ultimoQuadroValidoMs: null,
        };
        sessaoRef.current = proxima;
        setSessao(proxima);
        setCameraStatus({ state: 'starting', pointCount: 0 });
        setCameraPosition((atual) => (atual === 'front' ? 'back' : 'front'));
    }, []);

    if (acessoPaciente === null) {
        return (
            <SafeAreaView style={styles.fallback}>
                <ActivityIndicator color="#146BE8" size="large" />
                <Text style={styles.fallbackText}>Verificando o perfil do paciente...</Text>
            </SafeAreaView>
        );
    }

    if (!acessoPaciente) {
        return (
            <SafeAreaView style={styles.fallback}>
                <Feather name="lock" size={38} color="#B42318" />
                <Text style={styles.fallbackTitle}>Visão exclusiva do paciente</Text>
                <Text style={styles.fallbackText}>
                    A câmera para executar os exercícios só pode ser usada pelo perfil do paciente.
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Voltar</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    if (!exercicio || !idAvaliacao || configuracao.erro) {
        return (
            <SafeAreaView style={styles.fallback}>
                <Feather name="alert-circle" size={38} color="#B42318" />
                <Text style={styles.fallbackTitle}>Visão computacional indisponível</Text>
                <Text style={styles.fallbackText}>
                    {configuracao.erro || 'Os dados desta avaliação estão incompletos.'}
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Voltar ao exercício</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    if (Platform.OS !== 'android') {
        return (
            <SafeAreaView style={styles.fallback}>
                <Feather name="smartphone" size={38} color="#146BE8" />
                <Text style={styles.fallbackTitle}>Disponível no Android</Text>
                <Text style={styles.fallbackText}>
                    A detecção corporal deste projeto está disponível no aplicativo Android.
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Voltar e informar manualmente</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    if (permissao !== 'permitida') {
        return (
            <SafeAreaView style={styles.fallback}>
                {permissao === 'verificando' ? (
                    <ActivityIndicator color="#146BE8" size="large" />
                ) : (
                    <Feather name="camera-off" size={38} color="#B42318" />
                )}
                <Text style={styles.fallbackTitle}>
                    {permissao === 'verificando' ? 'Verificando a câmera' : 'Permita o uso da câmera'}
                </Text>
                <Text style={styles.fallbackText}>
                    A imagem é processada no aparelho para acompanhar o movimento do corpo.
                </Text>
                {permissao === 'negada' && (
                    <Pressable onPress={solicitarCamera} style={styles.primaryButton}>
                        <Text style={styles.primaryButtonText}>Tentar novamente</Text>
                    </Pressable>
                )}
                <Pressable onPress={() => navigation.goBack()} style={styles.secondaryButton}>
                    <Text style={styles.secondaryButtonText}>Informar resultado manualmente</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    const statusText = {
        starting: 'Iniciando câmera e detector...',
        searching: 'Afaste o celular e enquadre o corpo inteiro',
        pose: `Corpo detectado: ${cameraStatus.pointCount} pontos`,
        error: cameraStatus.message || 'Erro na câmera ou na detecção',
    }[cameraStatus.state] || 'Iniciando câmera...';
    const articulacao = NOMES_ARTICULACOES[configuracao.valor.numeroArticulacao];
    const alvo = sessao.estadoMovimento === ESTADOS.INICIO
        ? configuracao.valor.anguloFinal
        : configuracao.valor.anguloInicial;

    return (
        <View style={styles.cameraScreen}>
            <MovaPoseCamera
                cameraPosition={cameraPosition}
                onPose={receberPose}
                onStatus={(event) => setCameraStatus(event.nativeEvent)}
                selectedPoints={[
                    configuracao.valor.pontoA,
                    configuracao.valor.pontoB,
                    configuracao.valor.pontoC,
                ]}
                style={StyleSheet.absoluteFill}
            />

            <SafeAreaView pointerEvents="box-none" style={styles.overlay} edges={['top', 'bottom']}>
                <View style={styles.topCard}>
                    <View style={styles.titleRow}>
                        <View style={styles.titleBlock}>
                            <Text numberOfLines={1} style={styles.exerciseName}>
                                {configuracao.valor.nome}
                            </Text>
                            <Text style={styles.jointName}>{articulacao}</Text>
                        </View>
                        <Pressable accessibilityLabel="Sair" onPress={() => navigation.goBack()} style={styles.iconButton}>
                            <Feather name="x" size={22} color="#FFFFFF" />
                        </Pressable>
                    </View>

                    <View style={styles.measureRow}>
                        <Text accessibilityLiveRegion="polite" style={styles.angle}>
                            {sessao.anguloAtual === null ? '—' : `${Math.round(sessao.anguloAtual)}°`}
                        </Text>
                        <View style={styles.countBlock}>
                            <Text style={styles.countText}>
                                Série {Math.min(sessao.serieAtual, configuracao.valor.totalSeries)}/{configuracao.valor.totalSeries}
                            </Text>
                            <Text style={styles.countText}>
                                Repetições {sessao.repeticoesRealizadas}/{configuracao.valor.repeticoesPorSerie}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.stepText}>
                        {ETAPAS[sessao.estadoMovimento]} · alvo {Math.round(alvo)}° ± {Math.round(configuracao.valor.tolerancia)}°
                    </Text>
                    <Text
                        accessibilityLiveRegion="polite"
                        style={[
                            styles.feedbackText,
                            (sessao.tipoMensagem === 'aviso' || cameraStatus.state === 'error')
                                && styles.warningText,
                        ]}
                    >
                        {sessao.mensagemStatus || statusText}
                    </Text>
                </View>

                {!!descansoRestante && (
                    <View style={styles.restCard}>
                        <Text style={styles.restTitle}>Descanse antes da próxima série</Text>
                        <Text accessibilityLiveRegion="polite" style={styles.restTime}>
                            {descansoRestante}s
                        </Text>
                    </View>
                )}

                <View style={styles.bottomActions}>
                    <Pressable onPress={reiniciar} style={styles.cameraButton}>
                        <Feather name="refresh-cw" color="#FFFFFF" size={18} />
                        <Text style={styles.cameraButtonText}>Reiniciar</Text>
                    </Pressable>
                    <Pressable onPress={trocarCamera} style={styles.cameraButton}>
                        <Feather name="repeat" color="#FFFFFF" size={18} />
                        <Text style={styles.cameraButtonText}>Trocar câmera</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    cameraScreen: { backgroundColor: '#000000', flex: 1 },
    overlay: { flex: 1, justifyContent: 'space-between', padding: 16 },
    topCard: { backgroundColor: 'rgba(6, 18, 33, 0.88)', borderRadius: 16, padding: 15 },
    titleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    titleBlock: { flex: 1, paddingRight: 8 },
    exerciseName: { color: '#FFFFFF', fontSize: 19, fontWeight: '800' },
    jointName: { color: '#B8C7D9', fontSize: 13, marginTop: 3 },
    iconButton: { alignItems: 'center', height: 40, justifyContent: 'center', width: 40 },
    measureRow: { alignItems: 'center', flexDirection: 'row', marginTop: 10 },
    angle: { color: '#00E88F', fontSize: 38, fontWeight: '800', minWidth: 116 },
    countBlock: { flex: 1 },
    countText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginVertical: 2 },
    stepText: { color: '#FFFFFF', fontSize: 13, marginTop: 3 },
    feedbackText: { color: '#00E88F', fontSize: 13, marginTop: 6 },
    warningText: { color: '#FFD166' },
    restCard: { alignItems: 'center', alignSelf: 'center', backgroundColor: 'rgba(6, 18, 33, 0.94)', borderRadius: 18, paddingHorizontal: 28, paddingVertical: 20 },
    restTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    restTime: { color: '#00E88F', fontSize: 36, fontWeight: '800', marginTop: 5 },
    bottomActions: { flexDirection: 'row', gap: 10 },
    cameraButton: { alignItems: 'center', backgroundColor: 'rgba(6, 18, 33, 0.9)', borderColor: '#00E88F', borderRadius: 24, borderWidth: 1, flex: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', padding: 13 },
    cameraButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    fallback: { alignItems: 'center', backgroundColor: '#F6FAFD', flex: 1, justifyContent: 'center', padding: 28 },
    fallbackTitle: { color: '#10264A', fontSize: 21, fontWeight: '800', marginTop: 16, textAlign: 'center' },
    fallbackText: { color: '#52637C', fontSize: 15, lineHeight: 22, marginBottom: 10, marginTop: 8, textAlign: 'center' },
    primaryButton: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: '#146BE8', borderRadius: 10, justifyContent: 'center', marginTop: 18, minHeight: 50, paddingHorizontal: 16 },
    primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800', textAlign: 'center' },
    secondaryButton: { alignItems: 'center', marginTop: 10, padding: 12 },
    secondaryButtonText: { color: '#146BE8', fontSize: 14, fontWeight: '700', textAlign: 'center' },
});
