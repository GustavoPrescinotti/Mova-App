// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: AppState,
    AppState,
    // Continua a instrução iniciada nas linhas anteriores: PermissionsAndroid,
    PermissionsAndroid,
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
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import MovaPoseCamera, { deleteRecording } from '../modules/mova-pose-camera';
import MovaPoseCamera, { deleteRecording } from '../modules/mova-pose-camera';
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: criarSessaoExercicio,
    criarSessaoExercicio,
    // Continua a instrução iniciada nas linhas anteriores: iniciarExecucao,
    iniciarExecucao,
    // Continua a instrução iniciada nas linhas anteriores: ESTADOS,
    ESTADOS,
    // Continua a instrução iniciada nas linhas anteriores: NOMES_ARTICULACOES,
    NOMES_ARTICULACOES,
    // Continua a instrução iniciada nas linhas anteriores: prepararConfiguracao,
    prepararConfiguracao,
    // Continua a instrução iniciada nas linhas anteriores: NOMES_POSICOES,
    NOMES_POSICOES,
    // Continua a instrução iniciada nas linhas anteriores: POSICOES,
    POSICOES,
    // Continua a instrução iniciada nas linhas anteriores: processarQuadro,
    processarQuadro,
    // Continua a instrução iniciada nas linhas anteriores: resetarMovimento,
    resetarMovimento,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/vision';
} from '../services/vision';
// Importa os módulos ou valores indicados: import { carregarModeloLocal } from '../services/vision/coletaLocal';
import { carregarModeloLocal } from '../services/vision/coletaLocal';
// Importa os módulos ou valores indicados: import { validarModeloPose } from '../services/vision/classificador';
import { validarModeloPose } from '../services/vision/classificador';

// Declara ou atualiza os dados usados por este trecho: const ETAPAS = {
const ETAPAS = {
    // Abre ou continua uma estrutura de dados ou chamada: [ESTADOS.AGUARDANDO]: 'Assuma a posição inicial',
    [ESTADOS.AGUARDANDO]: 'Assuma a posição inicial',
    // Abre ou continua uma estrutura de dados ou chamada: [ESTADOS.INICIO]: 'Vá até a posição final',
    [ESTADOS.INICIO]: 'Vá até a posição final',
    // Abre ou continua uma estrutura de dados ou chamada: [ESTADOS.FINAL]: 'Volte à posição inicial',
    [ESTADOS.FINAL]: 'Volte à posição inicial',
    // Abre ou continua uma estrutura de dados ou chamada: [ESTADOS.CONCLUIDO]: 'Exercício concluído',
    [ESTADOS.CONCLUIDO]: 'Exercício concluído',
// Fecha a estrutura aberta nas linhas anteriores.
};

// Define uma função para agrupar este comportamento: function formatarTempo(segundos) {
function formatarTempo(segundos) {
    // Declara ou atualiza os dados usados por este trecho: const valor = Math.max(0, Math.floor(segundos || 0));
    const valor = Math.max(0, Math.floor(segundos || 0));
    // Devolve o resultado desta função: return `${String(Math.floor(valor / 60)).padStart(2, '0')}:${String(valor % 60).padStart(2, '0')}`;
    return `${String(Math.floor(valor / 60)).padStart(2, '0')}:${String(valor % 60).padStart(2, '0')}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function ExecutarExercicio({ navigation, route }) {
export default function ExecutarExercicio({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const { exercicio, idAvaliacao } = route.params || {};
    const { exercicio, idAvaliacao } = route.params || {};
    // Declara ou atualiza os dados usados por este trecho: const [acessoPaciente, setAcessoPaciente] = useState(null);
    const [acessoPaciente, setAcessoPaciente] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const configuracao = useMemo(() => {
    const configuracao = useMemo(() => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Devolve o resultado desta função: return { valor: prepararConfiguracao(exercicio), erro: '' };
            return { valor: prepararConfiguracao(exercicio), erro: '' };
        // Continua a instrução iniciada nas linhas anteriores: } catch (erro) {
        } catch (erro) {
            // Devolve o resultado desta função: return { valor: null, erro: erro.message };
            return { valor: null, erro: erro.message };
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [exercicio]);
    }, [exercicio]);

    // Declara ou atualiza os dados usados por este trecho: const [permissao, setPermissao] = useState(
    const [permissao, setPermissao] = useState(
        // Atribui o valor calculado a partir desta expressão: Platform.OS === 'android' ? 'verificando' : 'indisponivel',
        Platform.OS === 'android' ? 'verificando' : 'indisponivel',
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Declara ou atualiza os dados usados por este trecho: const [cameraPosition, setCameraPosition] = useState('front');
    const [cameraPosition, setCameraPosition] = useState('front');
    // Declara ou atualiza os dados usados por este trecho: const [cameraAttempt, setCameraAttempt] = useState(0);
    const [cameraAttempt, setCameraAttempt] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const [cameraStatus, setCameraStatus] = useState({ state: 'starting', pointCount: 0 });
    const [cameraStatus, setCameraStatus] = useState({ state: 'starting', pointCount: 0 });
    // Declara ou atualiza os dados usados por este trecho: const [gravacaoAtiva, setGravacaoAtiva] = useState(false);
    const [gravacaoAtiva, setGravacaoAtiva] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [gravacaoStatus, setGravacaoStatus] = useState('starting');
    const [gravacaoStatus, setGravacaoStatus] = useState('starting');
    // Declara ou atualiza os dados usados por este trecho: const [gravacaoErro, setGravacaoErro] = useState('');
    const [gravacaoErro, setGravacaoErro] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const resultadoPendenteRef = useRef(null);
    const resultadoPendenteRef = useRef(null);
    // Declara ou atualiza os dados usados por este trecho: const videoFinalizadoRef = useRef(false);
    const videoFinalizadoRef = useRef(false);
    // Declara ou atualiza os dados usados por este trecho: const saidaConfirmadaRef = useRef(false);
    const saidaConfirmadaRef = useRef(false);
    // Declara ou atualiza os dados usados por este trecho: const [posicaoEscolhida, setPosicaoEscolhida] = useState(
    const [posicaoEscolhida, setPosicaoEscolhida] = useState(
        // Abre ou continua uma estrutura de dados ou chamada: () => configuracao.valor?.posicaoEsperada ?? POSICOES.AUTO,
        () => configuracao.valor?.posicaoEsperada ?? POSICOES.AUTO,
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Declara ou atualiza os dados usados por este trecho: const [modeloLocal, setModeloLocal] = useState(null);
    const [modeloLocal, setModeloLocal] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const configuracaoAtiva = useMemo(() => (
    const configuracaoAtiva = useMemo(() => (
        // Continua a instrução iniciada nas linhas anteriores: configuracao.valor
        configuracao.valor
            // Continua a instrução iniciada nas linhas anteriores: ? { ...configuracao.valor, posicaoEsperada: posicaoEscolhida, modeloClassificador: modeloLocal }
            ? { ...configuracao.valor, posicaoEsperada: posicaoEscolhida, modeloClassificador: modeloLocal }
            // Continua a instrução iniciada nas linhas anteriores: : null
            : null
    // Continua a instrução iniciada nas linhas anteriores: ), [configuracao.valor, modeloLocal, posicaoEscolhida]);
    ), [configuracao.valor, modeloLocal, posicaoEscolhida]);
    // Declara ou atualiza os dados usados por este trecho: const [sessao, setSessao] = useState(() => criarSessaoExercicio({ preparar: true }));
    const [sessao, setSessao] = useState(() => criarSessaoExercicio({ preparar: true }));
    // Declara ou atualiza os dados usados por este trecho: const sessaoRef = useRef(sessao);
    const sessaoRef = useRef(sessao);
    // Declara ou atualiza os dados usados por este trecho: const motivosErroRef = useRef({});
    const motivosErroRef = useRef({});
    // Declara ou atualiza os dados usados por este trecho: const [descansoRestante, setDescansoRestante] = useState(0);
    const [descansoRestante, setDescansoRestante] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const descansoAteRef = useRef(0);
    const descansoAteRef = useRef(0);
    // Declara ou atualiza os dados usados por este trecho: const finalizadoRef = useRef(false);
    const finalizadoRef = useRef(false);
    // Declara ou atualiza os dados usados por este trecho: const emDescanso = descansoRestante > 0;
    const emDescanso = descansoRestante > 0;
    // Declara ou atualiza os dados usados por este trecho: const [tempoDecorrido, setTempoDecorrido] = useState(0);
    const [tempoDecorrido, setTempoDecorrido] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const inicioExecucaoRef = useRef(null);
    const inicioExecucaoRef = useRef(null);
    // Declara ou atualiza os dados usados por este trecho: const [instrucoesAbertas, setInstrucoesAbertas] = useState(false);
    const [instrucoesAbertas, setInstrucoesAbertas] = useState(false);
    // Os dados técnicos ficam recolhidos para a câmera continuar visível.
    // Declara ou atualiza os dados usados por este trecho: const [detalhesAbertos, setDetalhesAbertos] = useState(false);
    const [detalhesAbertos, setDetalhesAbertos] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [pausado, setPausado] = useState(false);
    const [pausado, setPausado] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const pausadoRef = useRef(false);
    const pausadoRef = useRef(false);
    // Declara ou atualiza os dados usados por este trecho: const pausaInicioRef = useRef(null);
    const pausaInicioRef = useRef(null);
    // Declara ou atualiza os dados usados por este trecho: const executando = sessao.fasePreparacao === 'execucao';
    const executando = sessao.fasePreparacao === 'execucao';

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let ativo = true;
        let ativo = true;
        // Declara ou atualiza os dados usados por este trecho: const chave = exercicio?.id_exercicio;
        const chave = exercicio?.id_exercicio;
        // Controla este caminho condicional: if (chave == null) return undefined;
        if (chave == null) return undefined;
        // Continua a instrução iniciada nas linhas anteriores: carregarModeloLocal(chave).then((modelo) => {
        carregarModeloLocal(chave).then((modelo) => {
            // Controla este caminho condicional: if (modelo && String(modelo.exercicioId) === String(chave)) validarModeloPose(modelo);
            if (modelo && String(modelo.exercicioId) === String(chave)) validarModeloPose(modelo);
            // Controla este caminho condicional: else modelo = null;
            else modelo = null;
            // Controla este caminho condicional: if (ativo) setModeloLocal(modelo);
            if (ativo) setModeloLocal(modelo);
        // Continua a instrução iniciada nas linhas anteriores: }).catch(() => { if (ativo) setModeloLocal(null); });
        }).catch(() => { if (ativo) setModeloLocal(null); });
        // Devolve o resultado desta função: return () => { ativo = false; };
        return () => { ativo = false; };
    // Continua a instrução iniciada nas linhas anteriores: }, [exercicio?.id_exercicio]);
    }, [exercicio?.id_exercicio]);

    // Declara ou atualiza os dados usados por este trecho: const alterarPausa = useCallback((valor) => {
    const alterarPausa = useCallback((valor) => {
        // Controla este caminho condicional: if (valor === pausadoRef.current) return;
        if (valor === pausadoRef.current) return;
        // Atribui o valor calculado a partir desta expressão: pausadoRef.current = valor;
        pausadoRef.current = valor;
        // Continua a instrução iniciada nas linhas anteriores: setPausado(valor);
        setPausado(valor);
        // Declara ou atualiza os dados usados por este trecho: const agora = Date.now();
        const agora = Date.now();
        // Controla este caminho condicional: if (valor) pausaInicioRef.current = agora;
        if (valor) pausaInicioRef.current = agora;
        // Controla este caminho condicional: else if (pausaInicioRef.current !== null) {
        else if (pausaInicioRef.current !== null) {
            // Declara ou atualiza os dados usados por este trecho: const duracao = agora - pausaInicioRef.current;
            const duracao = agora - pausaInicioRef.current;
            // Controla este caminho condicional: if (inicioExecucaoRef.current) inicioExecucaoRef.current += duracao;
            if (inicioExecucaoRef.current) inicioExecucaoRef.current += duracao;
            // Controla este caminho condicional: if (descansoAteRef.current) descansoAteRef.current += duracao;
            if (descansoAteRef.current) descansoAteRef.current += duracao;
            // Atribui o valor calculado a partir desta expressão: pausaInicioRef.current = null;
            pausaInicioRef.current = null;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const proxima = resetarMovimento(sessaoRef.current);
        const proxima = resetarMovimento(sessaoRef.current);
        // Atribui o valor calculado a partir desta expressão: sessaoRef.current = proxima;
        sessaoRef.current = proxima;
        // Continua a instrução iniciada nas linhas anteriores: setSessao(proxima);
        setSessao(proxima);
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: const inscricao = AppState.addEventListener('change', (estado) => {
        const inscricao = AppState.addEventListener('change', (estado) => {
            // Controla este caminho condicional: if (estado !== 'active') alterarPausa(true);
            if (estado !== 'active') alterarPausa(true);
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Devolve o resultado desta função: return () => inscricao.remove();
        return () => inscricao.remove();
    // Continua a instrução iniciada nas linhas anteriores: }, [alterarPausa]);
    }, [alterarPausa]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let ativo = true;
        let ativo = true;
        // Continua a instrução iniciada nas linhas anteriores: getSession()
        getSession()
            // Continua a instrução iniciada nas linhas anteriores: .then((sessao) => {
            .then((sessao) => {
                // Controla este caminho condicional: if (ativo) setAcessoPaciente(Number(sessao?.user?.profileType) === 0);
                if (ativo) setAcessoPaciente(Number(sessao?.user?.profileType) === 0);
            // Fecha a estrutura aberta nas linhas anteriores.
            })
            // Continua a instrução iniciada nas linhas anteriores: .catch(() => {
            .catch(() => {
                // Controla este caminho condicional: if (ativo) setAcessoPaciente(false);
                if (ativo) setAcessoPaciente(false);
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Devolve o resultado desta função: return () => { ativo = false; };
        return () => { ativo = false; };
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const solicitarCamera = useCallback(async () => {
    const solicitarCamera = useCallback(async () => {
        // Controla este caminho condicional: if (Platform.OS !== 'android') return;
        if (Platform.OS !== 'android') return;
        // Declara ou atualiza os dados usados por este trecho: const jaPermitida = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
        const jaPermitida = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
        // Controla este caminho condicional: if (jaPermitida) {
        if (jaPermitida) {
            // Continua a instrução iniciada nas linhas anteriores: setPermissao('permitida');
            setPermissao('permitida');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Declara ou atualiza os dados usados por este trecho: const resultado = await PermissionsAndroid.request(
        const resultado = await PermissionsAndroid.request(
            // Continua a instrução iniciada nas linhas anteriores: PermissionsAndroid.PERMISSIONS.CAMERA,
            PermissionsAndroid.PERMISSIONS.CAMERA,
            // Abre ou continua uma estrutura de dados ou chamada: {
            {
                // Continua a instrução iniciada nas linhas anteriores: title: 'Câmera para acompanhar o exercício',
                title: 'Câmera para acompanhar o exercício',
                // Continua a instrução iniciada nas linhas anteriores: message: 'O Mova usa a câmera durante o exercício para avaliar seus movimentos em tempo real.',
                message: 'O Mova usa a câmera durante o exercício para avaliar seus movimentos em tempo real.',
                // Continua a instrução iniciada nas linhas anteriores: buttonPositive: 'Permitir',
                buttonPositive: 'Permitir',
                // Continua a instrução iniciada nas linhas anteriores: buttonNegative: 'Agora não',
                buttonNegative: 'Agora não',
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        );
        // Continua a instrução iniciada nas linhas anteriores: setPermissao(
        setPermissao(
            // Atribui o valor calculado a partir desta expressão: resultado === PermissionsAndroid.RESULTS.GRANTED ? 'permitida' : 'negada',
            resultado === PermissionsAndroid.RESULTS.GRANTED ? 'permitida' : 'negada',
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (acessoPaciente !== true) return undefined;
        if (acessoPaciente !== true) return undefined;
        // Declara ou atualiza os dados usados por este trecho: const timer = setTimeout(() => {
        const timer = setTimeout(() => {
            // Continua a instrução iniciada nas linhas anteriores: solicitarCamera().catch(() => setPermissao('negada'));
            solicitarCamera().catch(() => setPermissao('negada'));
        // Continua a instrução iniciada nas linhas anteriores: }, 0);
        }, 0);
        // Devolve o resultado desta função: return () => clearTimeout(timer);
        return () => clearTimeout(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [acessoPaciente, solicitarCamera]);
    }, [acessoPaciente, solicitarCamera]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (!descansoAteRef.current) return undefined;
        if (!descansoAteRef.current) return undefined;
        // Declara ou atualiza os dados usados por este trecho: const atualizar = () => {
        const atualizar = () => {
            // Controla este caminho condicional: if (pausadoRef.current) return;
            if (pausadoRef.current) return;
            // Declara ou atualiza os dados usados por este trecho: const restante = Math.max(0, Math.ceil((descansoAteRef.current - Date.now()) / 1000));
            const restante = Math.max(0, Math.ceil((descansoAteRef.current - Date.now()) / 1000));
            // Continua a instrução iniciada nas linhas anteriores: setDescansoRestante(restante);
            setDescansoRestante(restante);
            // Controla este caminho condicional: if (!restante) descansoAteRef.current = 0;
            if (!restante) descansoAteRef.current = 0;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Continua a instrução iniciada nas linhas anteriores: atualizar();
        atualizar();
        // Declara ou atualiza os dados usados por este trecho: const timer = setInterval(atualizar, 250);
        const timer = setInterval(atualizar, 250);
        // Devolve o resultado desta função: return () => clearInterval(timer);
        return () => clearInterval(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [emDescanso]);
    }, [emDescanso]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (gravacaoStatus !== 'recording' || pausado) return undefined;
        if (gravacaoStatus !== 'recording' || pausado) return undefined;
        // Controla este caminho condicional: if (!inicioExecucaoRef.current) inicioExecucaoRef.current = Date.now();
        if (!inicioExecucaoRef.current) inicioExecucaoRef.current = Date.now();
        // Declara ou atualiza os dados usados por este trecho: const atualizar = () => {
        const atualizar = () => {
            // Continua a instrução iniciada nas linhas anteriores: setTempoDecorrido(Math.floor((Date.now() - inicioExecucaoRef.current) / 1000));
            setTempoDecorrido(Math.floor((Date.now() - inicioExecucaoRef.current) / 1000));
        // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Continua a instrução iniciada nas linhas anteriores: atualizar();
        atualizar();
        // Declara ou atualiza os dados usados por este trecho: const timer = setInterval(atualizar, 500);
        const timer = setInterval(atualizar, 500);
        // Devolve o resultado desta função: return () => clearInterval(timer);
        return () => clearInterval(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [gravacaoStatus, pausado]);
    }, [gravacaoStatus, pausado]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (permissao !== 'permitida' || !['starting', 'detecting'].includes(cameraStatus.state)) {
        if (permissao !== 'permitida' || !['starting', 'detecting'].includes(cameraStatus.state)) {
            // Devolve o resultado desta função: return undefined;
            return undefined;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const timer = setTimeout(() => {
        const timer = setTimeout(() => {
            // Continua a instrução iniciada nas linhas anteriores: setCameraStatus({
            setCameraStatus({
                // Continua a instrução iniciada nas linhas anteriores: state: 'error',
                state: 'error',
                // Continua a instrução iniciada nas linhas anteriores: pointCount: 0,
                pointCount: 0,
                // Continua a instrução iniciada nas linhas anteriores: message: 'A câmera demorou para iniciar. Toque em Tentar novamente.',
                message: 'A câmera demorou para iniciar. Toque em Tentar novamente.',
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Continua a instrução iniciada nas linhas anteriores: }, 25000);
        }, 25000);
        // Devolve o resultado desta função: return () => clearTimeout(timer);
        return () => clearTimeout(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [cameraAttempt, cameraStatus.state, permissao]);
    }, [cameraAttempt, cameraStatus.state, permissao]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (gravacaoStatus !== 'finalizing') return undefined;
        if (gravacaoStatus !== 'finalizing') return undefined;
        // Declara ou atualiza os dados usados por este trecho: const timer = setTimeout(() => {
        const timer = setTimeout(() => {
            // Atribui o valor calculado a partir desta expressão: resultadoPendenteRef.current = null;
            resultadoPendenteRef.current = null;
            // Atribui o valor calculado a partir desta expressão: finalizadoRef.current = false;
            finalizadoRef.current = false;
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('error');
            setGravacaoStatus('error');
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoErro('O vídeo demorou para finalizar. Reinicie o exercício.');
            setGravacaoErro('O vídeo demorou para finalizar. Reinicie o exercício.');
            // Continua a instrução iniciada nas linhas anteriores: setCameraStatus({ state: 'error', pointCount: 0, message: 'O vídeo demorou para finalizar. Reinicie o exercíci
            setCameraStatus({ state: 'error', pointCount: 0, message: 'O vídeo demorou para finalizar. Reinicie o exercício.' });
        // Continua a instrução iniciada nas linhas anteriores: }, 20000);
        }, 20000);
        // Devolve o resultado desta função: return () => clearTimeout(timer);
        return () => clearTimeout(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [gravacaoStatus]);
    }, [gravacaoStatus]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => navigation.addListener('beforeRemove', (event) => {
    useEffect(() => navigation.addListener('beforeRemove', (event) => {
        // Controla este caminho condicional: if (event.data.action?.type === 'RESET' && event.data.action.payload?.routes?.some(rota => rota.name ===
        if (event.data.action?.type === 'RESET' && event.data.action.payload?.routes?.some(rota => rota.name === 'Login')) return;
        // Controla este caminho condicional: if (saidaConfirmadaRef.current) return;
        if (saidaConfirmadaRef.current) return;
        // Controla este caminho condicional: if (gravacaoStatus === 'finalizing' && !videoFinalizadoRef.current) {
        if (gravacaoStatus === 'finalizing' && !videoFinalizadoRef.current) {
            // Continua a instrução iniciada nas linhas anteriores: event.preventDefault();
            event.preventDefault();
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Aguarde', 'O vídeo do exercício está sendo finalizado.');
            Alert.alert('Aguarde', 'O vídeo do exercício está sendo finalizado.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (finalizadoRef.current || acessoPaciente !== true) return;
        if (finalizadoRef.current || acessoPaciente !== true) return;
        // Continua a instrução iniciada nas linhas anteriores: event.preventDefault();
        event.preventDefault();
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Interromper exercício?',
            'Interromper exercício?',
            // Continua a instrução iniciada nas linhas anteriores: 'A avaliação já foi iniciada. Se sair agora, você poderá informar o resultado manualmente.',
            'A avaliação já foi iniciada. Se sair agora, você poderá informar o resultado manualmente.',
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Continuar exercício', style: 'cancel' },
                { text: 'Continuar exercício', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Sair',
                    text: 'Sair',
                    // Continua a instrução iniciada nas linhas anteriores: style: 'destructive',
                    style: 'destructive',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: () => {
                    onPress: () => {
                        // Atribui o valor calculado a partir desta expressão: saidaConfirmadaRef.current = true;
                        saidaConfirmadaRef.current = true;
                        // Continua a instrução iniciada nas linhas anteriores: navigation.dispatch(event.data.action);
                        navigation.dispatch(event.data.action);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ],
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Continua a instrução iniciada nas linhas anteriores: }), [acessoPaciente, gravacaoStatus, navigation]);
    }), [acessoPaciente, gravacaoStatus, navigation]);

    // Declara ou atualiza os dados usados por este trecho: const receberPose = useCallback((event) => {
    const receberPose = useCallback((event) => {
        // Controla este caminho condicional: if (
        if (
            // Continua a instrução iniciada nas linhas anteriores: finalizadoRef.current
            finalizadoRef.current
            // Continua a instrução iniciada nas linhas anteriores: || !configuracaoAtiva
            || !configuracaoAtiva
            // Continua a instrução iniciada nas linhas anteriores: || pausadoRef.current
            || pausadoRef.current
            // Continua a instrução iniciada nas linhas anteriores: || (sessaoRef.current.fasePreparacao === 'execucao' && gravacaoStatus !== 'recording')
            || (sessaoRef.current.fasePreparacao === 'execucao' && gravacaoStatus !== 'recording')
            // Continua a instrução iniciada nas linhas anteriores: || descansoAteRef.current > Date.now()
            || descansoAteRef.current > Date.now()
        // Continua a instrução iniciada nas linhas anteriores: ) return;
        ) return;

        // Declara ou atualiza os dados usados por este trecho: const proxima = processarQuadro(
        const proxima = processarQuadro(
            // Continua a instrução iniciada nas linhas anteriores: sessaoRef.current,
            sessaoRef.current,
            // Continua a instrução iniciada nas linhas anteriores: event.nativeEvent,
            event.nativeEvent,
            // Continua a instrução iniciada nas linhas anteriores: configuracaoAtiva,
            configuracaoAtiva,
            // Continua a instrução iniciada nas linhas anteriores: event.nativeEvent.timestampMs,
            event.nativeEvent.timestampMs,
        // Fecha a estrutura aberta nas linhas anteriores.
        );
        // Atribui o valor calculado a partir desta expressão: sessaoRef.current = proxima;
        sessaoRef.current = proxima;
        // Continua a instrução iniciada nas linhas anteriores: setSessao(proxima);
        setSessao(proxima);

        // Controla este caminho condicional: if (proxima.tentativaIncorreta) {
        if (proxima.tentativaIncorreta) {
            // Declara ou atualiza os dados usados por este trecho: const motivo = proxima.motivoErro || 'Movimento incorreto.';
            const motivo = proxima.motivoErro || 'Movimento incorreto.';
            // Atribui o valor calculado a partir desta expressão: motivosErroRef.current[motivo] = (motivosErroRef.current[motivo] || 0) + 1;
            motivosErroRef.current[motivo] = (motivosErroRef.current[motivo] || 0) + 1;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (proxima.serieConcluida && !proxima.exercicioConcluido) {
        if (proxima.serieConcluida && !proxima.exercicioConcluido) {
            // Declara ou atualiza os dados usados por este trecho: const intervalo = Math.max(0, Number(exercicio?.intervalo) || 0);
            const intervalo = Math.max(0, Number(exercicio?.intervalo) || 0);
            // Controla este caminho condicional: if (intervalo > 0) {
            if (intervalo > 0) {
                // Atribui o valor calculado a partir desta expressão: descansoAteRef.current = Date.now() + intervalo * 1000;
                descansoAteRef.current = Date.now() + intervalo * 1000;
                // Continua a instrução iniciada nas linhas anteriores: setDescansoRestante(intervalo);
                setDescansoRestante(intervalo);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (proxima.exercicioConcluido) {
        if (proxima.exercicioConcluido) {
            // Atribui o valor calculado a partir desta expressão: finalizadoRef.current = true;
            finalizadoRef.current = true;
            // Declara ou atualiza os dados usados por este trecho: const motivos = Object.entries(motivosErroRef.current)
            const motivos = Object.entries(motivosErroRef.current)
                // Continua a instrução iniciada nas linhas anteriores: .map(([motivo, vezes]) => `${motivo} (${vezes}x)`)
                .map(([motivo, vezes]) => `${motivo} (${vezes}x)`)
                // Continua a instrução iniciada nas linhas anteriores: .join(' ');
                .join(' ');
            // Atribui o valor calculado a partir desta expressão: resultadoPendenteRef.current = {
            resultadoPendenteRef.current = {
                // Continua a instrução iniciada nas linhas anteriores: exercicio,
                exercicio,
                // Continua a instrução iniciada nas linhas anteriores: idAvaliacao,
                idAvaliacao,
                // Continua a instrução iniciada nas linhas anteriores: corretas: proxima.repeticoesCorretasTotal,
                corretas: proxima.repeticoesCorretasTotal,
                // Continua a instrução iniciada nas linhas anteriores: incorretas: proxima.repeticoesIncorretasTotal,
                incorretas: proxima.repeticoesIncorretasTotal,
                // Continua a instrução iniciada nas linhas anteriores: metricasVisao: {
                metricasVisao: {
                    // Continua a instrução iniciada nas linhas anteriores: resumo: proxima.resumoQualidade,
                    resumo: proxima.resumoQualidade,
                    // Continua a instrução iniciada nas linhas anteriores: repeticoes: proxima.repeticoesDetalhadas,
                    repeticoes: proxima.repeticoesDetalhadas,
                // Fecha a estrutura aberta nas linhas anteriores.
                },
                // Continua a instrução iniciada nas linhas anteriores: erros: `Visão computacional: ${proxima.repeticoesCorretasTotal} válida(s), ${proxima.repeticoesIncorretasTotal
                erros: `Visão computacional: ${proxima.repeticoesCorretasTotal} válida(s), ${proxima.repeticoesIncorretasTotal} rejeitada(s). ${motivos}`.slice(0, 250),
            // Fecha a estrutura aberta nas linhas anteriores.
            };
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('finalizing');
            setGravacaoStatus('finalizing');
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoAtiva(false);
            setGravacaoAtiva(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [configuracaoAtiva, exercicio, gravacaoStatus, idAvaliacao]);
    }, [configuracaoAtiva, exercicio, gravacaoStatus, idAvaliacao]);

    // Declara ou atualiza os dados usados por este trecho: const receberGravacao = useCallback((event) => {
    const receberGravacao = useCallback((event) => {
        // Declara ou atualiza os dados usados por este trecho: const { state, uri, message } = event.nativeEvent;
        const { state, uri, message } = event.nativeEvent;
        // Controla este caminho condicional: if (state === 'recording') {
        if (state === 'recording') {
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('recording');
            setGravacaoStatus('recording');
        // Continua a instrução iniciada nas linhas anteriores: } else if (state === 'finalized' && resultadoPendenteRef.current && uri) {
        } else if (state === 'finalized' && resultadoPendenteRef.current && uri) {
            // Atribui o valor calculado a partir desta expressão: videoFinalizadoRef.current = true;
            videoFinalizadoRef.current = true;
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('finalized');
            setGravacaoStatus('finalized');
            // Continua a instrução iniciada nas linhas anteriores: navigation.popTo('Exercicios', {
            navigation.popTo('Exercicios', {
                // Continua a instrução iniciada nas linhas anteriores: resultadoVisao: { ...resultadoPendenteRef.current, videoUri: uri },
                resultadoVisao: { ...resultadoPendenteRef.current, videoUri: uri },
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Continua a instrução iniciada nas linhas anteriores: } else if (state === 'finalized' && uri) {
        } else if (state === 'finalized' && uri) {
            // Continua a instrução iniciada nas linhas anteriores: deleteRecording(uri).catch(() => {});
            deleteRecording(uri).catch(() => {});
        // Continua a instrução iniciada nas linhas anteriores: } else if (state === 'error') {
        } else if (state === 'error') {
            // Atribui o valor calculado a partir desta expressão: resultadoPendenteRef.current = null;
            resultadoPendenteRef.current = null;
            // Atribui o valor calculado a partir desta expressão: finalizadoRef.current = false;
            finalizadoRef.current = false;
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('error');
            setGravacaoStatus('error');
            // Continua a instrução iniciada nas linhas anteriores: setGravacaoErro(message || 'Falha ao gravar o vídeo.');
            setGravacaoErro(message || 'Falha ao gravar o vídeo.');
            // Continua a instrução iniciada nas linhas anteriores: setCameraStatus({ state: 'error', pointCount: 0, message: message || 'Falha ao gravar o vídeo.' });
            setCameraStatus({ state: 'error', pointCount: 0, message: message || 'Falha ao gravar o vídeo.' });
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [navigation]);
    }, [navigation]);

    // Declara ou atualiza os dados usados por este trecho: const receberStatus = useCallback((event) => {
    const receberStatus = useCallback((event) => {
        // Controla este caminho condicional: if (gravacaoStatus !== 'error') setCameraStatus(event.nativeEvent);
        if (gravacaoStatus !== 'error') setCameraStatus(event.nativeEvent);
    // Continua a instrução iniciada nas linhas anteriores: }, [gravacaoStatus]);
    }, [gravacaoStatus]);

    // Declara ou atualiza os dados usados por este trecho: const reiniciar = useCallback(() => {
    const reiniciar = useCallback(() => {
        // Declara ou atualiza os dados usados por este trecho: const novaSessao = criarSessaoExercicio({ preparar: true });
        const novaSessao = criarSessaoExercicio({ preparar: true });
        // Atribui o valor calculado a partir desta expressão: sessaoRef.current = novaSessao;
        sessaoRef.current = novaSessao;
        // Atribui o valor calculado a partir desta expressão: descansoAteRef.current = 0;
        descansoAteRef.current = 0;
        // Continua a instrução iniciada nas linhas anteriores: setDescansoRestante(0);
        setDescansoRestante(0);
        // Atribui o valor calculado a partir desta expressão: motivosErroRef.current = {};
        motivosErroRef.current = {};
        // Atribui o valor calculado a partir desta expressão: resultadoPendenteRef.current = null;
        resultadoPendenteRef.current = null;
        // Atribui o valor calculado a partir desta expressão: videoFinalizadoRef.current = false;
        videoFinalizadoRef.current = false;
        // Atribui o valor calculado a partir desta expressão: finalizadoRef.current = false;
        finalizadoRef.current = false;
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('starting');
        setGravacaoStatus('starting');
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoErro('');
        setGravacaoErro('');
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoAtiva(false);
        setGravacaoAtiva(false);
        // Atribui o valor calculado a partir desta expressão: pausadoRef.current = false;
        pausadoRef.current = false;
        // Atribui o valor calculado a partir desta expressão: pausaInicioRef.current = null;
        pausaInicioRef.current = null;
        // Continua a instrução iniciada nas linhas anteriores: setPausado(false);
        setPausado(false);
        // Continua a instrução iniciada nas linhas anteriores: setCameraStatus({ state: 'starting', pointCount: 0 });
        setCameraStatus({ state: 'starting', pointCount: 0 });
        // Continua a instrução iniciada nas linhas anteriores: setCameraAttempt((attempt) => attempt + 1);
        setCameraAttempt((attempt) => attempt + 1);
        // Continua a instrução iniciada nas linhas anteriores: setSessao(novaSessao);
        setSessao(novaSessao);
        // Atribui o valor calculado a partir desta expressão: inicioExecucaoRef.current = null;
        inicioExecucaoRef.current = null;
        // Continua a instrução iniciada nas linhas anteriores: setTempoDecorrido(0);
        setTempoDecorrido(0);
        // Continua a instrução iniciada nas linhas anteriores: setDetalhesAbertos(false);
        setDetalhesAbertos(false);
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const trocarCamera = useCallback(() => {
    const trocarCamera = useCallback(() => {
        // Declara ou atualiza os dados usados por este trecho: const proxima = criarSessaoExercicio({ preparar: true });
        const proxima = criarSessaoExercicio({ preparar: true });
        // Atribui o valor calculado a partir desta expressão: sessaoRef.current = proxima;
        sessaoRef.current = proxima;
        // Continua a instrução iniciada nas linhas anteriores: setSessao(proxima);
        setSessao(proxima);
        // Atribui o valor calculado a partir desta expressão: motivosErroRef.current = {};
        motivosErroRef.current = {};
        // Atribui o valor calculado a partir desta expressão: descansoAteRef.current = 0;
        descansoAteRef.current = 0;
        // Continua a instrução iniciada nas linhas anteriores: setDescansoRestante(0);
        setDescansoRestante(0);
        // Atribui o valor calculado a partir desta expressão: inicioExecucaoRef.current = null;
        inicioExecucaoRef.current = null;
        // Continua a instrução iniciada nas linhas anteriores: setTempoDecorrido(0);
        setTempoDecorrido(0);
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('starting');
        setGravacaoStatus('starting');
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoAtiva(false);
        setGravacaoAtiva(false);
        // Atribui o valor calculado a partir desta expressão: pausadoRef.current = false;
        pausadoRef.current = false;
        // Atribui o valor calculado a partir desta expressão: pausaInicioRef.current = null;
        pausaInicioRef.current = null;
        // Continua a instrução iniciada nas linhas anteriores: setPausado(false);
        setPausado(false);
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoErro('');
        setGravacaoErro('');
        // Continua a instrução iniciada nas linhas anteriores: setCameraStatus({ state: 'starting', pointCount: 0 });
        setCameraStatus({ state: 'starting', pointCount: 0 });
        // Continua a instrução iniciada nas linhas anteriores: setCameraPosition((atual) => (atual === 'front' ? 'back' : 'front'));
        setCameraPosition((atual) => (atual === 'front' ? 'back' : 'front'));
        // Continua a instrução iniciada nas linhas anteriores: setDetalhesAbertos(false);
        setDetalhesAbertos(false);
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const escolherPosicao = useCallback((posicao) => {
    const escolherPosicao = useCallback((posicao) => {
        // Controla este caminho condicional: if (posicao === posicaoEscolhida) return;
        if (posicao === posicaoEscolhida) return;
        // Declara ou atualiza os dados usados por este trecho: const proxima = criarSessaoExercicio({ preparar: true });
        const proxima = criarSessaoExercicio({ preparar: true });
        // Atribui o valor calculado a partir desta expressão: sessaoRef.current = proxima;
        sessaoRef.current = proxima;
        // Continua a instrução iniciada nas linhas anteriores: setSessao(proxima);
        setSessao(proxima);
        // Continua a instrução iniciada nas linhas anteriores: setPosicaoEscolhida(posicao);
        setPosicaoEscolhida(posicao);
    // Continua a instrução iniciada nas linhas anteriores: }, [posicaoEscolhida]);
    }, [posicaoEscolhida]);

    // Declara ou atualiza os dados usados por este trecho: const tentarNovamente = () => {
    const tentarNovamente = () => {
        // Continua a instrução iniciada nas linhas anteriores: reiniciar();
        reiniciar();
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const comecar = () => {
    const comecar = () => {
        // Declara ou atualiza os dados usados por este trecho: const proxima = iniciarExecucao(sessaoRef.current);
        const proxima = iniciarExecucao(sessaoRef.current);
        // Controla este caminho condicional: if (proxima.fasePreparacao !== 'execucao') return;
        if (proxima.fasePreparacao !== 'execucao') return;
        // Atribui o valor calculado a partir desta expressão: sessaoRef.current = proxima;
        sessaoRef.current = proxima;
        // Continua a instrução iniciada nas linhas anteriores: setSessao(proxima);
        setSessao(proxima);
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoStatus('starting');
        setGravacaoStatus('starting');
        // Continua a instrução iniciada nas linhas anteriores: setGravacaoAtiva(true);
        setGravacaoAtiva(true);
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Controla este caminho condicional: if (acessoPaciente === null) {
    if (acessoPaciente === null) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.fallback}>
                <ActivityIndicator color="#146BE8" size="large" />
                <Text style={styles.fallbackText}>Verificando o perfil do paciente...</Text>
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (!acessoPaciente) {
    if (!acessoPaciente) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.fallback}>
                <Feather name="lock" size={38} color="#B42318" />
                <Text style={styles.fallbackTitle}>Visão exclusiva do paciente</Text>
                <Text style={styles.fallbackText}>
                    A câmera para executar os exercícios só pode ser usada pelo perfil do paciente.
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Voltar</Text>
                </Pressable>
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (!exercicio || !idAvaliacao || configuracao.erro) {
    if (!exercicio || !idAvaliacao || configuracao.erro) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.fallback}>
                <Feather name="alert-circle" size={38} color="#B42318" />
                <Text style={styles.fallbackTitle}>Visão computacional indisponível</Text>
                <Text style={styles.fallbackText}>
                    {configuracao.erro || 'Os dados desta avaliação estão incompletos.'}
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Voltar ao exercício</Text>
                </Pressable>
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (Platform.OS !== 'android') {
    if (Platform.OS !== 'android') {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.fallback}>
                <Feather name="smartphone" size={38} color="#146BE8" />
                <Text style={styles.fallbackTitle}>Disponível no Android</Text>
                <Text style={styles.fallbackText}>
                    A detecção corporal deste projeto está disponível no aplicativo Android.
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Voltar e informar manualmente</Text>
                </Pressable>
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (permissao !== 'permitida') {
    if (permissao !== 'permitida') {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.fallback}>
                {permissao === 'verificando' ? (
                    // Insere este elemento na interface: <ActivityIndicator color="#146BE8" size="large" />
                    <ActivityIndicator color="#146BE8" size="large" />
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Insere este elemento na interface: <Feather name="camera-off" size={38} color="#B42318" />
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
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const statusText = {
    const statusText = {
        // Continua a instrução iniciada nas linhas anteriores: starting: 'Iniciando câmera e detector...',
        starting: 'Iniciando câmera e detector...',
        // Continua a instrução iniciada nas linhas anteriores: detecting: 'Câmera aberta. Iniciando detector de movimentos...',
        detecting: 'Câmera aberta. Iniciando detector de movimentos...',
        // Continua a instrução iniciada nas linhas anteriores: searching: 'Afaste o celular e enquadre o corpo inteiro',
        searching: 'Afaste o celular e enquadre o corpo inteiro',
        // Continua a instrução iniciada nas linhas anteriores: pose: `Corpo detectado: ${cameraStatus.pointCount} pontos`,
        pose: `Corpo detectado: ${cameraStatus.pointCount} pontos`,
        // Continua a instrução iniciada nas linhas anteriores: error: cameraStatus.message || 'Erro na câmera ou na detecção',
        error: cameraStatus.message || 'Erro na câmera ou na detecção',
        // Continua a instrução iniciada nas linhas anteriores: unavailable: cameraStatus.message || 'Instale o novo APK para usar a câmera.',
        unavailable: cameraStatus.message || 'Instale o novo APK para usar a câmera.',
    // Continua a instrução iniciada nas linhas anteriores: }[cameraStatus.state] || 'Iniciando câmera...';
    }[cameraStatus.state] || 'Iniciando câmera...';
    // Declara ou atualiza os dados usados por este trecho: const articulacao = NOMES_ARTICULACOES[configuracao.valor.numeroArticulacao];
    const articulacao = NOMES_ARTICULACOES[configuracao.valor.numeroArticulacao];
    // Declara ou atualiza os dados usados por este trecho: const alvo = sessao.estadoMovimento === ESTADOS.INICIO
    const alvo = sessao.estadoMovimento === ESTADOS.INICIO
        // Continua a instrução iniciada nas linhas anteriores: ? configuracao.valor.anguloFinal
        ? configuracao.valor.anguloFinal
        // Continua a instrução iniciada nas linhas anteriores: : configuracao.valor.anguloInicial;
        : configuracao.valor.anguloInicial;
    // Declara ou atualiza os dados usados por este trecho: const mostrarAviso = gravacaoStatus === 'error' || sessao.tipoMensagem === 'aviso'
    const mostrarAviso = gravacaoStatus === 'error' || sessao.tipoMensagem === 'aviso'
        // Continua a instrução iniciada nas linhas anteriores: || ['error', 'unavailable'].includes(cameraStatus.state);
        || ['error', 'unavailable'].includes(cameraStatus.state);
    // Declara ou atualiza os dados usados por este trecho: const tempoEstimado = Math.max(0, Number(exercicio?.tempo) || 0);
    const tempoEstimado = Math.max(0, Number(exercicio?.tempo) || 0);
    // Declara ou atualiza os dados usados por este trecho: const tempoRestante = tempoEstimado ? Math.max(0, tempoEstimado - tempoDecorrido) : null;
    const tempoRestante = tempoEstimado ? Math.max(0, tempoEstimado - tempoDecorrido) : null;

    // Devolve o resultado desta função: return (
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
                <ScrollView
                    style={[styles.topCard, executando ? styles.topCardRunning : styles.topCardPreparing]}
                    contentContainerStyle={styles.topCardContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.titleRow}>
                        <View style={styles.titleBlock}>
                            <Text numberOfLines={1} style={styles.exerciseName}>
                                {configuracao.valor.nome}
                            </Text>
                            <Text style={styles.jointName}>{articulacao}</Text>
                        </View>
                        <View style={styles.topActions}>
                            {executando && gravacaoStatus === 'recording' && (
                                <View accessibilityLabel="Gravando vídeo sem áudio" style={styles.recordingBadge}>
                                    <View style={styles.recordingDot} />
                                    <Text style={styles.recordingBadgeText}>REC</Text>
                                </View>
                            )}
                            <Pressable accessibilityLabel="Sair" onPress={() => navigation.goBack()} style={styles.iconButton}>
                                <Feather name="x" size={22} color="#FFFFFF" />
                            </Pressable>
                        </View>
                    </View>

                    {executando && <View style={styles.measureRow}>
                        <Text accessibilityLiveRegion="polite" style={styles.angle}>
                            {sessao.anguloAtual === null ? '—' : `${Math.round(sessao.anguloAtual)}°`}
                        </Text>
                        <View style={styles.countBlock}>
                            <View style={styles.mainCounters}>
                                <Text style={styles.countText}>
                                    Série {Math.min(sessao.serieAtual, configuracao.valor.totalSeries)}/{configuracao.valor.totalSeries}
                                </Text>
                                <Text style={styles.countText}>
                                    Rep. {sessao.repeticoesRealizadas}/{configuracao.valor.repeticoesPorSerie}
                                </Text>
                            </View>
                            <Text accessibilityLiveRegion="polite" style={styles.timeText}>
                                {formatarTempo(tempoDecorrido)}
                                {tempoRestante == null ? '' : ` · faltam ${formatarTempo(tempoRestante)}`}
                            </Text>
                        </View>
                    </View>}

                    {executando && <Text style={styles.stepText}>
                        {ETAPAS[sessao.estadoMovimento]} · alvo {Math.round(alvo)}°
                    </Text>}
                    {executando && gravacaoStatus !== 'recording' && <Text style={styles.recordingText}>
                        {gravacaoStatus === 'finalizing'
                            // Continua a instrução iniciada nas linhas anteriores: ? 'Finalizando o vídeo...'
                            ? 'Finalizando o vídeo...'
                            // Continua a instrução iniciada nas linhas anteriores: : gravacaoStatus === 'error'
                            : gravacaoStatus === 'error'
                                // Continua a instrução iniciada nas linhas anteriores: ? 'Gravação interrompida'
                                ? 'Gravação interrompida'
                                : 'Preparando a gravação...'}
                    </Text>}
                    {!executando && <View style={styles.preparationBox}>
                        <Text style={styles.preparationTitle}>
                            Posicione a câmera
                        </Text>
                        <Text accessibilityLiveRegion="polite" style={styles.preparationText}>
                            {sessao.preparacao?.mensagem || 'Mostre a articulação e mantenha o celular estável.'}
                        </Text>
                        <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(100 * (sessao.preparacao?.progresso || 0)) }} style={styles.progressTrack}>
                            <View style={[styles.progressFill, { width: `${100 * Math.min(1, Math.max(0, sessao.preparacao?.progresso || 0))}%` }]} />
                        </View>
                        <Text style={styles.preparationSafety}>Respeite a orientação do fisioterapeuta. Se sentir dor, pare o exercício.</Text>
                        <Pressable disabled={!sessao.preparacao?.pronto || pausado} onPress={comecar} style={[styles.prepareButton, (!sessao.preparacao?.pronto || pausado) && styles.disabledButton]}><Text style={styles.primaryButtonText}>Começar exercício</Text></Pressable>
                    </View>}
                    {executando && (
                        // Insere este elemento na interface: <Pressable
                        <Pressable
                            accessibilityRole="button"
                            accessibilityState={{ expanded: detalhesAbertos }}
                            onPress={() => setDetalhesAbertos((abertos) => !abertos)}
                            style={styles.detailsButton}
                        >
                            <Feather name={detalhesAbertos ? 'chevron-up' : 'bar-chart-2'} color="#B9D8FF" size={16} />
                            <Text style={styles.instructionsButtonText}>
                                {detalhesAbertos ? 'Ocultar detalhes' : 'Ver detalhes'}
                            </Text>
                        </Pressable>
                    )}
                    {executando && detalhesAbertos && (
                        <View style={styles.qualityBox}>
                            <Text style={styles.qualityTitle}>
                                Corretas: {sessao.repeticoesCorretasTotal} · Incorretas: {sessao.repeticoesIncorretasTotal}
                            </Text>
                            <Text style={styles.qualityText}>
                                Tolerância do movimento: ± {Math.round(configuracao.valor.tolerancia)}°
                            </Text>
                            {sessao.qualidadeUltima && (
                                <>
                                    <Text style={styles.qualityText}>Última repetição: {Math.round(sessao.qualidadeUltima.nota)} / 100</Text>
                                    <Text style={styles.qualityText}>Amplitude {Math.round(sessao.qualidadeUltima.amplitude || 0)}° · ida {Number(sessao.qualidadeUltima.tempoIda || 0).toFixed(1)}s · volta {Number(sessao.qualidadeUltima.tempoVolta || 0).toFixed(1)}s</Text>
                                </>
                            )}
                            {!!sessao.resumoQualidade?.mensagem && <Text style={styles.qualityText}>{sessao.resumoQualidade.mensagem}</Text>}
                        </View>
                    )}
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
                            {pausado ? 'Pausado. Reposicione-se antes de continuar.' : gravacaoStatus === 'error'
                                // Continua a instrução iniciada nas linhas anteriores: ? gravacaoErro
                                ? gravacaoErro
                                // Continua a instrução iniciada nas linhas anteriores: : ['error', 'unavailable', 'starting', 'detecting'].includes(cameraStatus.state)
                                : ['error', 'unavailable', 'starting', 'detecting'].includes(cameraStatus.state)
                                // Continua a instrução iniciada nas linhas anteriores: ? statusText
                                ? statusText
                                : sessao.mensagemStatus || statusText}
                        </Text>
                    </View>
                    {(cameraStatus.state === 'error' || gravacaoStatus === 'error') && (
                        <Pressable onPress={tentarNovamente} style={styles.retryButton}>
                            <Text style={styles.retryButtonText}>Tentar novamente</Text>
                        </Pressable>
                    )}
                </ScrollView>

                {!executando && !sessao.preparacao?.pronto && <View pointerEvents="none" style={styles.framingGuide}><View style={styles.framingOutline} /><Text style={styles.framingText}>Mantenha o corpo dentro da imagem</Text></View>}

                {!!descansoRestante && (
                    <View style={styles.restCard}>
                        <Text style={styles.restTitle}>Descanse antes da próxima série</Text>
                        <Text accessibilityLiveRegion="polite" style={styles.restTime}>
                            {descansoRestante}s
                        </Text>
                    </View>
                )}

                <View style={styles.bottomArea}>
                    {!executando && !sessao.preparacao?.pronto && <View style={styles.positionCard}>
                        <Text style={styles.positionTitle}>
                            Posição detectada: {NOMES_POSICOES[sessao.posicaoDetectada] || 'Não identificada'}
                        </Text>
                        <Text style={styles.positionHint}>
                            {configuracao.valor.posicaoEsperada !== POSICOES.AUTO
                                // Continua a instrução iniciada nas linhas anteriores: ? `Posição orientada pelo fisioterapeuta: ${NOMES_POSICOES[configuracao.valor.posicaoEsperada]}.`
                                ? `Posição orientada pelo fisioterapeuta: ${NOMES_POSICOES[configuracao.valor.posicaoEsperada]}.`
                                : 'Se a câmera não reconhecer sua posição, selecione como fará o exercício.'}
                        </Text>
                        <View style={styles.positionOptions}>
                            {(configuracao.valor.posicaoEsperada === POSICOES.AUTO ? Object.values(POSICOES) : [configuracao.valor.posicaoEsperada]).map((posicao) => (
                                // Insere este elemento na interface: <Pressable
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
                    </View>}
                    <View style={styles.bottomActions}>
                        {executando && <Pressable disabled={gravacaoStatus === 'finalizing'} onPress={() => alterarPausa(!pausadoRef.current)} style={styles.cameraButton}>
                            <Feather name={pausado ? 'play' : 'pause'} color="#FFFFFF" size={18} />
                            <Text style={styles.cameraButtonText}>{pausado ? 'Continuar' : 'Pausar'}</Text>
                        </Pressable>}
                        {executando && <Pressable disabled={gravacaoStatus === 'finalizing'} onPress={reiniciar} style={styles.cameraButton}>
                            <Feather name="refresh-cw" color="#FFFFFF" size={18} />
                            <Text style={styles.cameraButtonText}>Reiniciar</Text>
                        </Pressable>}
                        <Pressable disabled={gravacaoStatus === 'finalizing'} onPress={trocarCamera} style={styles.cameraButton}>
                            <Feather name="repeat" color="#FFFFFF" size={18} />
                            <Text style={styles.cameraButtonText}>Câmera</Text>
                        </Pressable>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: cameraScreen: { backgroundColor: '#000000', flex: 1 },
    cameraScreen: { backgroundColor: '#000000', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: overlay: { flex: 1, justifyContent: 'space-between', padding: 12 },
    overlay: { flex: 1, justifyContent: 'space-between', padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: topCard: { backgroundColor: 'rgba(6, 18, 33, 0.78)', borderRadius: 14, flexGrow: 0 },
    topCard: { backgroundColor: 'rgba(6, 18, 33, 0.78)', borderRadius: 14, flexGrow: 0 },
    // Continua a instrução iniciada nas linhas anteriores: topCardRunning: { maxHeight: '46%' },
    topCardRunning: { maxHeight: '46%' },
    // Continua a instrução iniciada nas linhas anteriores: topCardPreparing: { maxHeight: '52%' },
    topCardPreparing: { maxHeight: '52%' },
    // Continua a instrução iniciada nas linhas anteriores: topCardContent: { padding: 13 },
    topCardContent: { padding: 13 },
    // Continua a instrução iniciada nas linhas anteriores: preparationBox: { marginTop: 10 },
    preparationBox: { marginTop: 10 },
    // Continua a instrução iniciada nas linhas anteriores: preparationTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
    preparationTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: preparationText: { color: '#E3EEFF', fontSize: 14, lineHeight: 20, marginTop: 7 },
    preparationText: { color: '#E3EEFF', fontSize: 14, lineHeight: 20, marginTop: 7 },
    // Continua a instrução iniciada nas linhas anteriores: preparationSafety: { color: '#FFD166', fontSize: 12, lineHeight: 17, marginTop: 7 },
    preparationSafety: { color: '#FFD166', fontSize: 12, lineHeight: 17, marginTop: 7 },
    // Continua a instrução iniciada nas linhas anteriores: progressTrack: { backgroundColor: '#34495E', borderRadius: 4, height: 7, marginTop: 12, overflow: 'hidden' },
    progressTrack: { backgroundColor: '#34495E', borderRadius: 4, height: 7, marginTop: 12, overflow: 'hidden' },
    // Continua a instrução iniciada nas linhas anteriores: progressFill: { backgroundColor: '#00E88F', height: 7 },
    progressFill: { backgroundColor: '#00E88F', height: 7 },
    // Continua a instrução iniciada nas linhas anteriores: prepareButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, marginTop: 12, minHeight:
    prepareButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, marginTop: 12, minHeight: 48, justifyContent: 'center', padding: 10 },
    // Continua a instrução iniciada nas linhas anteriores: disabledButton: { opacity: 0.45 },
    disabledButton: { opacity: 0.45 },
    // Continua a instrução iniciada nas linhas anteriores: framingGuide: { alignItems: 'center', flex: 1, justifyContent: 'center', marginVertical: 10 },
    framingGuide: { alignItems: 'center', flex: 1, justifyContent: 'center', marginVertical: 10 },
    // Continua a instrução iniciada nas linhas anteriores: framingOutline: { borderColor: 'rgba(255,255,255,0.6)', borderRadius: 22, borderStyle: 'dashed', borderWidth:
    framingOutline: { borderColor: 'rgba(255,255,255,0.6)', borderRadius: 22, borderStyle: 'dashed', borderWidth: 2, height: '70%', minHeight: 65, width: '68%' },
    // Continua a instrução iniciada nas linhas anteriores: framingText: { color: '#FFFFFF', fontSize: 11, marginTop: 6, textAlign: 'center', textShadowColor: '#000000',
    framingText: { color: '#FFFFFF', fontSize: 11, marginTop: 6, textAlign: 'center', textShadowColor: '#000000', textShadowRadius: 4 },
    // Continua a instrução iniciada nas linhas anteriores: qualityBox: { backgroundColor: 'rgba(20,107,232,0.2)', borderRadius: 8, marginTop: 7, padding: 9 },
    qualityBox: { backgroundColor: 'rgba(20,107,232,0.2)', borderRadius: 8, marginTop: 7, padding: 9 },
    // Continua a instrução iniciada nas linhas anteriores: qualityTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    qualityTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: qualityText: { color: '#B9D8FF', fontSize: 12, lineHeight: 17, marginTop: 4 },
    qualityText: { color: '#B9D8FF', fontSize: 12, lineHeight: 17, marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: titleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    titleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: titleBlock: { flex: 1, paddingRight: 8 },
    titleBlock: { flex: 1, paddingRight: 8 },
    // Continua a instrução iniciada nas linhas anteriores: exerciseName: { color: '#FFFFFF', fontSize: 19, fontWeight: '800' },
    exerciseName: { color: '#FFFFFF', fontSize: 19, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: jointName: { color: '#B8C7D9', fontSize: 13, marginTop: 3 },
    jointName: { color: '#B8C7D9', fontSize: 13, marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: topActions: { alignItems: 'center', flexDirection: 'row', gap: 5 },
    topActions: { alignItems: 'center', flexDirection: 'row', gap: 5 },
    // Continua a instrução iniciada nas linhas anteriores: recordingBadge: { alignItems: 'center', flexDirection: 'row', gap: 4 },
    recordingBadge: { alignItems: 'center', flexDirection: 'row', gap: 4 },
    // Continua a instrução iniciada nas linhas anteriores: recordingDot: { backgroundColor: '#FF5D5D', borderRadius: 4, height: 7, width: 7 },
    recordingDot: { backgroundColor: '#FF5D5D', borderRadius: 4, height: 7, width: 7 },
    // Continua a instrução iniciada nas linhas anteriores: recordingBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
    recordingBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: iconButton: { alignItems: 'center', height: 40, justifyContent: 'center', width: 40 },
    iconButton: { alignItems: 'center', height: 40, justifyContent: 'center', width: 40 },
    // Continua a instrução iniciada nas linhas anteriores: measureRow: { alignItems: 'center', flexDirection: 'row', marginTop: 7 },
    measureRow: { alignItems: 'center', flexDirection: 'row', marginTop: 7 },
    // Continua a instrução iniciada nas linhas anteriores: angle: { color: '#00E88F', fontSize: 36, fontWeight: '800', minWidth: 104 },
    angle: { color: '#00E88F', fontSize: 36, fontWeight: '800', minWidth: 104 },
    // Continua a instrução iniciada nas linhas anteriores: countBlock: { flex: 1 },
    countBlock: { flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: mainCounters: { flexDirection: 'row', gap: 12 },
    mainCounters: { flexDirection: 'row', gap: 12 },
    // Continua a instrução iniciada nas linhas anteriores: countText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    countText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: timeText: { color: '#B9D8FF', fontSize: 11, fontWeight: '700', marginTop: 4 },
    timeText: { color: '#B9D8FF', fontSize: 11, fontWeight: '700', marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: stepText: { color: '#FFFFFF', fontSize: 13, marginTop: 3 },
    stepText: { color: '#FFFFFF', fontSize: 13, marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: recordingText: { color: '#FFD166', fontSize: 12, fontWeight: '700', marginTop: 6 },
    recordingText: { color: '#FFD166', fontSize: 12, fontWeight: '700', marginTop: 6 },
    // Continua a instrução iniciada nas linhas anteriores: instructionsButton: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', gap: 6, marginTop:
    instructionsButton: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', gap: 6, marginTop: 8, paddingVertical: 3 },
    // Continua a instrução iniciada nas linhas anteriores: detailsButton: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', gap: 6, marginTop: 7, pa
    detailsButton: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', gap: 6, marginTop: 7, paddingVertical: 3 },
    // Continua a instrução iniciada nas linhas anteriores: instructionsButtonText: { color: '#B9D8FF', fontSize: 12, fontWeight: '700' },
    instructionsButtonText: { color: '#B9D8FF', fontSize: 12, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: instructionsBox: { backgroundColor: 'rgba(20, 107, 232, 0.16)', borderRadius: 9, marginTop: 7, padding: 9 },
    instructionsBox: { backgroundColor: 'rgba(20, 107, 232, 0.16)', borderRadius: 9, marginTop: 7, padding: 9 },
    // Continua a instrução iniciada nas linhas anteriores: instructionsText: { color: '#FFFFFF', fontSize: 12, lineHeight: 17 },
    instructionsText: { color: '#FFFFFF', fontSize: 12, lineHeight: 17 },
    // Continua a instrução iniciada nas linhas anteriores: instructionsWarning: { color: '#FFD166', fontSize: 11, lineHeight: 16, marginTop: 5 },
    instructionsWarning: { color: '#FFD166', fontSize: 11, lineHeight: 16, marginTop: 5 },
    // Continua a instrução iniciada nas linhas anteriores: feedbackBox: { alignItems: 'center', backgroundColor: 'rgba(0, 232, 143, 0.12)', borderRadius: 10, flexDirecti
    feedbackBox: { alignItems: 'center', backgroundColor: 'rgba(0, 232, 143, 0.12)', borderRadius: 10, flexDirection: 'row', gap: 8, marginTop: 8, padding: 9 },
    // Continua a instrução iniciada nas linhas anteriores: feedbackWarning: { backgroundColor: 'rgba(255, 209, 102, 0.14)' },
    feedbackWarning: { backgroundColor: 'rgba(255, 209, 102, 0.14)' },
    // Continua a instrução iniciada nas linhas anteriores: feedbackText: { color: '#00E88F', flex: 1, fontSize: 13, fontWeight: '700', lineHeight: 18 },
    feedbackText: { color: '#00E88F', flex: 1, fontSize: 13, fontWeight: '700', lineHeight: 18 },
    // Continua a instrução iniciada nas linhas anteriores: warningText: { color: '#FFD166' },
    warningText: { color: '#FFD166' },
    // Continua a instrução iniciada nas linhas anteriores: retryButton: { alignSelf: 'flex-start', borderColor: '#FFD166', borderRadius: 8, borderWidth: 1, marginTop: 10
    retryButton: { alignSelf: 'flex-start', borderColor: '#FFD166', borderRadius: 8, borderWidth: 1, marginTop: 10, paddingHorizontal: 14, paddingVertical: 8 },
    // Continua a instrução iniciada nas linhas anteriores: retryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    retryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: restCard: { alignItems: 'center', alignSelf: 'center', backgroundColor: 'rgba(6, 18, 33, 0.94)', borderRadius:
    restCard: { alignItems: 'center', alignSelf: 'center', backgroundColor: 'rgba(6, 18, 33, 0.94)', borderRadius: 18, paddingHorizontal: 28, paddingVertical: 20 },
    // Continua a instrução iniciada nas linhas anteriores: restTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    restTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: restTime: { color: '#00E88F', fontSize: 36, fontWeight: '800', marginTop: 5 },
    restTime: { color: '#00E88F', fontSize: 36, fontWeight: '800', marginTop: 5 },
    // Continua a instrução iniciada nas linhas anteriores: bottomArea: { gap: 10 },
    bottomArea: { gap: 10 },
    // Continua a instrução iniciada nas linhas anteriores: positionCard: { backgroundColor: 'rgba(6, 18, 33, 0.82)', borderRadius: 12, padding: 10 },
    positionCard: { backgroundColor: 'rgba(6, 18, 33, 0.82)', borderRadius: 12, padding: 10 },
    // Continua a instrução iniciada nas linhas anteriores: positionTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    positionTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: positionHint: { color: '#B8C7D9', fontSize: 12, marginTop: 3 },
    positionHint: { color: '#B8C7D9', fontSize: 12, marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: positionOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 9 },
    positionOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 9 },
    // Continua a instrução iniciada nas linhas anteriores: positionOption: { borderColor: '#8FA3BA', borderRadius: 16, borderWidth: 1, paddingHorizontal: 10, paddingVert
    positionOption: { borderColor: '#8FA3BA', borderRadius: 16, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 7 },
    // Continua a instrução iniciada nas linhas anteriores: positionOptionSelected: { backgroundColor: '#146BE8', borderColor: '#146BE8' },
    positionOptionSelected: { backgroundColor: '#146BE8', borderColor: '#146BE8' },
    // Continua a instrução iniciada nas linhas anteriores: positionOptionText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    positionOptionText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: bottomActions: { flexDirection: 'row', gap: 10 },
    bottomActions: { flexDirection: 'row', gap: 10 },
    // Continua a instrução iniciada nas linhas anteriores: cameraButton: { alignItems: 'center', backgroundColor: 'rgba(6, 18, 33, 0.82)', borderColor: '#00E88F', border
    cameraButton: { alignItems: 'center', backgroundColor: 'rgba(6, 18, 33, 0.82)', borderColor: '#00E88F', borderRadius: 22, borderWidth: 1, flex: 1, flexDirection: 'row', gap: 6, justifyContent: 'center', minHeight: 44, paddingHorizontal: 10, paddingVertical: 9 },
    // Continua a instrução iniciada nas linhas anteriores: cameraButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    cameraButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: fallback: { alignItems: 'center', backgroundColor: '#F6FAFD', flex: 1, justifyContent: 'center', padding: 28 }
    fallback: { alignItems: 'center', backgroundColor: '#F6FAFD', flex: 1, justifyContent: 'center', padding: 28 },
    // Continua a instrução iniciada nas linhas anteriores: fallbackTitle: { color: '#10264A', fontSize: 21, fontWeight: '800', marginTop: 16, textAlign: 'center' },
    fallbackTitle: { color: '#10264A', fontSize: 21, fontWeight: '800', marginTop: 16, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: fallbackText: { color: '#52637C', fontSize: 15, lineHeight: 22, marginBottom: 10, marginTop: 8, textAlign: 'ce
    fallbackText: { color: '#52637C', fontSize: 15, lineHeight: 22, marginBottom: 10, marginTop: 8, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: primaryButton: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: '#146BE8', borderRadius: 10, jus
    primaryButton: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: '#146BE8', borderRadius: 10, justifyContent: 'center', marginTop: 18, minHeight: 50, paddingHorizontal: 16 },
    // Continua a instrução iniciada nas linhas anteriores: primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800', textAlign: 'center' },
    primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800', textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: secondaryButton: { alignItems: 'center', marginTop: 10, padding: 12 },
    secondaryButton: { alignItems: 'center', marginTop: 10, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: secondaryButtonText: { color: '#146BE8', fontSize: 14, fontWeight: '700', textAlign: 'center' },
    secondaryButtonText: { color: '#146BE8', fontSize: 14, fontWeight: '700', textAlign: 'center' },
// Fecha a estrutura aberta nas linhas anteriores.
});
