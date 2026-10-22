import { Text, TextInput } from '../AccessibleText';
// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
// Importa o React e o hook de estado local useState.
import React, { useState } from 'react';
// Importa componentes visuais do React Native para renderização do formulário e folha modal.
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela.
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    deleteExerciseTutorial,
    listExercisePoints,
    uploadExerciseTutorial,
} from '../../services/fisioterapeuta/exercicios';
import VideoTutorial from '../VideoTutorial/VideoTutorial';

// Modelo inicial padrão para a criação de um novo exercício fisioterapêutico.
const EMPTY_EXERCISE = {
    name: '',
    observationPoint: '',
    type: '',
    initialAngle: '',
    angle: '',
    tolerance: '15',
    duration: '',
    series: '',
    repetitions: '',
    description: '',
    active: true,
};

// Lista de articulações anatômicas disponíveis para seleção no formulário.
// Lista de tipos de exercícios disponíveis no catálogo.
const TYPE_OPTIONS = ['Mobilidade', 'Fortalecimento', 'Alongamento', 'Equilíbrio'];

// Alterna ciclicamente entre as opções disponíveis de um array ao tocar no campo de seleção.
function nextOption(options, currentValue) {
    const currentIndex = options.indexOf(currentValue);
    return options[(currentIndex + 1) % options.length];
}

// Inicializa o formulário aplicando valores padrão coerentes dependendo se é criação ou edição.
function getInitialForm(exercise, isEditing) {
    return {
        ...EMPTY_EXERCISE,
        ...exercise,
        observationPoint: exercise?.observationPoint || '',
        duration: exercise?.duration || (isEditing ? '5 min' : ''),
        angle: exercise?.angle || (isEditing ? '180° ± 5°' : ''),
        description: exercise?.description || (
            isEditing
                ? 'Mantenha a coluna alinhada e estenda o joelho lentamente, respeitando o limite do movimento.'
                : ''
        ),
    };
}

// Componente central para criar e editar exercícios fisioterapêuticos no Mova.
export default function ExercicioForm({ navigation, exercise, onDelete, onSubmit, title }) {
    // Identifica se estamos editando um exercício existente.
    const isEditing = Boolean(exercise?.id);
    // Estado unificado que armazena os valores digitados no formulário.
    const [form, setForm] = useState(() => getInitialForm(exercise, isEditing));
    // Controla o estado de envio para bloquear cliques concorrentes.
    const [isSaving, setIsSaving] = useState(false);
    const [pontos, setPontos] = useState([]);
    const [videoSelecionado, setVideoSelecionado] = useState(null);
    const [removerVideo, setRemoverVideo] = useState(false);

    React.useEffect(() => {
        let ativo = true;

        listExercisePoints()
            .then((pontosDaApi) => {
                if (ativo) setPontos(pontosDaApi);
            })
            .catch(() => {
                if (ativo) setPontos([]);
            });

        return () => {
            ativo = false;
        };
    }, []);

    const pointOptions = pontos
        .map((ponto) => String(ponto.id_pontos ?? ponto.id ?? ''))
        .filter(Boolean);

    const pointLabel = pontos.find(
        (ponto) => String(ponto.id_pontos ?? ponto.id) === String(form.observationPoint),
    );

    const pointDisplayValue = pointLabel
        ? String(pointLabel.numero ?? pointLabel.nome ?? pointLabel.id_pontos)
        : form.observationPoint;

    // Atualiza um campo específico no estado do exercício.
    const updateField = (field, value) => {
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    };

    // Submete o formulário chamando a função de persistência recebida via props.
    const handleSubmit = async () => {
        if (isSaving) return;

        setIsSaving(true);
        try {
            const resposta = await onSubmit(form);
            const idExercicio = exercise?.id || resposta?.id_exercicio;
            if (videoSelecionado) {
                if (!idExercicio) throw new Error('O exercício foi salvo, mas não foi possível identificar o cadastro para enviar o vídeo.');
                await uploadExerciseTutorial(idExercicio, videoSelecionado.uri);
            } else if (removerVideo && idExercicio) {
                await deleteExerciseTutorial(idExercicio);
            }
            Alert.alert(
                'Sucesso',
                isEditing ? 'Exercício atualizado com sucesso.' : 'Exercício cadastrado com sucesso.',
                [{ text: 'OK', onPress: () => navigation.goBack() }],
            );
        } catch (error) {
            Alert.alert('Não foi possível salvar', error.message);
        } finally {
            setIsSaving(false);
        }
    };

    const selecionarVideo = async () => {
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissao.granted) {
            Alert.alert('Permissão necessária', 'Permita o acesso aos vídeos para escolher uma demonstração do exercício.');
            return;
        }

        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['videos'],
            quality: 0.8,
            videoMaxDuration: 120,
        });
        const arquivo = resultado.assets?.[0];
        if (resultado.canceled || !arquivo) return;
        if (arquivo.fileSize && arquivo.fileSize > 100 * 1024 * 1024) {
            Alert.alert('Vídeo muito grande', 'Escolha um vídeo de até 100 MB.');
            return;
        }
        setVideoSelecionado(arquivo);
        setRemoverVideo(false);
    };

    const removerVideoSelecionado = () => {
        setVideoSelecionado(null);
        setRemoverVideo(Boolean(exercise?.videoAvailable));
    };

    // Abre alerta nativo de confirmação antes de excluir o exercício do catálogo.
    const handleDelete = () => {
        Alert.alert(
            'Excluir exercício?',
            'Esta ação remove o exercício do catálogo.',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: async () => {
                        setIsSaving(true);
                        try {
                            await onDelete(exercise.id);
                            navigation.goBack();
                        } catch (error) {
                            Alert.alert('Não foi possível excluir', error.message);
                        } finally {
                            setIsSaving(false);
                        }
                    },
                },
            ],
        );
    };

    // Agrupa os campos de entrada reutilizados tanto na tela quanto no modal de edição.
    const fields = (
        <ExerciseFields
            form={form}
            isEditing={isEditing}
            updateField={updateField}
            pointOptions={pointOptions}
            pointDisplayValue={pointDisplayValue}
            exercise={exercise}
            onRemoveVideo={removerVideoSelecionado}
            onSelectVideo={selecionarVideo}
            removeVideo={removerVideo}
            selectedVideo={videoSelecionado}
        />
    );

    // Se estiver em modo de edição, renderiza a folha modal (bottom sheet).
    if (isEditing) {
        return (
            <EditExerciseSheet
                fields={fields}
                isSaving={isSaving}
                onClose={() => navigation.goBack()}
                onDelete={handleDelete}
                onSave={handleSubmit}
                title={title}
            />
        );
    }

    // Se for um novo cadastro, renderiza a tela completa padrão.
    return (
        <CreateExerciseScreen
            fields={fields}
            isSaving={isSaving}
            onBack={() => navigation.goBack()}
            onSubmit={handleSubmit}
            title={title}
        />
    );
}

// Subcomponente que contém todos os campos interativos do exercício.
function ExerciseFields({
    exercise,
    form,
    isEditing,
    onRemoveVideo,
    onSelectVideo,
    pointDisplayValue,
    pointOptions,
    removeVideo,
    selectedVideo,
    updateField,
}) {
    const videoDisponivel = Boolean(selectedVideo || (exercise?.videoAvailable && !removeVideo));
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

            <Text style={[styles.sectionTitle, styles.videoSectionTitle]}>Vídeo demonstrativo</Text>
            <Text style={styles.videoHelp}>
                Mostre a execução correta em um vídeo curto de até 2 minutos e 100 MB.
            </Text>
            {videoDisponivel && (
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
    );
}

// Subcomponente de layout de tela cheia para cadastrar novos exercícios.
function CreateExerciseScreen({ fields, isSaving, onBack, onSubmit, title }) {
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
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <>
                            <Feather name="plus" size={18} color="#FFFFFF" />
                            <Text style={styles.createButtonText}>Cadastrar exercício</Text>
                        </>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

// Subcomponente de folha modal (bottom sheet) com 92% de altura para edição de exercícios.
function EditExerciseSheet({ fields, isSaving, onClose, onDelete, onSave, title }) {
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
                            <ActivityIndicator color="#FFFFFF" />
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
    );
}

// Componente auxiliar para entrada de texto com rótulo e ícone opcional.
function FormInput({ icon, label, ...inputProps }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputWrapper}>
                {icon ? (
                    <Feather name={icon} size={16} color="#64748B" style={styles.inputIcon} />
                ) : null}
                <TextInput
                    placeholderTextColor="#98A5B7"
                    style={[styles.input, icon && styles.inputWithIcon]}
                    {...inputProps}
                />
            </View>
        </View>
    );
}

// Componente auxiliar que simula um campo select tocável para alternar opções pré-definidas.
function SelectField({ label, onPress, placeholder, value }) {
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
    );
}

// Folha de estilos completa com sistema de design e dimensões ergonômicas.
const styles = StyleSheet.create({
    createScreen: {
        backgroundColor: '#F5F9FD',
        flex: 1,
    },
    createHeader: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderBottomColor: '#DDE6F0',
        borderBottomWidth: 1,
        flexDirection: 'row',
        height: 48,
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    backButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    createTitle: {
        color: '#101820',
        fontSize: 18,
        fontWeight: '800',
    },
    headerSpacer: {
        width: 40,
    },
    createContent: {
        paddingBottom: 24,
        paddingHorizontal: 18,
        paddingTop: 16,
    },
    sectionTitle: {
        color: '#101820',
        fontSize: 16,
        fontWeight: '800',
        marginBottom: 16,
    },
    fieldGroup: {
        marginBottom: 14,
    },
    label: {
        color: '#1E293B',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 6,
    },
    fieldRow: {
        flexDirection: 'row',
        gap: 12,
    },
    halfField: {
        flex: 1,
    },
    inputWrapper: {
        position: 'relative',
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderRadius: 10,
        borderWidth: 1,
        color: '#1E293B',
        fontSize: 14,
        height: 48,
        paddingHorizontal: 12,
    },
    inputWithIcon: {
        paddingLeft: 38,
    },
    inputIcon: {
        left: 12,
        position: 'absolute',
        top: 15,
        zIndex: 1,
    },
    selectControl: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderRadius: 10,
        borderWidth: 1,
        flexDirection: 'row',
        height: 48,
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    selectText: {
        color: '#1E293B',
        fontSize: 14,
    },
    selectPlaceholder: {
        color: '#94A3B8',
    },
    textArea: {
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderRadius: 10,
        borderWidth: 1,
        color: '#1E293B',
        fontSize: 14,
        height: 96,
        padding: 12,
    },
    videoHelp: {
        color: '#64748B',
        fontSize: 12,
        lineHeight: 18,
        marginBottom: 10,
        marginTop: -10,
    },
    videoSectionTitle: { marginTop: 20 },
    videoActions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 9,
        marginTop: 10,
    },
    videoButton: {
        alignItems: 'center',
        backgroundColor: '#EEF5FF',
        borderColor: '#BFD7F6',
        borderRadius: 10,
        borderWidth: 1,
        flexDirection: 'row',
        gap: 7,
        minHeight: 42,
        paddingHorizontal: 13,
    },
    videoButtonText: { color: '#146BE8', fontSize: 13, fontWeight: '700' },
    videoRemoveButton: { backgroundColor: '#FFF4F3', borderColor: '#F3C2BE' },
    videoRemoveText: { color: '#B42318', fontSize: 13, fontWeight: '700' },
    videoRemoved: { color: '#B42318', fontSize: 12, marginTop: 8 },
    activeRow: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 14,
        paddingHorizontal: 14,
        paddingVertical: 12,
    },
    activeTitle: {
        color: '#101820',
        fontSize: 14,
        fontWeight: '700',
    },
    activeDescription: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 3,
    },
    createButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        flexDirection: 'row',
        gap: 10,
        height: 48,
        justifyContent: 'center',
        marginTop: 18,
    },
    createButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    editOverlay: {
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        flex: 1,
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        height: '92%',
        overflow: 'hidden',
    },
    sheetHandle: {
        alignSelf: 'center',
        backgroundColor: '#CBD5E1',
        borderRadius: 3,
        height: 5,
        marginTop: 8,
        width: 40,
    },
    sheetHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 54,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    sheetTitle: {
        color: '#101820',
        fontSize: 17,
        fontWeight: '800',
    },
    closeButton: {
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 18,
        height: 36,
        justifyContent: 'center',
        width: 36,
    },
    sheetDivider: {
        backgroundColor: '#F1F5F9',
        height: 1,
        marginHorizontal: 20,
    },
    sheetContent: {
        paddingBottom: 24,
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    editActions: {
        backgroundColor: '#FFFFFF',
        borderTopColor: '#F1F5F9',
        borderTopWidth: 1,
        flexDirection: 'row',
        gap: 10,
        paddingBottom: 16,
        paddingHorizontal: 20,
        paddingTop: 12,
    },
    cancelButton: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#CBD5E1',
        borderRadius: 12,
        borderWidth: 1,
        flex: 1,
        height: 48,
        justifyContent: 'center',
    },
    deleteButton: {
        alignItems: 'center',
        backgroundColor: '#FEE2E2',
        borderRadius: 12,
        height: 48,
        justifyContent: 'center',
        width: 48,
    },
    cancelText: {
        color: '#475569',
        fontSize: 14,
        fontWeight: '700',
    },
    saveButton: {
        alignItems: 'center',
        backgroundColor: '#0058BC',
        borderRadius: 12,
        flex: 1.6,
        flexDirection: 'row',
        gap: 8,
        height: 48,
        justifyContent: 'center',
    },
    saveText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});
