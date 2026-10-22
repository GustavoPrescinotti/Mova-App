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
import MovaPoseCamera, { deleteRecording } from '../modules/mova-pose-camera';
import { getSession } from '../services/usuario/usuarioStorage';
import {
    criarSessaoExercicio,
    ESTADOS,
    NOMES_ARTICULACOES,
    prepararConfiguracao,
    NOMES_POSICOES,
    POSICOES,
    processarQuadro,
    resetarMovimento,
} from '../services/vision';

const ETAPAS = {
    [ESTADOS.AGUARDANDO]: 'Assuma a posição inicial',
    [ESTADOS.INICIO]: 'Vá até a posição final',
    [ESTADOS.FINAL]: 'Volte à posição inicial',
    [ESTADOS.CONCLUIDO]: 'Exercício concluído',
};

function formatarTempo(segundos) {
    const valor = Math.max(0, Math.floor(segundos || 0));
    return `${String(Math.floor(valor / 60)).padStart(2, '0')}:${String(valor % 60).padStart(2, '0')}`;
}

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
    const [cameraAttempt, setCameraAttempt] = useState(0);
    const [cameraStatus, setCameraStatus] = useState({ state: 'starting', pointCount: 0 });
    const [gravacaoAtiva, setGravacaoAtiva] = useState(true);
    const [gravacaoStatus, setGravacaoStatus] = useState('starting');
    const [gravacaoErro, setGravacaoErro] = useState('');
    const resultadoPendenteRef = useRef(null);
    const videoFinalizadoRef = useRef(false);
    const saidaConfirmadaRef = useRef(false);
    const [posicaoEscolhida, setPosicaoEscolhida] = useState(
        () => configuracao.valor?.posicaoEsperada ?? POSICOES.AUTO,
    );
    const configuracaoAtiva = useMemo(() => (
        configuracao.valor
            ? { ...configuracao.valor, posicaoEsperada: posicaoEscolhida }
            : null
    ), [configuracao.valor, posicaoEscolhida]);
    const [sessao, setSessao] = useState(() => criarSessaoExercicio());
    const sessaoRef = useRef(sessao);
    const motivosErroRef = useRef({});
    const [descansoRestante, setDescansoRestante] = useState(0);
    const descansoAteRef = useRef(0);
    const finalizadoRef = useRef(false);
    const emDescanso = descansoRestante > 0;
    const [tempoDecorrido, setTempoDecorrido] = useState(0);
    const inicioExecucaoRef = useRef(null);
    const [instrucoesAbertas, setInstrucoesAbertas] = useState(false);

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

    useEffect(() => {
        if (gravacaoStatus !== 'recording') return undefined;
        if (!inicioExecucaoRef.current) inicioExecucaoRef.current = Date.now();
        const atualizar = () => {
            setTempoDecorrido(Math.floor((Date.now() - inicioExecucaoRef.current) / 1000));
        };
        atualizar();
        const timer = setInterval(atualizar, 500);
        return () => clearInterval(timer);
    }, [gravacaoStatus]);

    useEffect(() => {
        if (permissao !== 'permitida' || !['starting', 'detecting'].includes(cameraStatus.state)) {
            return undefined;
        }
        const timer = setTimeout(() => {
            setCameraStatus({
                state: 'error',
                pointCount: 0,
                message: 'A câmera demorou para iniciar. Toque em Tentar novamente.',
            });
        }, 25000);
        return () => clearTimeout(timer);
    }, [cameraAttempt, cameraStatus.state, permissao]);

    useEffect(() => {
        if (gravacaoStatus !== 'finalizing') return undefined;
        const timer = setTimeout(() => {
            resultadoPendenteRef.current = null;
            finalizadoRef.current = false;
            setGravacaoStatus('error');
            setGravacaoErro('O vídeo demorou para finalizar. Reinicie o exercício.');
            setCameraStatus({ state: 'error', pointCount: 0, message: 'O vídeo demorou para finalizar. Reinicie o exercício.' });
        }, 20000);
        return () => clearTimeout(timer);
    }, [gravacaoStatus]);

    useEffect(() => navigation.addListener('beforeRemove', (event) => {
        if (saidaConfirmadaRef.current) return;
        if (gravacaoStatus === 'finalizing' && !videoFinalizadoRef.current) {
            event.preventDefault();
            Alert.alert('Aguarde', 'O vídeo do exercício está sendo finalizado.');
            return;
        }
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
                    onPress: () => {
                        saidaConfirmadaRef.current = true;
                        navigation.dispatch(event.data.action);
                    },
                },
            ],
        );
    }), [acessoPaciente, gravacaoStatus, navigation]);

    const receberPose = useCallback((event) => {
        if (
            finalizadoRef.current
            || !configuracaoAtiva
            || gravacaoStatus !== 'recording'
            || descansoAteRef.current > Date.now()
        ) return;

        const proxima = processarQuadro(
            sessaoRef.current,
            event.nativeEvent.points,
            configuracaoAtiva,
        );
        sessaoRef.current = proxima;
        setSessao(proxima);

        if (proxima.tentativaIncorreta) {
            const motivo = proxima.motivoErro || 'Movimento incorreto.';
            motivosErroRef.current[motivo] = (motivosErroRef.current[motivo] || 0) + 1;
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
            const motivos = Object.entries(motivosErroRef.current)
                .map(([motivo, vezes]) => `${motivo} (${vezes}x)`)
                .join(' ');
            resultadoPendenteRef.current = {
                exercicio,
                idAvaliacao,
                corretas: proxima.repeticoesCorretasTotal,
                incorretas: proxima.repeticoesIncorretasTotal,
                erros: `Visão computacional: ${proxima.repeticoesCorretasTotal} válida(s), ${proxima.repeticoesIncorretasTotal} rejeitada(s). ${motivos}`.slice(0, 250),
            };
            setGravacaoStatus('finalizing');
            setGravacaoAtiva(false);
        }
    }, [configuracaoAtiva, exercicio, gravacaoStatus, idAvaliacao]);

    const receberGravacao = useCallback((event) => {
        const { state, uri, message } = event.nativeEvent;
        if (state === 'recording') {
            setGravacaoStatus('recording');
        } else if (state === 'finalized' && resultadoPendenteRef.current && uri) {
            videoFinalizadoRef.current = true;
            setGravacaoStatus('finalized');
            navigation.popTo('Exercicios', {
                resultadoVisao: { ...resultadoPendenteRef.current, videoUri: uri },
            });
        } else if (state === 'finalized' && uri) {
            deleteRecording(uri).catch(() => {});
        } else if (state === 'error') {
            resultadoPendenteRef.current = null;
            finalizadoRef.current = false;
            setGravacaoStatus('error');
            setGravacaoErro(message || 'Falha ao gravar o vídeo.');
            setCameraStatus({ state: 'error', pointCount: 0, message: message || 'Falha ao gravar o vídeo.' });
        }
    }, [navigation]);

    const receberStatus = useCallback((event) => {
        if (gravacaoStatus !== 'error') setCameraStatus(event.nativeEvent);
    }, [gravacaoStatus]);

    const reiniciar = useCallback(() => {
        const novaSessao = criarSessaoExercicio();
        sessaoRef.current = novaSessao;
        descansoAteRef.current = 0;
        setDescansoRestante(0);
        motivosErroRef.current = {};
        resultadoPendenteRef.current = null;
        videoFinalizadoRef.current = false;
        finalizadoRef.current = false;
        setGravacaoStatus('starting');
        setGravacaoErro('');
        setGravacaoAtiva(true);
        setCameraStatus({ state: 'starting', pointCount: 0 });
        setCameraAttempt((attempt) => attempt + 1);
        setSessao(novaSessao);
        inicioExecucaoRef.current = null;
        setTempoDecorrido(0);
    }, []);

    const trocarCamera = useCallback(() => {
        const proxima = criarSessaoExercicio();
        sessaoRef.current = proxima;
        setSessao(proxima);
        motivosErroRef.current = {};
        descansoAteRef.current = 0;
        setDescansoRestante(0);
        inicioExecucaoRef.current = null;
        setTempoDecorrido(0);
        setGravacaoStatus('starting');
        setGravacaoErro('');
        setCameraStatus({ state: 'starting', pointCount: 0 });
        setCameraPosition((atual) => (atual === 'front' ? 'back' : 'front'));
    }, []);

    const escolherPosicao = useCallback((posicao) => {
        if (posicao === posicaoEscolhida) return;
        const proxima = {
            ...resetarMovimento(sessaoRef.current),
            anguloAtual: null,
            historicoAngulos: [],
        };
        sessaoRef.current = proxima;
        setSessao(proxima);
        setPosicaoEscolhida(posicao);
    }, [posicaoEscolhida]);

    const tentarNovamente = () => {
        reiniciar();
    };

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
        detecting: 'Câmera aberta. Iniciando detector de movimentos...',
        searching: 'Afaste o celular e enquadre o corpo inteiro',
        pose: `Corpo detectado: ${cameraStatus.pointCount} pontos`,
        error: cameraStatus.message || 'Erro na câmera ou na detecção',
        unavailable: cameraStatus.message || 'Instale o novo APK para usar a câmera.',
    }[cameraStatus.state] || 'Iniciando câmera...';
    const articulacao = NOMES_ARTICULACOES[configuracao.valor.numeroArticulacao];
    const alvo = sessao.estadoMovimento === ESTADOS.INICIO
        ? configuracao.valor.anguloFinal
        : configuracao.valor.anguloInicial;
    const mostrarAviso = gravacaoStatus === 'error' || sessao.tipoMensagem === 'aviso'
        || ['error', 'unavailable'].includes(cameraStatus.state);
    const tempoEstimado = Math.max(0, Number(exercicio?.tempo) || 0);
    const tempoRestante = tempoEstimado ? Math.max(0, tempoEstimado - tempoDecorrido) : null;

    return (
        <View style={styles.cameraScreen}>
            <MovaPoseCamera
                key={`${cameraPosition}-${cameraAttempt}`}
                cameraPosition={cameraPosition}
                onPose={receberPose}
                onStatus={receberStatus}
                onRecording={receberGravacao}
                recordingEnabled={gravacaoAtiva}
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
                            <Text style={styles.countText}>
                                Corretas no total {sessao.repeticoesCorretasTotal}
                            </Text>
                            <Text style={styles.countText}>
                                Incorretas no total {sessao.repeticoesIncorretasTotal}
                            </Text>
                            <Text accessibilityLiveRegion="polite" style={styles.timeText}>
                                Tempo {formatarTempo(tempoDecorrido)}
                                {tempoRestante == null ? '' : ` · restante ${formatarTempo(tempoRestante)}`}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.stepText}>
                        {ETAPAS[sessao.estadoMovimento]} · alvo {Math.round(alvo)}° ± {Math.round(configuracao.valor.tolerancia)}°
                    </Text>
                    <Text style={styles.recordingText}>
                        {gravacaoStatus === 'recording'
                            ? '● Gravando vídeo sem áudio para o fisioterapeuta'
                            : gravacaoStatus === 'finalizing'
                                ? 'Finalizando o vídeo...'
                                : gravacaoStatus === 'error'
                                    ? 'Gravação interrompida'
                                : 'Preparando gravação do exercício...'}
                    </Text>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ expanded: instrucoesAbertas }}
                        onPress={() => setInstrucoesAbertas((abertas) => !abertas)}
                        style={styles.instructionsButton}
                    >
                        <Feather name="info" color="#B9D8FF" size={16} />
                        <Text style={styles.instructionsButtonText}>
                            {instrucoesAbertas ? 'Ocultar instruções' : 'Ver instruções'}
                        </Text>
                    </Pressable>
                    {instrucoesAbertas && (
                        <View style={styles.instructionsBox}>
                            <Text style={styles.instructionsText}>
                                {exercicio?.orientacao || 'Faça o movimento lentamente e respeite os limites do seu corpo.'}
                            </Text>
                            {!!exercicio?.criterios && (
                                <Text style={styles.instructionsWarning}>Cuidados: {exercicio.criterios}</Text>
                            )}
                        </View>
                    )}
                    <View style={[styles.feedbackBox, mostrarAviso && styles.feedbackWarning]}>
                        <Feather
                            name={mostrarAviso ? 'alert-triangle' : 'activity'}
                            size={20}
                            color={mostrarAviso ? '#FFD166' : '#00E88F'}
                        />
                        <Text
                            accessibilityLiveRegion="polite"
                            style={[styles.feedbackText, mostrarAviso && styles.warningText]}
                        >
                            {gravacaoStatus === 'error'
                                ? gravacaoErro
                                : ['error', 'unavailable', 'starting', 'detecting'].includes(cameraStatus.state)
                                ? statusText
                                : sessao.mensagemStatus || statusText}
                        </Text>
                    </View>
                    {(cameraStatus.state === 'error' || gravacaoStatus === 'error') && (
                        <Pressable onPress={tentarNovamente} style={styles.retryButton}>
                            <Text style={styles.retryButtonText}>Tentar novamente</Text>
                        </Pressable>
                    )}
                </View>

                {!!descansoRestante && (
                    <View style={styles.restCard}>
                        <Text style={styles.restTitle}>Descanse antes da próxima série</Text>
                        <Text accessibilityLiveRegion="polite" style={styles.restTime}>
                            {descansoRestante}s
                        </Text>
                    </View>
                )}

                <View style={styles.bottomArea}>
                    <View style={styles.positionCard}>
                        <Text style={styles.positionTitle}>
                            Posição detectada: {NOMES_POSICOES[sessao.posicaoDetectada] || 'Não identificada'}
                        </Text>
                        <Text style={styles.positionHint}>
                            Se a câmera não reconhecer sua posição, selecione como fará o exercício.
                        </Text>
                        <View style={styles.positionOptions}>
                            {Object.values(POSICOES).map((posicao) => (
                                <Pressable
                                    key={posicao}
                                    accessibilityRole="button"
                                    accessibilityState={{ selected: posicaoEscolhida === posicao }}
                                    onPress={() => escolherPosicao(posicao)}
                                    style={[
                                        styles.positionOption,
                                        posicaoEscolhida === posicao && styles.positionOptionSelected,
                                    ]}
                                >
                                    <Text style={styles.positionOptionText}>{NOMES_POSICOES[posicao]}</Text>
                                </Pressable>
                            ))}
                        </View>
                    </View>
                    <View style={styles.bottomActions}>
                        <Pressable disabled={gravacaoStatus === 'finalizing'} onPress={reiniciar} style={styles.cameraButton}>
                            <Feather name="refresh-cw" color="#FFFFFF" size={18} />
                            <Text style={styles.cameraButtonText}>Reiniciar</Text>
                        </Pressable>
                        <Pressable disabled={gravacaoStatus === 'finalizing'} onPress={trocarCamera} style={styles.cameraButton}>
                            <Feather name="repeat" color="#FFFFFF" size={18} />
                            <Text style={styles.cameraButtonText}>Trocar câmera</Text>
                        </Pressable>
                    </View>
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
    timeText: { color: '#B9D8FF', fontSize: 12, fontWeight: '700', marginTop: 4 },
    stepText: { color: '#FFFFFF', fontSize: 13, marginTop: 3 },
    recordingText: { color: '#FFD166', fontSize: 12, fontWeight: '700', marginTop: 6 },
    instructionsButton: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', gap: 6, marginTop: 8, paddingVertical: 3 },
    instructionsButtonText: { color: '#B9D8FF', fontSize: 12, fontWeight: '700' },
    instructionsBox: { backgroundColor: 'rgba(20, 107, 232, 0.16)', borderRadius: 9, marginTop: 7, padding: 9 },
    instructionsText: { color: '#FFFFFF', fontSize: 12, lineHeight: 17 },
    instructionsWarning: { color: '#FFD166', fontSize: 11, lineHeight: 16, marginTop: 5 },
    feedbackBox: { alignItems: 'center', backgroundColor: 'rgba(0, 232, 143, 0.12)', borderRadius: 10, flexDirection: 'row', gap: 10, marginTop: 10, padding: 10 },
    feedbackWarning: { backgroundColor: 'rgba(255, 209, 102, 0.14)' },
    feedbackText: { color: '#00E88F', flex: 1, fontSize: 15, fontWeight: '700', lineHeight: 20 },
    warningText: { color: '#FFD166' },
    retryButton: { alignSelf: 'flex-start', borderColor: '#FFD166', borderRadius: 8, borderWidth: 1, marginTop: 10, paddingHorizontal: 14, paddingVertical: 8 },
    retryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    restCard: { alignItems: 'center', alignSelf: 'center', backgroundColor: 'rgba(6, 18, 33, 0.94)', borderRadius: 18, paddingHorizontal: 28, paddingVertical: 20 },
    restTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    restTime: { color: '#00E88F', fontSize: 36, fontWeight: '800', marginTop: 5 },
    bottomArea: { gap: 10 },
    positionCard: { backgroundColor: 'rgba(6, 18, 33, 0.9)', borderRadius: 14, padding: 12 },
    positionTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    positionHint: { color: '#B8C7D9', fontSize: 12, marginTop: 3 },
    positionOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 9 },
    positionOption: { borderColor: '#8FA3BA', borderRadius: 16, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 7 },
    positionOptionSelected: { backgroundColor: '#146BE8', borderColor: '#146BE8' },
    positionOptionText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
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
