// Importa os módulos ou valores indicados: import { Text, TextInput } from '../AccessibleText';
import { Text, TextInput } from '../AccessibleText';
// Importa os ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import * as ImagePicker from 'expo-image-picker';
import * as ImagePicker from 'expo-image-picker';
// Importa o React e o hook de estado local useState.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
// Importa componentes visuais do React Native para renderização do formulário e folha modal.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: Switch,
    Switch,
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: deleteExerciseTutorial,
    deleteExerciseTutorial,
    // Continua a instrução iniciada nas linhas anteriores: listExercisePoints,
    listExercisePoints,
    // Continua a instrução iniciada nas linhas anteriores: uploadExerciseTutorial,
    uploadExerciseTutorial,
// Continua a instrução iniciada nas linhas anteriores: } from '../../services/fisioterapeuta/exercicios';
} from '../../services/fisioterapeuta/exercicios';
// Importa os módulos ou valores indicados: import VideoTutorial from '../VideoTutorial/VideoTutorial';
import VideoTutorial from '../VideoTutorial/VideoTutorial';
// Importa os módulos ou valores indicados: import { NOMES_POSICOES, POSICOES, prepararConfiguracao } from '../../services/vision';
import { NOMES_POSICOES, POSICOES, prepararConfiguracao } from '../../services/vision';
// Importa os módulos ou valores indicados: import { numeroAngular } from '../../services/vision/numeros';
import { numeroAngular } from '../../services/vision/numeros';

// Modelo inicial padrão para a criação de um novo exercício fisioterapêutico.
// Declara ou atualiza os dados usados por este trecho: const EMPTY_EXERCISE = {
const EMPTY_EXERCISE = {
    // Continua a instrução iniciada nas linhas anteriores: name: '',
    name: '',
    // Continua a instrução iniciada nas linhas anteriores: observationPoint: '',
    observationPoint: '',
    // Continua a instrução iniciada nas linhas anteriores: type: '',
    type: '',
    // Continua a instrução iniciada nas linhas anteriores: initialAngle: '',
    initialAngle: '',
    // Continua a instrução iniciada nas linhas anteriores: angle: '',
    angle: '',
    // Continua a instrução iniciada nas linhas anteriores: tolerance: '15',
    tolerance: '15',
    // Continua a instrução iniciada nas linhas anteriores: duration: '',
    duration: '',
    // Continua a instrução iniciada nas linhas anteriores: series: '',
    series: '',
    // Continua a instrução iniciada nas linhas anteriores: repetitions: '',
    repetitions: '',
    // Continua a instrução iniciada nas linhas anteriores: description: '',
    description: '',
    // Continua a instrução iniciada nas linhas anteriores: active: true,
    active: true,
// Fecha a estrutura aberta nas linhas anteriores.
};

// Lista de articulações anatômicas disponíveis para seleção no formulário.
// Lista de tipos de exercícios disponíveis no catálogo.
// Declara ou atualiza os dados usados por este trecho: const TYPE_OPTIONS = ['Mobilidade', 'Fortalecimento', 'Alongamento', 'Equilíbrio'];
const TYPE_OPTIONS = ['Mobilidade', 'Fortalecimento', 'Alongamento', 'Equilíbrio'];

// Alterna ciclicamente entre as opções disponíveis de um array ao tocar no campo de seleção.
// Define uma função para agrupar este comportamento: function nextOption(options, currentValue) {
function nextOption(options, currentValue) {
    // Declara ou atualiza os dados usados por este trecho: const currentIndex = options.indexOf(currentValue);
    const currentIndex = options.indexOf(currentValue);
    // Devolve o resultado desta função: return options[(currentIndex + 1) % options.length];
    return options[(currentIndex + 1) % options.length];
// Fecha a estrutura aberta nas linhas anteriores.
}

// Inicializa o formulário aplicando valores padrão coerentes dependendo se é criação ou edição.
// Define uma função para agrupar este comportamento: function getInitialForm(exercise, isEditing) {
function getInitialForm(exercise, isEditing) {
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: ...EMPTY_EXERCISE,
        ...EMPTY_EXERCISE,
        // Continua a instrução iniciada nas linhas anteriores: ...exercise,
        ...exercise,
        // Continua a instrução iniciada nas linhas anteriores: parametrosVisao: { ...(exercise?.parametrosVisao || exercise?.parametros_visao || {}) },
        parametrosVisao: { ...(exercise?.parametrosVisao || exercise?.parametros_visao || {}) },
        // Continua a instrução iniciada nas linhas anteriores: observationPoint: exercise?.observationPoint || '',
        observationPoint: exercise?.observationPoint || '',
        // Continua a instrução iniciada nas linhas anteriores: duration: exercise?.duration || (isEditing ? '5 min' : ''),
        duration: exercise?.duration || (isEditing ? '5 min' : ''),
        // Continua a instrução iniciada nas linhas anteriores: angle: exercise?.angle || (isEditing ? '180° ± 5°' : ''),
        angle: exercise?.angle || (isEditing ? '180° ± 5°' : ''),
        // Continua a instrução iniciada nas linhas anteriores: description: exercise?.description || (
        description: exercise?.description || (
            // Continua a instrução iniciada nas linhas anteriores: isEditing
            isEditing
                // Continua a instrução iniciada nas linhas anteriores: ? 'Mantenha a coluna alinhada e estenda o joelho lentamente, respeitando o limite do movimento.'
                ? 'Mantenha a coluna alinhada e estenda o joelho lentamente, respeitando o limite do movimento.'
                // Continua a instrução iniciada nas linhas anteriores: : ''
                : ''
        // Fecha a estrutura aberta nas linhas anteriores.
        ),
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente central para criar e editar exercícios fisioterapêuticos no Mova.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function ExercicioForm({ navigation, exercise, onDelete, onSubmit, title }) {
export default function ExercicioForm({ navigation, exercise, onDelete, onSubmit, title }) {
    // Identifica se estamos editando um exercício existente.
    // Declara ou atualiza os dados usados por este trecho: const isEditing = Boolean(exercise?.id);
    const isEditing = Boolean(exercise?.id);
    // Estado unificado que armazena os valores digitados no formulário.
    // Declara ou atualiza os dados usados por este trecho: const [form, setForm] = useState(() => getInitialForm(exercise, isEditing));
    const [form, setForm] = useState(() => getInitialForm(exercise, isEditing));
    // Controla o estado de envio para bloquear cliques concorrentes.
    // Declara ou atualiza os dados usados por este trecho: const [isSaving, setIsSaving] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [pontos, setPontos] = useState([]);
    const [pontos, setPontos] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [videoSelecionado, setVideoSelecionado] = useState(null);
    const [videoSelecionado, setVideoSelecionado] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [removerVideo, setRemoverVideo] = useState(false);
    const [removerVideo, setRemoverVideo] = useState(false);

    // Continua a instrução iniciada nas linhas anteriores: React.useEffect(() => {
    React.useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let ativo = true;
        let ativo = true;

        // Continua a instrução iniciada nas linhas anteriores: listExercisePoints()
        listExercisePoints()
            // Continua a instrução iniciada nas linhas anteriores: .then((pontosDaApi) => {
            .then((pontosDaApi) => {
                // Controla este caminho condicional: if (ativo) setPontos(pontosDaApi);
                if (ativo) setPontos(pontosDaApi);
            // Fecha a estrutura aberta nas linhas anteriores.
            })
            // Continua a instrução iniciada nas linhas anteriores: .catch(() => {
            .catch(() => {
                // Controla este caminho condicional: if (ativo) setPontos([]);
                if (ativo) setPontos([]);
            // Fecha a estrutura aberta nas linhas anteriores.
            });

        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: ativo = false;
            ativo = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const pointOptions = pontos
    const pointOptions = pontos
        // Continua a instrução iniciada nas linhas anteriores: .map((ponto) => String(ponto.id_pontos ?? ponto.id_ponto ?? ponto.id ?? ''))
        .map((ponto) => String(ponto.id_pontos ?? ponto.id_ponto ?? ponto.id ?? ''))
        // Continua a instrução iniciada nas linhas anteriores: .filter(Boolean);
        .filter(Boolean);

    // Declara ou atualiza os dados usados por este trecho: const pointLabel = pontos.find(
    const pointLabel = pontos.find(
        // Abre ou continua uma estrutura de dados ou chamada: (ponto) => String(ponto.id_pontos ?? ponto.id_ponto ?? ponto.id) === String(form.observationPoint),
        (ponto) => String(ponto.id_pontos ?? ponto.id_ponto ?? ponto.id) === String(form.observationPoint),
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Declara ou atualiza os dados usados por este trecho: const pointDisplayValue = pointLabel
    const pointDisplayValue = pointLabel
        // Continua a instrução iniciada nas linhas anteriores: ? String(pointLabel.nome || pointLabel.numero || pointLabel.id_pontos)
        ? String(pointLabel.nome || pointLabel.numero || pointLabel.id_pontos)
        // Continua a instrução iniciada nas linhas anteriores: : form.observationPoint;
        : form.observationPoint;

    // Atualiza um campo específico no estado do exercício.
    // Declara ou atualiza os dados usados por este trecho: const updateField = (field, value) => {
    const updateField = (field, value) => {
        // Continua a instrução iniciada nas linhas anteriores: setForm((currentForm) => ({ ...currentForm, [field]: value }));
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Submete o formulário chamando a função de persistência recebida via props.
    // Declara ou atualiza os dados usados por este trecho: const handleSubmit = async () => {
    const handleSubmit = async () => {
        // Controla este caminho condicional: if (isSaving) return;
        if (isSaving) return;

        // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
        setIsSaving(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const parametrosVisao = Object.fromEntries(Object.entries(form.parametrosVisao || {}).filter(([, valor])
            const parametrosVisao = Object.fromEntries(Object.entries(form.parametrosVisao || {}).filter(([, valor]) => valor !== '').map(([chave, valor]) => {
                // Declara ou atualiza os dados usados por este trecho: const numerico = ['visibilidade_minima', 'confirmacao_ms', 'permanencia_ms', 'compensacao_ms', 'amplitude
                const numerico = ['visibilidade_minima', 'confirmacao_ms', 'permanencia_ms', 'compensacao_ms', 'amplitude_minima', 'velocidade_minima', 'velocidade_maxima', 'tempo_minimo', 'tempo_maximo'].includes(chave);
                // Devolve o resultado desta função: return [chave, numerico ? Number(String(valor).replace(',', '.')) : valor];
                return [chave, numerico ? Number(String(valor).replace(',', '.')) : valor];
            // Fecha a estrutura aberta nas linhas anteriores.
            }));
            // Controla este caminho condicional: if (Object.keys(parametrosVisao).length) prepararConfiguracao({
            if (Object.keys(parametrosVisao).length) prepararConfiguracao({
                // Continua a instrução iniciada nas linhas anteriores: numero_articulacao: pointLabel?.numero ?? exercise?.numeroArticulacao,
                numero_articulacao: pointLabel?.numero ?? exercise?.numeroArticulacao,
                // Continua a instrução iniciada nas linhas anteriores: angulo_inicial: numeroAngular(form.initialAngle, NaN), angulo_final: numeroAngular(form.angle, NaN),
                angulo_inicial: numeroAngular(form.initialAngle, NaN), angulo_final: numeroAngular(form.angle, NaN),
                // Continua a instrução iniciada nas linhas anteriores: tolerancia: numeroAngular(form.tolerance, NaN), series: Number(form.series) || 1,
                tolerancia: numeroAngular(form.tolerance, NaN), series: Number(form.series) || 1,
                // Continua a instrução iniciada nas linhas anteriores: repeticoes: Number(form.repetitions) || 1, parametros_visao: parametrosVisao,
                repeticoes: Number(form.repetitions) || 1, parametros_visao: parametrosVisao,
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Declara ou atualiza os dados usados por este trecho: const resposta = await onSubmit({ ...form, parametrosVisao });
            const resposta = await onSubmit({ ...form, parametrosVisao });
            // Declara ou atualiza os dados usados por este trecho: const idExercicio = exercise?.id || resposta?.id_exercicio;
            const idExercicio = exercise?.id || resposta?.id_exercicio;
            // Controla este caminho condicional: if (videoSelecionado) {
            if (videoSelecionado) {
                // Controla este caminho condicional: if (!idExercicio) throw new Error('O exercício foi salvo, mas não foi possível identificar o cadastro par
                if (!idExercicio) throw new Error('O exercício foi salvo, mas não foi possível identificar o cadastro para enviar o vídeo.');
                // Aguarda a conclusão da operação assíncrona: await uploadExerciseTutorial(idExercicio, videoSelecionado.uri);
                await uploadExerciseTutorial(idExercicio, videoSelecionado.uri);
            // Continua a instrução iniciada nas linhas anteriores: } else if (removerVideo && idExercicio) {
            } else if (removerVideo && idExercicio) {
                // Aguarda a conclusão da operação assíncrona: await deleteExerciseTutorial(idExercicio);
                await deleteExerciseTutorial(idExercicio);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'Sucesso',
                'Sucesso',
                // Continua a instrução iniciada nas linhas anteriores: isEditing ? 'Exercício atualizado com sucesso.' : 'Exercício cadastrado com sucesso.',
                isEditing ? 'Exercício atualizado com sucesso.' : 'Exercício cadastrado com sucesso.',
                // Abre ou continua uma estrutura de dados ou chamada: [{ text: 'OK', onPress: () => navigation.goBack() }],
                [{ text: 'OK', onPress: () => navigation.goBack() }],
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível salvar', error.message);
            Alert.alert('Não foi possível salvar', error.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setIsSaving(false);
            setIsSaving(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const selecionarVideo = async () => {
    const selecionarVideo = async () => {
        // Declara ou atualiza os dados usados por este trecho: const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
        // Controla este caminho condicional: if (!permissao.granted) {
        if (!permissao.granted) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Permissão necessária', 'Permita o acesso aos vídeos para escolher uma demonstração do exercício.'
            Alert.alert('Permissão necessária', 'Permita o acesso aos vídeos para escolher uma demonstração do exercício.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Declara ou atualiza os dados usados por este trecho: const resultado = await ImagePicker.launchImageLibraryAsync({
        const resultado = await ImagePicker.launchImageLibraryAsync({
            // Continua a instrução iniciada nas linhas anteriores: mediaTypes: ['videos'],
            mediaTypes: ['videos'],
            // Continua a instrução iniciada nas linhas anteriores: quality: 0.8,
            quality: 0.8,
            // Continua a instrução iniciada nas linhas anteriores: videoMaxDuration: 120,
            videoMaxDuration: 120,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Declara ou atualiza os dados usados por este trecho: const arquivo = resultado.assets?.[0];
        const arquivo = resultado.assets?.[0];
        // Controla este caminho condicional: if (resultado.canceled || !arquivo) return;
        if (resultado.canceled || !arquivo) return;
        // Controla este caminho condicional: if (arquivo.fileSize && arquivo.fileSize > 100 * 1024 * 1024) {
        if (arquivo.fileSize && arquivo.fileSize > 100 * 1024 * 1024) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Vídeo muito grande', 'Escolha um vídeo de até 100 MB.');
            Alert.alert('Vídeo muito grande', 'Escolha um vídeo de até 100 MB.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: setVideoSelecionado(arquivo);
        setVideoSelecionado(arquivo);
        // Continua a instrução iniciada nas linhas anteriores: setRemoverVideo(false);
        setRemoverVideo(false);
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Declara ou atualiza os dados usados por este trecho: const removerVideoSelecionado = () => {
    const removerVideoSelecionado = () => {
        // Continua a instrução iniciada nas linhas anteriores: setVideoSelecionado(null);
        setVideoSelecionado(null);
        // Continua a instrução iniciada nas linhas anteriores: setRemoverVideo(Boolean(exercise?.videoAvailable));
        setRemoverVideo(Boolean(exercise?.videoAvailable));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Abre alerta nativo de confirmação antes de excluir o exercício do catálogo.
    // Declara ou atualiza os dados usados por este trecho: const handleDelete = () => {
    const handleDelete = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: 'Excluir exercício?',
            'Excluir exercício?',
            // Continua a instrução iniciada nas linhas anteriores: 'Esta ação remove o exercício do catálogo.',
            'Esta ação remove o exercício do catálogo.',
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: 'Excluir',
                    text: 'Excluir',
                    // Continua a instrução iniciada nas linhas anteriores: style: 'destructive',
                    style: 'destructive',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                    onPress: async () => {
                        // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
                        setIsSaving(true);
                        // Organiza o tratamento de erros neste trecho: try {
                        try {
                            // Aguarda a conclusão da operação assíncrona: await onDelete(exercise.id);
                            await onDelete(exercise.id);
                            // Continua a instrução iniciada nas linhas anteriores: navigation.goBack();
                            navigation.goBack();
                        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                        } catch (error) {
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível excluir', error.message);
                            Alert.alert('Não foi possível excluir', error.message);
                        // Continua a instrução iniciada nas linhas anteriores: } finally {
                        } finally {
                            // Continua a instrução iniciada nas linhas anteriores: setIsSaving(false);
                            setIsSaving(false);
                        // Fecha a estrutura aberta nas linhas anteriores.
                        }
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            ],
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Agrupa os campos de entrada reutilizados tanto na tela quanto no modal de edição.
    // Declara ou atualiza os dados usados por este trecho: const fields = (
    const fields = (
        // Insere este elemento na interface: <ExerciseFields
        <ExerciseFields
            form={form}
            isEditing={isEditing}
            updateField={updateField}
            pointOptions={pointOptions}
            pointDisplayValue={pointDisplayValue}
            pointNumber={pointLabel?.numero ?? exercise?.numeroArticulacao}
            exercise={exercise}
            onRemoveVideo={removerVideoSelecionado}
            onSelectVideo={selecionarVideo}
            removeVideo={removerVideo}
            selectedVideo={videoSelecionado}
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Se estiver em modo de edição, renderiza a folha modal (bottom sheet).
    // Controla este caminho condicional: if (isEditing) {
    if (isEditing) {
        // Devolve o resultado desta função: return (
        return (
            // Insere este elemento na interface: <EditExerciseSheet
            <EditExerciseSheet
                fields={fields}
                isSaving={isSaving}
                onClose={() => navigation.goBack()}
                onDelete={handleDelete}
                onSave={handleSubmit}
                title={title}
            />
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Se for um novo cadastro, renderiza a tela completa padrão.
    // Devolve o resultado desta função: return (
    return (
        // Insere este elemento na interface: <CreateExerciseScreen
        <CreateExerciseScreen
            fields={fields}
            isSaving={isSaving}
            onBack={() => navigation.goBack()}
            onSubmit={handleSubmit}
            title={title}
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente que contém todos os campos interativos do exercício.
// Define uma função para agrupar este comportamento: function ExerciseFields({
function ExerciseFields({
    // Continua a instrução iniciada nas linhas anteriores: exercise,
    exercise,
    // Continua a instrução iniciada nas linhas anteriores: form,
    form,
    // Continua a instrução iniciada nas linhas anteriores: isEditing,
    isEditing,
    // Continua a instrução iniciada nas linhas anteriores: onRemoveVideo,
    onRemoveVideo,
    // Continua a instrução iniciada nas linhas anteriores: onSelectVideo,
    onSelectVideo,
    // Continua a instrução iniciada nas linhas anteriores: pointDisplayValue,
    pointDisplayValue,
    // Continua a instrução iniciada nas linhas anteriores: pointOptions,
    pointOptions,
    // Continua a instrução iniciada nas linhas anteriores: pointNumber,
    pointNumber,
    // Continua a instrução iniciada nas linhas anteriores: removeVideo,
    removeVideo,
    // Continua a instrução iniciada nas linhas anteriores: selectedVideo,
    selectedVideo,
    // Continua a instrução iniciada nas linhas anteriores: updateField,
    updateField,
// Continua a instrução iniciada nas linhas anteriores: }) {
}) {
    // Declara ou atualiza os dados usados por este trecho: const videoDisponivel = Boolean(selectedVideo || (exercise?.videoAvailable && !removeVideo));
    const videoDisponivel = Boolean(selectedVideo || (exercise?.videoAvailable && !removeVideo));
    // Devolve o resultado desta função: return (
    return (
        <>
            <Text style={styles.sectionTitle}>Informações do exercício</Text>

            {/* Campo para o nome do exercício fisioterapêutico. */}
            <FormInput
                label="Nome do exercício"
                onChangeText={(value) => updateField('name', value)}
                placeholder="Ex.: Extensão de joelho"
                value={form.name}
            />

            {/* Seletor rápido de articulação anatômica alvo do movimento. */}
            <SelectField
                label="Ponto de observação"
                onPress={() => updateField(
                    'observationPoint',
                    nextOption(pointOptions, form.observationPoint),
                )}
                placeholder={pointOptions.length ? 'Selecionar ponto' : 'Nenhum ponto cadastrado'}
                value={pointDisplayValue}
            />

            {/* Seletor de categoria do exercício exibido no cadastro inicial. */}
            {!isEditing ? (
                // Insere este elemento na interface: <SelectField
                <SelectField
                    label="Tipo de exercício"
                    onPress={() => updateField('type', nextOption(TYPE_OPTIONS, form.type))}
                    placeholder="Selecionar tipo"
                    value={form.type}
                />
            ) : null}

            {/* Faixa angular usada para orientar e validar o movimento pela câmera. */}
            <View style={styles.fieldRow}>
                <View style={styles.halfField}>
                    <FormInput
                        label="Ângulo inicial"
                        onChangeText={(value) => updateField('initialAngle', value)}
                        placeholder="Ex.: 160°"
                        value={form.initialAngle}
                    />
                </View>
                <View style={styles.halfField}>
                    <FormInput
                        label="Ângulo final"
                        onChangeText={(value) => updateField('angle', value)}
                        placeholder="Ex.: 60°"
                        value={form.angle}
                    />
                </View>
            </View>

            <View style={styles.fieldRow}>
                <View style={styles.halfField}>
                    <FormInput
                        label="Tolerância angular"
                        onChangeText={(value) => updateField('tolerance', value)}
                        placeholder="Ex.: 15°"
                        value={form.tolerance}
                    />
                </View>
                <View style={styles.halfField}>
                    <FormInput
                        icon="clock"
                        label="Tempo estimado"
                        onChangeText={(value) => updateField('duration', value)}
                        placeholder="Ex.: 5 min"
                        value={form.duration}
                    />
                </View>
            </View>

            {/* Linha horizontal para séries e repetições prescritas. */}
            <View style={styles.fieldRow}>
                <View style={styles.halfField}>
                    <FormInput
                        label="Séries"
                        onChangeText={(value) => updateField('series', value)}
                        placeholder="Ex.: 3"
                        value={form.series}
                    />
                </View>
                <View style={styles.halfField}>
                    <FormInput
                        label="Repetições"
                        onChangeText={(value) => updateField('repetitions', value)}
                        placeholder="Ex.: 12"
                        value={form.repetitions}
                    />
                </View>
            </View>

            {/* Caixa de texto expandida para orientações e dicas posturais do paciente. */}
            <Text style={styles.label}>Orientações</Text>
            <TextInput
                multiline
                numberOfLines={4}
                onChangeText={(value) => updateField('description', value)}
                placeholder="Descreva como o paciente deve realizar o exercício..."
                placeholderTextColor="#98A5B7"
                style={styles.textArea}
                textAlignVertical="top"
                value={form.description}
            />

            <VisionRulesFields parametros={form.parametrosVisao || {}} numeroArticulacao={pointNumber} mudar={(parametros) => updateField('parametrosVisao', parametros)} />

            <Text style={[styles.sectionTitle, styles.videoSectionTitle]}>Vídeo demonstrativo</Text>
            <Text style={styles.videoHelp}>
                Mostre a execução correta em um vídeo curto de até 2 minutos e 100 MB.
            </Text>
            {videoDisponivel && (
                // Insere este elemento na interface: <VideoTutorial
                <VideoTutorial
                    caminho={selectedVideo ? null : `/exercicios/${exercise.id}/video-tutorial`}
                    uriLocal={selectedVideo?.uri}
                />
            )}
            <View style={styles.videoActions}>
                <TouchableOpacity onPress={onSelectVideo} style={styles.videoButton}>
                    <Feather color="#146BE8" name="video" size={17} />
                    <Text style={styles.videoButtonText}>
                        {videoDisponivel ? 'Trocar vídeo' : 'Selecionar vídeo'}
                    </Text>
                </TouchableOpacity>
                {videoDisponivel && (
                    <TouchableOpacity onPress={onRemoveVideo} style={[styles.videoButton, styles.videoRemoveButton]}>
                        <Feather color="#B42318" name="trash-2" size={17} />
                        <Text style={styles.videoRemoveText}>Remover</Text>
                    </TouchableOpacity>
                )}
            </View>
            {removeVideo && <Text style={styles.videoRemoved}>O vídeo atual será removido ao salvar.</Text>}

            {/* Card com alternador do status ativo/inativo do exercício no catálogo. */}
            <View style={styles.activeRow}>
                <View>
                    <Text style={styles.activeTitle}>Exercício ativo</Text>
                    <Text style={styles.activeDescription}>
                        {isEditing
                            // Continua a instrução iniciada nas linhas anteriores: ? 'Disponível para os pacientes'
                            ? 'Disponível para os pacientes'
                            : 'Disponível para adicionar aos tratamentos'}
                    </Text>
                </View>
                <Switch
                    ios_backgroundColor="#CDD7E5"
                    onValueChange={(value) => updateField('active', value)}
                    thumbColor="#FFFFFF"
                    trackColor={{ false: '#CDD7E5', true: '#1471E6' }}
                    value={form.active}
                />
            </View>
        </>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de layout de tela cheia para cadastrar novos exercícios.
// Define uma função para agrupar este comportamento: function VisionRulesFields({ parametros, numeroArticulacao, mudar }) {
function VisionRulesFields({ parametros, numeroArticulacao, mudar }) {
    // Declara ou atualiza os dados usados por este trecho: const [aberto, setAberto] = useState(false);
    const [aberto, setAberto] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const alterar = (chave, valor) => {
    const alterar = (chave, valor) => {
        // Declara ou atualiza os dados usados por este trecho: const proximo = { ...parametros };
        const proximo = { ...parametros };
        // Controla este caminho condicional: if (valor === undefined) delete proximo[chave];
        if (valor === undefined) delete proximo[chave];
        // Controla este caminho condicional: else proximo[chave] = valor;
        else proximo[chave] = valor;
        // Continua a instrução iniciada nas linhas anteriores: mudar(proximo);
        mudar(proximo);
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Declara ou atualiza os dados usados por este trecho: const regras = parametros.compensacoes ?? ([13, 14].includes(Number(numeroArticulacao)) ? ['tronco', 'omb
    const regras = parametros.compensacoes ?? ([13, 14].includes(Number(numeroArticulacao)) ? ['tronco', 'ombro_elevado'] : []);
    // Declara ou atualiza os dados usados por este trecho: const escolhas = [
    const escolhas = [
        // Abre ou continua uma estrutura de dados ou chamada: ['lado', 'Lado de análise', [['prescrito', 'Lado do ponto prescrito'], ['auto', 'Escolher lado mais
        ['lado', 'Lado de análise', [['prescrito', 'Lado do ponto prescrito'], ['auto', 'Escolher lado mais visível antes do ciclo']]],
        // Abre ou continua uma estrutura de dados ou chamada: ['plano', 'Vista da câmera', [['livre', 'Livre'], ['frontal', 'De frente'], ['lateral', 'De lado'],
        ['plano', 'Vista da câmera', [['livre', 'Livre'], ['frontal', 'De frente'], ['lateral', 'De lado'], ['transversal', 'Transversal']]],
        // Abre ou continua uma estrutura de dados ou chamada: ['posicao_corporal', 'Posição corporal', Object.values(POSICOES).map(valor => [valor, NOMES_POSICOES
        ['posicao_corporal', 'Posição corporal', Object.values(POSICOES).map(valor => [valor, NOMES_POSICOES[valor]])],
        // Abre ou continua uma estrutura de dados ou chamada: ['enquadramento', 'Enquadramento necessário', [['articulacao', 'Região da articulação'], ['corpo_int
        ['enquadramento', 'Enquadramento necessário', [['articulacao', 'Região da articulação'], ['corpo_inteiro', 'Corpo inteiro']]],
        // Abre ou continua uma estrutura de dados ou chamada: ['modo_angulo', 'Medição do movimento', [['auto', '3D quando disponível'], ['2d', 'Imagem 2D'], ['3d
        ['modo_angulo', 'Medição do movimento', [['auto', '3D quando disponível'], ['2d', 'Imagem 2D'], ['3d', 'Exigir pontos 3D']]],
    // Fecha a estrutura aberta nas linhas anteriores.
    ];
    // Declara ou atualiza os dados usados por este trecho: const campos = [
    const campos = [
        // Abre ou continua uma estrutura de dados ou chamada: ['permanencia_ms', 'Permanência no alvo (ms)', '200'],
        ['permanencia_ms', 'Permanência no alvo (ms)', '200'],
        // Abre ou continua uma estrutura de dados ou chamada: ['confirmacao_ms', 'Confirmação da posição (ms)', '200'],
        ['confirmacao_ms', 'Confirmação da posição (ms)', '200'],
        // Abre ou continua uma estrutura de dados ou chamada: ['compensacao_ms', 'Confirmar erro postural após (ms)', '500'],
        ['compensacao_ms', 'Confirmar erro postural após (ms)', '500'],
        // Abre ou continua uma estrutura de dados ou chamada: ['visibilidade_minima', 'Confiança mínima (0,5 a 0,95)', '0.6'],
        ['visibilidade_minima', 'Confiança mínima (0,5 a 0,95)', '0.6'],
        // Abre ou continua uma estrutura de dados ou chamada: ['amplitude_minima', 'Amplitude mínima (graus)', '20'],
        ['amplitude_minima', 'Amplitude mínima (graus)', '20'],
        // Abre ou continua uma estrutura de dados ou chamada: ['tempo_minimo', 'Tempo mínimo por repetição (s)', 'Opcional'],
        ['tempo_minimo', 'Tempo mínimo por repetição (s)', 'Opcional'],
        // Abre ou continua uma estrutura de dados ou chamada: ['tempo_maximo', 'Tempo máximo por repetição (s)', 'Opcional'],
        ['tempo_maximo', 'Tempo máximo por repetição (s)', 'Opcional'],
        // Abre ou continua uma estrutura de dados ou chamada: ['velocidade_minima', 'Velocidade mínima (graus/s)', 'Opcional'],
        ['velocidade_minima', 'Velocidade mínima (graus/s)', 'Opcional'],
        // Abre ou continua uma estrutura de dados ou chamada: ['velocidade_maxima', 'Velocidade máxima (graus/s)', 'Opcional'],
        ['velocidade_maxima', 'Velocidade máxima (graus/s)', 'Opcional'],
    // Fecha a estrutura aberta nas linhas anteriores.
    ];
    return <View style={styles.visionRules}>
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: aberto }} onPress={() => setAberto(valor => !valor)} style={styles.visionRulesHeader}>
            <Feather name="camera" size={19} color="#146BE8" /><Text style={styles.visionRulesTitle}>Acompanhamento pela câmera</Text><Feather name={aberto ? 'chevron-up' : 'chevron-down'} size={18} color="#146BE8" />
        </TouchableOpacity>
        {aberto && <View style={styles.visionRulesBody}>
            <Text style={styles.visionHelp}>Defina os critérios para este exercício. Ajuste após validar a câmera; a pontuação é auxiliar ao acompanhamento profissional.</Text>
            {escolhas.map(([chave, titulo, opcoes]) => {
                // Declara ou atualiza os dados usados por este trecho: const atual = parametros[chave] ?? opcoes[0][0];
                const atual = parametros[chave] ?? opcoes[0][0];
                // Devolve o resultado desta função: return <SelectField key={chave} label={titulo} value={opcoes.find(([valor]) => valor === atual)?.[1] || a
                return <SelectField key={chave} label={titulo} value={opcoes.find(([valor]) => valor === atual)?.[1] || atual} onPress={() => {
                    const novo = nextOption(opcoes.map(([valor]) => valor), atual);
                    alterar(chave, novo === 'prescrito' ? undefined : novo);
                }} />;
            })}
            <Text style={styles.label}>Compensações a acompanhar</Text>
            <Text style={styles.visionHelp}>Joelhos e simetria exigem vista frontal; o apoio do calcanhar exige os pés visíveis. Critérios sem visibilidade não recebem nota.</Text>
            {[
                // Abre ou continua uma estrutura de dados ou chamada: ['tronco', 'Inclinação do tronco'], ['ombro_elevado', 'Elevação do ombro'],
                ['tronco', 'Inclinação do tronco'], ['ombro_elevado', 'Elevação do ombro'],
                // Abre ou continua uma estrutura de dados ou chamada: ['cotovelo_afastado', 'Cotovelo afastado do corpo'], ['joelho_medial', 'Joelho para dentro'],
                ['cotovelo_afastado', 'Cotovelo afastado do corpo'], ['joelho_medial', 'Joelho para dentro'],
                // Abre ou continua uma estrutura de dados ou chamada: ['simetria', 'Assimetria dos joelhos'], ['calcanhar', 'Elevação do calcanhar'],
                ['simetria', 'Assimetria dos joelhos'], ['calcanhar', 'Elevação do calcanhar'],
            ].map(([chave, titulo]) => <View key={chave} style={styles.visionSwitchRow}><Text style={styles.visionSwitchText}>{titulo}</Text><Switch accessibilityLabel={titulo} value={regras.includes(chave)} onValueChange={(ativo) => alterar('compensacoes', ativo ? [...regras, chave] : regras.filter(regra => regra !== chave))} /></View>)}
            {campos.map(([chave, titulo, padrao]) => <FormInput key={chave} label={titulo} keyboardType="decimal-pad" placeholder={padrao} value={String(parametros[chave] ?? '')} onChangeText={valor => alterar(chave, valor)} />)}
            <View style={styles.visionSwitchRow}><Text style={styles.visionSwitchText}>Permitir amplitude confortável na calibração</Text><Switch accessibilityLabel="Autorizar amplitude adaptada" value={parametros.permitir_amplitude_adaptada === true} onValueChange={ativo => alterar('permitir_amplitude_adaptada', ativo)} /></View>
            <Text style={styles.visionHelp}>Desativado: mantém o alvo prescrito. Ative apenas quando a adaptação fizer parte da orientação; a amplitude medida nunca ampliará o limite prescrito.</Text>
        </View>}
    </View>;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function CreateExerciseScreen({ fields, isSaving, onBack, onSubmit, title }) {
function CreateExerciseScreen({ fields, isSaving, onBack, onSubmit, title }) {
    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.createScreen} edges={['top']}>
            <View style={styles.createHeader}>
                <TouchableOpacity accessibilityLabel="Voltar" onPress={onBack} style={styles.backButton}>
                    <Feather name="arrow-left" size={23} color="#1268E8" />
                </TouchableOpacity>
                <Text style={styles.createTitle}>{title}</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                contentContainerStyle={styles.createContent}
                showsVerticalScrollIndicator={false}
            >
                {fields}
                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={isSaving}
                    onPress={onSubmit}
                    style={styles.createButton}
                >
                    {isSaving ? (
                        // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                        <ActivityIndicator color="#FFFFFF" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                    ) : (
                        <>
                            <Feather name="plus" size={18} color="#FFFFFF" />
                            <Text style={styles.createButtonText}>Cadastrar exercício</Text>
                        </>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente de folha modal (bottom sheet) com 92% de altura para edição de exercícios.
// Define uma função para agrupar este comportamento: function EditExerciseSheet({ fields, isSaving, onClose, onDelete, onSave, title }) {
function EditExerciseSheet({ fields, isSaving, onClose, onDelete, onSave, title }) {
    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.editOverlay} edges={['top', 'bottom']}>
            <View style={styles.sheet}>
                <View style={styles.sheetHandle} />
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>{title}</Text>
                    <TouchableOpacity
                        accessibilityLabel="Fechar edição"
                        onPress={onClose}
                        style={styles.closeButton}
                    >
                        <Feather name="x" size={20} color="#334155" />
                    </TouchableOpacity>
                </View>
                <View style={styles.sheetDivider} />

                <ScrollView
                    contentContainerStyle={styles.sheetContent}
                    showsVerticalScrollIndicator={false}
                >
                    {fields}
                </ScrollView>

                <View style={styles.editActions}>
                    <TouchableOpacity
                        disabled={isSaving}
                        onPress={onDelete}
                        style={styles.deleteButton}
                    >
                        <Feather name="trash-2" size={16} color="#D92D20" />
                    </TouchableOpacity>
                    <TouchableOpacity disabled={isSaving} onPress={onClose} style={styles.cancelButton}>
                        <Text style={styles.cancelText}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity disabled={isSaving} onPress={onSave} style={styles.saveButton}>
                        {isSaving ? (
                            // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                            <ActivityIndicator color="#FFFFFF" />
                        // Continua a instrução iniciada nas linhas anteriores: ) : (
                        ) : (
                            <>
                                <Feather name="check" size={16} color="#FFFFFF" />
                                <Text style={styles.saveText}>Salvar alterações</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente auxiliar para entrada de texto com rótulo e ícone opcional.
// Define uma função para agrupar este comportamento: function FormInput({ icon, label, ...inputProps }) {
function FormInput({ icon, label, ...inputProps }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputWrapper}>
                {icon ? (
                    // Insere este elemento na interface: <Feather name={icon} size={16} color="#64748B" style={styles.inputIcon} />
                    <Feather name={icon} size={16} color="#64748B" style={styles.inputIcon} />
                ) : null}
                <TextInput
                    placeholderTextColor="#98A5B7"
                    style={[styles.input, icon && styles.inputWithIcon]}
                    {...inputProps}
                    value={inputProps.value == null ? '' : String(inputProps.value)}
                />
            </View>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente auxiliar que simula um campo select tocável para alternar opções pré-definidas.
// Define uma função para agrupar este comportamento: function SelectField({ label, onPress, placeholder, value }) {
function SelectField({ label, onPress, placeholder, value }) {
    // Devolve o resultado desta função: return (
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.selectControl}>
                <Text style={[styles.selectText, !value && styles.selectPlaceholder]}>
                    {value || placeholder}
                </Text>
                <Feather name="chevron-down" size={18} color="#64748B" />
            </TouchableOpacity>
        </View>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Folha de estilos completa com sistema de design e dimensões ergonômicas.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: visionRules: { backgroundColor: '#EFF6FF', borderColor: '#C8DDF6', borderRadius: 12, borderWidth: 1, marginTop
    visionRules: { backgroundColor: '#EFF6FF', borderColor: '#C8DDF6', borderRadius: 12, borderWidth: 1, marginTop: 16 },
    // Continua a instrução iniciada nas linhas anteriores: visionRulesHeader: { alignItems: 'center', flexDirection: 'row', gap: 8, padding: 13 },
    visionRulesHeader: { alignItems: 'center', flexDirection: 'row', gap: 8, padding: 13 },
    // Continua a instrução iniciada nas linhas anteriores: visionRulesTitle: { color: '#10264A', flex: 1, fontSize: 14, fontWeight: '700' },
    visionRulesTitle: { color: '#10264A', flex: 1, fontSize: 14, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: visionRulesBody: { padding: 13, paddingTop: 0 },
    visionRulesBody: { padding: 13, paddingTop: 0 },
    // Continua a instrução iniciada nas linhas anteriores: visionHelp: { color: '#52637C', fontSize: 12, lineHeight: 18, marginBottom: 12 },
    visionHelp: { color: '#52637C', fontSize: 12, lineHeight: 18, marginBottom: 12 },
    // Continua a instrução iniciada nas linhas anteriores: visionSwitchRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginBottom: 10 },
    visionSwitchRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: visionSwitchText: { color: '#1E293B', flex: 1, fontSize: 13 },
    visionSwitchText: { color: '#1E293B', flex: 1, fontSize: 13 },
    // Continua a instrução iniciada nas linhas anteriores: createScreen: {
    createScreen: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F5F9FD',
        backgroundColor: '#F5F9FD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: createHeader: {
    createHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomColor: '#DDE6F0',
        borderBottomColor: '#DDE6F0',
        // Continua a instrução iniciada nas linhas anteriores: borderBottomWidth: 1,
        borderBottomWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: backButton: {
    backButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: createTitle: {
    createTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 18,
        fontSize: 18,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerSpacer: {
    headerSpacer: {
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: createContent: {
    createContent: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 24,
        paddingBottom: 24,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 18,
        paddingHorizontal: 18,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 16,
        paddingTop: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sectionTitle: {
    sectionTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 16,
        fontSize: 16,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldGroup: {
    fieldGroup: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 14,
        marginBottom: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1E293B',
        color: '#1E293B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 6,
        marginBottom: 6,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldRow: {
    fieldRow: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 12,
        gap: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: halfField: {
    halfField: {
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: inputWrapper: {
    inputWrapper: {
        // Continua a instrução iniciada nas linhas anteriores: position: 'relative',
        position: 'relative',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: input: {
    input: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: color: '#1E293B',
        color: '#1E293B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: inputWithIcon: {
    inputWithIcon: {
        // Continua a instrução iniciada nas linhas anteriores: paddingLeft: 38,
        paddingLeft: 38,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: inputIcon: {
    inputIcon: {
        // Continua a instrução iniciada nas linhas anteriores: left: 12,
        left: 12,
        // Continua a instrução iniciada nas linhas anteriores: position: 'absolute',
        position: 'absolute',
        // Continua a instrução iniciada nas linhas anteriores: top: 15,
        top: 15,
        // Continua a instrução iniciada nas linhas anteriores: zIndex: 1,
        zIndex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: selectControl: {
    selectControl: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 12,
        paddingHorizontal: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: selectText: {
    selectText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#1E293B',
        color: '#1E293B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: selectPlaceholder: {
    selectPlaceholder: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#94A3B8',
        color: '#94A3B8',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: textArea: {
    textArea: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: color: '#1E293B',
        color: '#1E293B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: 96,
        height: 96,
        // Continua a instrução iniciada nas linhas anteriores: padding: 12,
        padding: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoHelp: {
    videoHelp: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: lineHeight: 18,
        lineHeight: 18,
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 10,
        marginBottom: 10,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: -10,
        marginTop: -10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoSectionTitle: { marginTop: 20 },
    videoSectionTitle: { marginTop: 20 },
    // Continua a instrução iniciada nas linhas anteriores: videoActions: {
    videoActions: {
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: flexWrap: 'wrap',
        flexWrap: 'wrap',
        // Continua a instrução iniciada nas linhas anteriores: gap: 9,
        gap: 9,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 10,
        marginTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoButton: {
    videoButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EEF5FF',
        backgroundColor: '#EEF5FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#BFD7F6',
        borderColor: '#BFD7F6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 10,
        borderRadius: 10,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 7,
        gap: 7,
        // Continua a instrução iniciada nas linhas anteriores: minHeight: 42,
        minHeight: 42,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 13,
        paddingHorizontal: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: videoButtonText: { color: '#146BE8', fontSize: 13, fontWeight: '700' },
    videoButtonText: { color: '#146BE8', fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: videoRemoveButton: { backgroundColor: '#FFF4F3', borderColor: '#F3C2BE' },
    videoRemoveButton: { backgroundColor: '#FFF4F3', borderColor: '#F3C2BE' },
    // Continua a instrução iniciada nas linhas anteriores: videoRemoveText: { color: '#B42318', fontSize: 13, fontWeight: '700' },
    videoRemoveText: { color: '#B42318', fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: videoRemoved: { color: '#B42318', fontSize: 12, marginTop: 8 },
    videoRemoved: { color: '#B42318', fontSize: 12, marginTop: 8 },
    // Continua a instrução iniciada nas linhas anteriores: activeRow: {
    activeRow: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#E2E8F0',
        borderColor: '#E2E8F0',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 14,
        marginTop: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
        // Continua a instrução iniciada nas linhas anteriores: paddingVertical: 12,
        paddingVertical: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: activeTitle: {
    activeTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: activeDescription: {
    activeDescription: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 3,
        marginTop: 3,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: createButton: {
    createButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 18,
        marginTop: 18,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: createButtonText: {
    createButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: editOverlay: {
    editOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'flex-end',
        justifyContent: 'flex-end',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sheet: {
    sheet: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderTopLeftRadius: 24,
        borderTopLeftRadius: 24,
        // Continua a instrução iniciada nas linhas anteriores: borderTopRightRadius: 24,
        borderTopRightRadius: 24,
        // Continua a instrução iniciada nas linhas anteriores: height: '92%',
        height: '92%',
        // Continua a instrução iniciada nas linhas anteriores: overflow: 'hidden',
        overflow: 'hidden',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sheetHandle: {
    sheetHandle: {
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
        alignSelf: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#CBD5E1',
        backgroundColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 3,
        borderRadius: 3,
        // Continua a instrução iniciada nas linhas anteriores: height: 5,
        height: 5,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sheetHeader: {
    sheetHeader: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 54,
        height: 54,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sheetTitle: {
    sheetTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#101820',
        color: '#101820',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 17,
        fontSize: 17,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: closeButton: {
    closeButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: height: 36,
        height: 36,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 36,
        width: 36,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sheetDivider: {
    sheetDivider: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F1F5F9',
        backgroundColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: height: 1,
        height: 1,
        // Continua a instrução iniciada nas linhas anteriores: marginHorizontal: 20,
        marginHorizontal: 20,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sheetContent: {
    sheetContent: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 24,
        paddingBottom: 24,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 16,
        paddingTop: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: editActions: {
    editActions: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderTopColor: '#F1F5F9',
        borderTopColor: '#F1F5F9',
        // Continua a instrução iniciada nas linhas anteriores: borderTopWidth: 1,
        borderTopWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 10,
        gap: 10,
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 16,
        paddingBottom: 16,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 20,
        paddingHorizontal: 20,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 12,
        paddingTop: 12,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: cancelButton: {
    cancelButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CBD5E1',
        borderColor: '#CBD5E1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: deleteButton: {
    deleteButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FEE2E2',
        backgroundColor: '#FEE2E2',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 48,
        width: 48,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: cancelText: {
    cancelText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#475569',
        color: '#475569',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: saveButton: {
    saveButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0058BC',
        backgroundColor: '#0058BC',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 12,
        borderRadius: 12,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1.6,
        flex: 1.6,
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 8,
        gap: 8,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: saveText: {
    saveText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
