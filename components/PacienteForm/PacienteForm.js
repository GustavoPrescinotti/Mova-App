import { Text, TextInput } from '../AccessibleText';
// Importa a coleção de ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook de estado local useState.
import React, { useState } from 'react';
// Importa componentes visuais do React Native para construção de telas completas de formulário.
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
// Importa o componente SafeAreaView para respeitar os limites do topo da tela.
import { SafeAreaView } from 'react-native-safe-area-context';

// Estrutura inicial vazia de dados de cadastro de um novo paciente.
const EMPTY_PATIENT = {
    name: '',
    email: '',
    phone: '',
    cpf: '',
    birthDate: '',
    treatment: '',
    notes: '',
};

// Metadados dos campos do formulário para renderização automatizada e padronizada.
const PATIENT_FIELDS = [
    {
        key: 'name',
        label: 'Nome completo',
        placeholder: 'Digite o nome do paciente',
        autoCapitalize: 'words',
    },
    {
        key: 'email',
        label: 'E-mail',
        placeholder: 'paciente@exemplo.com',
        keyboardType: 'email-address',
        autoCapitalize: 'none',
    },
    {
        key: 'phone',
        label: 'Telefone',
        placeholder: '(00) 00000-0000',
        keyboardType: 'phone-pad',
    },
    {
        key: 'cpf',
        label: 'CPF',
        placeholder: '000.000.000-00',
        keyboardType: 'numeric',
    },
    {
        key: 'birthDate',
        label: 'Data de nascimento',
        placeholder: 'AAAA-MM-DD',
        keyboardType: 'numeric',
    },
    {
        key: 'treatment',
        label: 'Tratamento',
        placeholder: 'Ex.: Reabilitação de joelho',
        autoCapitalize: 'sentences',
    },
];

// Componente de formulário reutilizável para criação e edição de prontuários de pacientes.
export default function PacienteForm({ navigation, onChangeStatus, onSubmit, patient, title }) {
    // Inicializa o estado do formulário mesclando o modelo vazio com os dados existentes caso seja edição.
    const [form, setForm] = useState(() => ({ ...EMPTY_PATIENT, ...patient }));
    // Controla o indicador de salvamento para evitar múltiplos envios simultâneos.
    const [isSaving, setIsSaving] = useState(false);
    // Identifica se estamos em modo de edição (quando já existe um id atribuído).
    const isEditing = Boolean(patient?.id);

    // Atualiza um campo específico no estado unificado do formulário.
    const updateField = (field, value) => {
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    };

    // Submete os dados preenchidos acionando a função onSubmit injetada pelo componente pai.
    const handleSubmit = async () => {
        // Ignora cliques adicionais se já estiver em processamento.
        if (isSaving) return;

        setIsSaving(true);
        try {
            // Executa a operação assíncrona (create ou update).
            await onSubmit(form);
            // Notifica o fisioterapeuta sobre o sucesso e retorna para a lista.
            Alert.alert(
                'Sucesso',
                isEditing ? 'Paciente atualizado com sucesso.' : 'Paciente cadastrado com sucesso.',
                [{ text: 'OK', onPress: () => navigation.goBack() }],
            );
        } catch (error) {
            // Exibe mensagem de erro caso o backend recuse os dados.
            Alert.alert('Não foi possível salvar', error.message);
        } finally {
            setIsSaving(false);
        }
    };

    // Alterna o status do paciente sem apagar o histórico clínico.
    const handleChangeStatus = () => {
        const ativar = !patient.active;
        const acao = ativar ? 'Ativar' : 'Inativar';

        Alert.alert(
            `${acao} paciente?`,
            ativar
                ? 'O acesso do paciente será ativado novamente.'
                : 'O histórico será preservado e o acesso do paciente será desativado.',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: acao,
                    style: ativar ? 'default' : 'destructive',
                    onPress: async () => {
                        setIsSaving(true);
                        try {
                            // Envia 0 para ativo e 1 para inativo.
                            await onChangeStatus(patient.id, ativar ? 0 : 1);
                            // Retorna para a tela anterior.
                            navigation.goBack();
                        } catch (error) {
                            Alert.alert(`Não foi possível ${acao.toLocaleLowerCase('pt-BR')}`, error.message);
                        } finally {
                            setIsSaving(false);
                        }
                    },
                },
            ],
        );
    };

    return (
        // Contêiner principal com safe area superior.
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Cabeçalho da tela contendo botão voltar e título do formulário. */}
            <View style={styles.header}>
                <TouchableOpacity
                    accessibilityLabel="Voltar"
                    activeOpacity={0.8}
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Feather name="arrow-left" size={24} color="#0867CF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{title}</Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Conteúdo rolável do formulário para evitar que o teclado oculte os campos inferiores. */}
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Seção visual do avatar e foto do paciente. */}
                <PatientAvatar />

                {/* Título da seção de dados cadastrais. */}
                <Text style={styles.sectionTitle}>Dados pessoais</Text>

                {/* Renderização dinâmica de cada um dos campos do formulário. */}
                {PATIENT_FIELDS.map((field) => (
                    <View key={field.key} style={styles.fieldGroup}>
                        <Text style={styles.label}>{field.label}</Text>
                        <TextInput
                            autoCapitalize={field.autoCapitalize}
                            keyboardType={field.keyboardType || 'default'}
                            onChangeText={(value) => updateField(field.key, value)}
                            placeholder={field.placeholder}
                            placeholderTextColor="#94A3B8"
                            style={styles.input}
                            value={form[field.key]}
                        />
                    </View>
                ))}

                {/* Seção adicional para anotações clínicas e observações do fisioterapeuta. */}
                <Text style={[styles.sectionTitle, styles.notesTitle]}>Observações</Text>
                <TextInput
                    multiline
                    numberOfLines={4}
                    onChangeText={(value) => updateField('notes', value)}
                    placeholder="Adicione observações importantes sobre o paciente"
                    placeholderTextColor="#94A3B8"
                    style={[styles.input, styles.notesInput]}
                    textAlignVertical="top"
                    value={form.notes}
                />

                {/* Botão de ação principal: Cadastrar ou Salvar alterações. */}
                <TouchableOpacity
                    activeOpacity={0.86}
                    disabled={isSaving}
                    onPress={handleSubmit}
                    style={styles.saveButton}
                >
                    {isSaving ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.saveButtonText}>
                            {isEditing ? 'Salvar alterações' : 'Cadastrar paciente'}
                        </Text>
                    )}
                </TouchableOpacity>

                {/* Botão opcional exibido apenas durante a edição para alterar o status do paciente. */}
                {isEditing ? (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        disabled={isSaving}
                        onPress={handleChangeStatus}
                        style={styles.statusButton}
                    >
                        <Feather name={patient.active ? 'user-x' : 'user-check'} size={17} color={patient.active ? '#D92D20' : '#087C53'} />
                        <Text style={[styles.statusButtonText, patient.active ? styles.deactivateButtonText : styles.activateButtonText]}>
                            {patient.active ? 'Inativar paciente' : 'Ativar paciente'}
                        </Text>
                    </TouchableOpacity>
                ) : null}
            </ScrollView>
        </SafeAreaView>
    );
}

// Subcomponente estético para exibição do avatar com ícone de câmera para adicionar foto.
function PatientAvatar() {
    return (
        <View style={styles.avatarSection}>
            <View style={styles.avatar}>
                <Feather name="user" size={37} color="#0867CF" />
            </View>
            <TouchableOpacity
                accessibilityLabel="Alterar foto do paciente"
                activeOpacity={0.8}
                style={styles.cameraButton}
            >
                <Feather name="camera" size={17} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.avatarHint}>Foto do paciente</Text>
        </View>
    );
}

// Estilos visuais do formulário de cadastro de paciente.
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6FAFD',
        flex: 1,
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    backButton: {
        alignItems: 'center',
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    headerTitle: {
        color: '#10264A',
        fontSize: 20,
        fontWeight: '800',
    },
    headerSpacer: {
        height: 40,
        width: 40,
    },
    content: {
        paddingBottom: 34,
        paddingHorizontal: 24,
        paddingTop: 14,
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: 28,
    },
    avatar: {
        alignItems: 'center',
        backgroundColor: '#E8F2FF',
        borderColor: '#C5D8F1',
        borderRadius: 46,
        borderWidth: 1,
        height: 92,
        justifyContent: 'center',
        width: 92,
    },
    cameraButton: {
        alignItems: 'center',
        backgroundColor: '#0867CF',
        borderColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 3,
        height: 36,
        justifyContent: 'center',
        marginLeft: 64,
        marginTop: -31,
        width: 36,
    },
    avatarHint: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 8,
    },
    sectionTitle: {
        color: '#10264A',
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 16,
    },
    fieldGroup: {
        marginBottom: 15,
    },
    label: {
        color: '#10264A',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 7,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D2DCE8',
        borderRadius: 9,
        borderWidth: 1,
        color: '#27364A',
        fontSize: 14,
        height: 50,
        paddingHorizontal: 14,
    },
    notesTitle: {
        marginTop: 10,
    },
    notesInput: {
        height: 106,
        paddingTop: 13,
    },
    saveButton: {
        alignItems: 'center',
        backgroundColor: '#1471E6',
        borderRadius: 9,
        height: 54,
        justifyContent: 'center',
        marginTop: 28,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '800',
    },
    statusButton: {
        alignItems: 'center',
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 7,
        marginTop: 22,
        padding: 8,
    },
    statusButtonText: {
        fontSize: 13,
        fontWeight: '700',
    },
    deactivateButtonText: {
        color: '#D92D20',
    },
    activateButtonText: {
        color: '#087C53',
    },
});
