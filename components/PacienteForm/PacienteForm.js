// Importa os módulos ou valores indicados: import { Text, TextInput } from '../AccessibleText';
import { Text, TextInput } from '../AccessibleText';
// Importa a coleção de ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o React e o hook de estado local useState.
// Importa os módulos ou valores indicados: import React, { useState } from 'react';
import React, { useState } from 'react';
// Importa componentes visuais do React Native para construção de telas completas de formulário.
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
    // Continua a instrução iniciada nas linhas anteriores: TouchableOpacity,
    TouchableOpacity,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa o componente SafeAreaView para respeitar os limites do topo da tela.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

// Estrutura inicial vazia de dados de cadastro de um novo paciente.
// Declara ou atualiza os dados usados por este trecho: const EMPTY_PATIENT = {
const EMPTY_PATIENT = {
    // Continua a instrução iniciada nas linhas anteriores: name: '',
    name: '',
    // Continua a instrução iniciada nas linhas anteriores: email: '',
    email: '',
    // Continua a instrução iniciada nas linhas anteriores: phone: '',
    phone: '',
    // Continua a instrução iniciada nas linhas anteriores: cpf: '',
    cpf: '',
    // Continua a instrução iniciada nas linhas anteriores: birthDate: '',
    birthDate: '',
    // Continua a instrução iniciada nas linhas anteriores: treatment: '',
    treatment: '',
    // Continua a instrução iniciada nas linhas anteriores: notes: '',
    notes: '',
// Fecha a estrutura aberta nas linhas anteriores.
};

// Metadados dos campos do formulário para renderização automatizada e padronizada.
// Declara ou atualiza os dados usados por este trecho: const PATIENT_FIELDS = [
const PATIENT_FIELDS = [
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: key: 'name',
        key: 'name',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Nome completo',
        label: 'Nome completo',
        // Continua a instrução iniciada nas linhas anteriores: placeholder: 'Digite o nome do paciente',
        placeholder: 'Digite o nome do paciente',
        // Continua a instrução iniciada nas linhas anteriores: autoCapitalize: 'words',
        autoCapitalize: 'words',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: key: 'email',
        key: 'email',
        // Continua a instrução iniciada nas linhas anteriores: label: 'E-mail',
        label: 'E-mail',
        // Continua a instrução iniciada nas linhas anteriores: placeholder: 'paciente@exemplo.com',
        placeholder: 'paciente@exemplo.com',
        // Continua a instrução iniciada nas linhas anteriores: keyboardType: 'email-address',
        keyboardType: 'email-address',
        // Continua a instrução iniciada nas linhas anteriores: autoCapitalize: 'none',
        autoCapitalize: 'none',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: key: 'phone',
        key: 'phone',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Telefone',
        label: 'Telefone',
        // Continua a instrução iniciada nas linhas anteriores: placeholder: '(00) 00000-0000',
        placeholder: '(00) 00000-0000',
        // Continua a instrução iniciada nas linhas anteriores: keyboardType: 'phone-pad',
        keyboardType: 'phone-pad',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: key: 'cpf',
        key: 'cpf',
        // Continua a instrução iniciada nas linhas anteriores: label: 'CPF',
        label: 'CPF',
        // Continua a instrução iniciada nas linhas anteriores: placeholder: '000.000.000-00',
        placeholder: '000.000.000-00',
        // Continua a instrução iniciada nas linhas anteriores: keyboardType: 'numeric',
        keyboardType: 'numeric',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: key: 'birthDate',
        key: 'birthDate',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Data de nascimento',
        label: 'Data de nascimento',
        // Continua a instrução iniciada nas linhas anteriores: placeholder: 'AAAA-MM-DD',
        placeholder: 'AAAA-MM-DD',
        // Continua a instrução iniciada nas linhas anteriores: keyboardType: 'numeric',
        keyboardType: 'numeric',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Abre ou continua uma estrutura de dados ou chamada: {
    {
        // Continua a instrução iniciada nas linhas anteriores: key: 'treatment',
        key: 'treatment',
        // Continua a instrução iniciada nas linhas anteriores: label: 'Tratamento',
        label: 'Tratamento',
        // Continua a instrução iniciada nas linhas anteriores: placeholder: 'Ex.: Reabilitação de joelho',
        placeholder: 'Ex.: Reabilitação de joelho',
        // Continua a instrução iniciada nas linhas anteriores: autoCapitalize: 'sentences',
        autoCapitalize: 'sentences',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
];

// Componente de formulário reutilizável para criação e edição de prontuários de pacientes.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function PacienteForm({ navigation, onChangeStatus, onSubmit, patient, title })
export default function PacienteForm({ navigation, onChangeStatus, onSubmit, patient, title }) {
    // Inicializa o estado do formulário mesclando o modelo vazio com os dados existentes caso seja edição.
    // Declara ou atualiza os dados usados por este trecho: const [form, setForm] = useState(() => ({ ...EMPTY_PATIENT, ...patient }));
    const [form, setForm] = useState(() => ({ ...EMPTY_PATIENT, ...patient }));
    // Controla o indicador de salvamento para evitar múltiplos envios simultâneos.
    // Declara ou atualiza os dados usados por este trecho: const [isSaving, setIsSaving] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    // Identifica se estamos em modo de edição (quando já existe um id atribuído).
    // Declara ou atualiza os dados usados por este trecho: const isEditing = Boolean(patient?.id);
    const isEditing = Boolean(patient?.id);

    // Atualiza um campo específico no estado unificado do formulário.
    // Declara ou atualiza os dados usados por este trecho: const updateField = (field, value) => {
    const updateField = (field, value) => {
        // Continua a instrução iniciada nas linhas anteriores: setForm((currentForm) => ({ ...currentForm, [field]: value }));
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Submete os dados preenchidos acionando a função onSubmit injetada pelo componente pai.
    // Declara ou atualiza os dados usados por este trecho: const handleSubmit = async () => {
    const handleSubmit = async () => {
        // Ignora cliques adicionais se já estiver em processamento.
        // Controla este caminho condicional: if (isSaving) return;
        if (isSaving) return;

        // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
        setIsSaving(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Executa a operação assíncrona (create ou update).
            // Aguarda a conclusão da operação assíncrona: await onSubmit(form);
            await onSubmit(form);
            // Notifica o fisioterapeuta sobre o sucesso e retorna para a lista.
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'Sucesso',
                'Sucesso',
                // Continua a instrução iniciada nas linhas anteriores: isEditing ? 'Paciente atualizado com sucesso.' : 'Paciente cadastrado com sucesso.',
                isEditing ? 'Paciente atualizado com sucesso.' : 'Paciente cadastrado com sucesso.',
                // Abre ou continua uma estrutura de dados ou chamada: [{ text: 'OK', onPress: () => navigation.goBack() }],
                [{ text: 'OK', onPress: () => navigation.goBack() }],
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Exibe mensagem de erro caso o backend recuse os dados.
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

    // Alterna o status do paciente sem apagar o histórico clínico.
    // Declara ou atualiza os dados usados por este trecho: const handleChangeStatus = () => {
    const handleChangeStatus = () => {
        // Declara ou atualiza os dados usados por este trecho: const ativar = !patient.active;
        const ativar = !patient.active;
        // Declara ou atualiza os dados usados por este trecho: const acao = ativar ? 'Ativar' : 'Inativar';
        const acao = ativar ? 'Ativar' : 'Inativar';

        // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
        Alert.alert(
            // Continua a instrução iniciada nas linhas anteriores: `${acao} paciente?`,
            `${acao} paciente?`,
            // Continua a instrução iniciada nas linhas anteriores: ativar
            ativar
                // Continua a instrução iniciada nas linhas anteriores: ? 'O acesso do paciente será ativado novamente.'
                ? 'O acesso do paciente será ativado novamente.'
                // Continua a instrução iniciada nas linhas anteriores: : 'O histórico será preservado e o acesso do paciente será desativado.',
                : 'O histórico será preservado e o acesso do paciente será desativado.',
            // Abre ou continua uma estrutura de dados ou chamada: [
            [
                // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
                { text: 'Cancelar', style: 'cancel' },
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: text: acao,
                    text: acao,
                    // Continua a instrução iniciada nas linhas anteriores: style: ativar ? 'default' : 'destructive',
                    style: ativar ? 'default' : 'destructive',
                    // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                    onPress: async () => {
                        // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
                        setIsSaving(true);
                        // Organiza o tratamento de erros neste trecho: try {
                        try {
                            // Envia 0 para ativo e 1 para inativo.
                            // Aguarda a conclusão da operação assíncrona: await onChangeStatus(patient.id, ativar ? 0 : 1);
                            await onChangeStatus(patient.id, ativar ? 0 : 1);
                            // Retorna para a tela anterior.
                            // Continua a instrução iniciada nas linhas anteriores: navigation.goBack();
                            navigation.goBack();
                        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
                        } catch (error) {
                            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(`Não foi possível ${acao.toLocaleLowerCase('pt-BR')}`, error.message);
                            Alert.alert(`Não foi possível ${acao.toLocaleLowerCase('pt-BR')}`, error.message);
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

    // Devolve o resultado desta função: return (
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
                        // Insere este elemento na interface: <ActivityIndicator color="#FFFFFF" />
                        <ActivityIndicator color="#FFFFFF" />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                    ) : (
                        <Text style={styles.saveButtonText}>
                            {isEditing ? 'Salvar alterações' : 'Cadastrar paciente'}
                        </Text>
                    )}
                </TouchableOpacity>

                {/* Botão opcional exibido apenas durante a edição para alterar o status do paciente. */}
                {isEditing ? (
                    // Insere este elemento na interface: <TouchableOpacity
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Subcomponente estético para exibição do avatar com ícone de câmera para adicionar foto.
// Define uma função para agrupar este comportamento: function PatientAvatar() {
function PatientAvatar() {
    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do formulário de cadastro de paciente.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: {
    container: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#F6FAFD',
        backgroundColor: '#F6FAFD',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: header: {
    header: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: height: 64,
        height: 64,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'space-between',
        justifyContent: 'space-between',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 16,
        paddingHorizontal: 16,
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
    // Continua a instrução iniciada nas linhas anteriores: headerTitle: {
    headerTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 20,
        fontSize: 20,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: headerSpacer: {
    headerSpacer: {
        // Continua a instrução iniciada nas linhas anteriores: height: 40,
        height: 40,
        // Continua a instrução iniciada nas linhas anteriores: width: 40,
        width: 40,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: content: {
    content: {
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 34,
        paddingBottom: 34,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 24,
        paddingHorizontal: 24,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 14,
        paddingTop: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatarSection: {
    avatarSection: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 28,
        marginBottom: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatar: {
    avatar: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#E8F2FF',
        backgroundColor: '#E8F2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#C5D8F1',
        borderColor: '#C5D8F1',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 46,
        borderRadius: 46,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 92,
        height: 92,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 92,
        width: 92,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: cameraButton: {
    cameraButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#0867CF',
        backgroundColor: '#0867CF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#FFFFFF',
        borderColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 3,
        borderWidth: 3,
        // Continua a instrução iniciada nas linhas anteriores: height: 36,
        height: 36,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginLeft: 64,
        marginLeft: 64,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: -31,
        marginTop: -31,
        // Continua a instrução iniciada nas linhas anteriores: width: 36,
        width: 36,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: avatarHint: {
    avatarHint: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#64748B',
        color: '#64748B',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 8,
        marginTop: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: sectionTitle: {
    sectionTitle: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 17,
        fontSize: 17,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 16,
        marginBottom: 16,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: fieldGroup: {
    fieldGroup: {
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 15,
        marginBottom: 15,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: label: {
    label: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#10264A',
        color: '#10264A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 12,
        fontSize: 12,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
        // Continua a instrução iniciada nas linhas anteriores: marginBottom: 7,
        marginBottom: 7,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: input: {
    input: {
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#D2DCE8',
        borderColor: '#D2DCE8',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 9,
        borderRadius: 9,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1,
        borderWidth: 1,
        // Continua a instrução iniciada nas linhas anteriores: color: '#27364A',
        color: '#27364A',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 14,
        fontSize: 14,
        // Continua a instrução iniciada nas linhas anteriores: height: 50,
        height: 50,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 14,
        paddingHorizontal: 14,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: notesTitle: {
    notesTitle: {
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 10,
        marginTop: 10,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: notesInput: {
    notesInput: {
        // Continua a instrução iniciada nas linhas anteriores: height: 106,
        height: 106,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 13,
        paddingTop: 13,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: saveButton: {
    saveButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#1471E6',
        backgroundColor: '#1471E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 9,
        borderRadius: 9,
        // Continua a instrução iniciada nas linhas anteriores: height: 54,
        height: 54,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 28,
        marginTop: 28,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: saveButtonText: {
    saveButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#FFFFFF',
        color: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 15,
        fontSize: 15,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '800',
        fontWeight: '800',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusButton: {
    statusButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: alignSelf: 'center',
        alignSelf: 'center',
        // Continua a instrução iniciada nas linhas anteriores: flexDirection: 'row',
        flexDirection: 'row',
        // Continua a instrução iniciada nas linhas anteriores: gap: 7,
        gap: 7,
        // Continua a instrução iniciada nas linhas anteriores: marginTop: 22,
        marginTop: 22,
        // Continua a instrução iniciada nas linhas anteriores: padding: 8,
        padding: 8,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: statusButtonText: {
    statusButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: fontSize: 13,
        fontSize: 13,
        // Continua a instrução iniciada nas linhas anteriores: fontWeight: '700',
        fontWeight: '700',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: deactivateButtonText: {
    deactivateButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#D92D20',
        color: '#D92D20',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: activateButtonText: {
    activateButtonText: {
        // Continua a instrução iniciada nas linhas anteriores: color: '#087C53',
        color: '#087C53',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
// Fecha a estrutura aberta nas linhas anteriores.
});
