import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const EMPTY_PATIENT = {
    name: '',
    email: '',
    phone: '',
    cpf: '',
    birthDate: '',
    treatment: '',
    notes: '',
};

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

export default function PacienteForm({ navigation, onDeactivate, onSubmit, patient, title }) {
    const [form, setForm] = useState(() => ({ ...EMPTY_PATIENT, ...patient }));
    const [isSaving, setIsSaving] = useState(false);
    const isEditing = Boolean(patient?.id);

    const updateField = (field, value) => {
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    };

    const handleSubmit = async () => {
        if (isSaving) return;

        setIsSaving(true);
        try {
            await onSubmit(form);
            Alert.alert(
                'Sucesso',
                isEditing ? 'Paciente atualizado com sucesso.' : 'Paciente cadastrado com sucesso.',
                [{ text: 'OK', onPress: () => navigation.goBack() }],
            );
        } catch (error) {
            Alert.alert('Não foi possível salvar', error.message);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeactivate = () => {
        Alert.alert(
            'Inativar paciente?',
            'O histórico será preservado e o acesso do paciente será desativado.',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Inativar',
                    style: 'destructive',
                    onPress: async () => {
                        setIsSaving(true);
                        try {
                            await onDeactivate(patient.id);
                            navigation.goBack();
                        } catch (error) {
                            Alert.alert('Não foi possível inativar', error.message);
                        } finally {
                            setIsSaving(false);
                        }
                    },
                },
            ],
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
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

            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <PatientAvatar />

                <Text style={styles.sectionTitle}>Dados pessoais</Text>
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

                {isEditing ? (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        disabled={isSaving}
                        onPress={handleDeactivate}
                        style={styles.deleteButton}
                    >
                        <Feather name="user-x" size={17} color="#D92D20" />
                        <Text style={styles.deleteButtonText}>Inativar paciente</Text>
                    </TouchableOpacity>
                ) : null}
            </ScrollView>
        </SafeAreaView>
    );
}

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
    deleteButton: {
        alignItems: 'center',
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 7,
        marginTop: 22,
        padding: 8,
    },
    deleteButtonText: {
        color: '#D92D20',
        fontSize: 13,
        fontWeight: '700',
    },
});
