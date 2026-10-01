import { Feather } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSession, updateSessionUser } from '../services/usuario/usuarioStorage';

const DEFAULT_FORM = {
    name: 'João da Silva',
    email: 'joao@exemplo.com',
    cpf: '000.000.000-00',
    birthDate: '15/04/1990',
    phone: '(11) 99999-9999',
};

export default function EditarPerfil({ navigation, route }) {
    const [form, setForm] = useState({
        ...DEFAULT_FORM,
        name: route?.params?.nome || DEFAULT_FORM.name,
        email: route?.params?.email || DEFAULT_FORM.email,
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function loadUser() {
            try {
                const session = await getSession();

                if (isMounted && session?.user) {
                    setForm((currentForm) => ({
                        ...currentForm,
                        name: session.user.name || currentForm.name,
                        email: session.user.email || currentForm.email,
                    }));
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadUser();

        return () => {
            isMounted = false;
        };
    }, []);

    const updateField = (field, value) => {
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    };

    const handleSave = () => {
        if (!form.name.trim() || !form.email.trim()) {
            Alert.alert('Dados incompletos', 'Preencha seu nome completo e e-mail.');
            return;
        }

        setIsConfirmationVisible(true);
    };

    const confirmSave = async () => {
        try {
            setIsSaving(true);
            await updateSessionUser({ name: form.name.trim(), email: form.email.trim() });
            setIsConfirmationVisible(false);
            navigation?.goBack();
        } catch (error) {
            Alert.alert('Não foi possível salvar', error.message || 'Tente novamente em instantes.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.keyboardView}
            >
                <ScrollView
                    bounces={false}
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.header}>
                        <Pressable
                            accessibilityLabel="Voltar"
                            accessibilityRole="button"
                            hitSlop={10}
                            onPress={() => navigation?.goBack()}
                            style={styles.backButton}
                        >
                            <Feather color="#146BE8" name="arrow-left" size={23} />
                        </Pressable>
                        <Text style={styles.title}>Editar perfil</Text>
                        <View style={styles.headerSpacer} />
                    </View>

                    <Pressable
                        accessibilityLabel="Alterar foto de perfil"
                        accessibilityRole="button"
                        onPress={() => Alert.alert('Foto de perfil', 'O envio de foto será disponibilizado em breve.')}
                        style={styles.avatarWrapper}
                    >
                        <View style={styles.avatar}>
                            <Feather color="#146BE8" name="user" size={40} strokeWidth={2.3} />
                        </View>
                        <View style={styles.cameraBadge}>
                            <Feather color="#FFFFFF" name="camera" size={14} strokeWidth={2.5} />
                        </View>
                    </Pressable>

                    {isLoading ? (
                        <ActivityIndicator color="#146BE8" style={styles.loading} />
                    ) : (
                        <View style={styles.form}>
                            <Field label="Nome completo" onChangeText={(value) => updateField('name', value)} value={form.name} />
                            <Field label="E-mail" keyboardType="email-address" onChangeText={(value) => updateField('email', value)} value={form.email} />
                            <Field label="CPF" keyboardType="numeric" onChangeText={(value) => updateField('cpf', value)} value={form.cpf} />
                            <Field
                                label="Data de nascimento"
                                onChangeText={(value) => updateField('birthDate', value)}
                                rightIcon="calendar"
                                value={form.birthDate}
                            />
                            <Field label="Telefone" keyboardType="phone-pad" onChangeText={(value) => updateField('phone', value)} value={form.phone} />

                            <Pressable
                                accessibilityRole="button"
                                disabled={isSaving}
                                onPress={handleSave}
                                style={({ pressed }) => [styles.saveButton, pressed && styles.savePressed]}
                            >
                                {isSaving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveText}>Salvar alterações</Text>}
                            </Pressable>

                            <Pressable
                                accessibilityRole="button"
                                onPress={() => navigation?.navigate('AlterarSenha')}
                                style={({ pressed }) => [styles.changePasswordButton, pressed && styles.changePasswordPressed]}
                            >
                                <Text style={styles.changePasswordText}>Alterar senha</Text>
                            </Pressable>
                        </View>
                    )}
                </ScrollView>

                <Modal
                    animationType="fade"
                    onRequestClose={() => !isSaving && setIsConfirmationVisible(false)}
                    transparent
                    visible={isConfirmationVisible}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.confirmationDialog}>
                            <View style={styles.questionIcon}>
                                <Text style={styles.questionMark}>?</Text>
                            </View>
                            <Text style={styles.confirmationTitle}>Salvar alterações?</Text>
                            <Text style={styles.confirmationText}>
                                Tem certeza de que deseja salvar{`\n`}as alterações do seu perfil?
                            </Text>

                            <View style={styles.confirmationActions}>
                                <Pressable
                                    accessibilityRole="button"
                                    disabled={isSaving}
                                    onPress={() => setIsConfirmationVisible(false)}
                                    style={({ pressed }) => [styles.cancelConfirmationButton, pressed && styles.cancelConfirmationPressed]}
                                >
                                    <Text style={styles.cancelConfirmationText}>Não, cancelar</Text>
                                </Pressable>
                                <Pressable
                                    accessibilityRole="button"
                                    disabled={isSaving}
                                    onPress={confirmSave}
                                    style={({ pressed }) => [styles.confirmButton, pressed && styles.confirmButtonPressed]}
                                >
                                    {isSaving ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Text style={styles.confirmButtonText}>Sim, salvar</Text>}
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </Modal>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

function Field({ label, rightIcon, ...inputProps }) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputBox}>
                <TextInput
                    accessibilityLabel={label}
                    placeholderTextColor="#718096"
                    style={styles.input}
                    {...inputProps}
                />
                {rightIcon && <Feather color="#35445C" name={rightIcon} size={17} />}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F6F9FD' },
    keyboardView: { flex: 1 },
    content: { paddingBottom: 28, paddingHorizontal: 16 },
    header: { alignItems: 'center', flexDirection: 'row', height: 49, justifyContent: 'space-between' },
    backButton: { alignItems: 'center', height: 36, justifyContent: 'center', width: 36 },
    headerSpacer: { width: 36 },
    title: { color: '#0B1B3B', fontSize: 15, fontWeight: '800' },
    avatarWrapper: { alignSelf: 'center', height: 73, marginBottom: 14, marginTop: 3, position: 'relative', width: 73 },
    avatar: { alignItems: 'center', backgroundColor: '#EAF2FF', borderColor: '#C4D4E9', borderRadius: 37, borderWidth: 1.2, height: 68, justifyContent: 'center', width: 68 },
    cameraBadge: { alignItems: 'center', backgroundColor: '#146BE8', borderColor: '#F6F9FD', borderRadius: 12, borderWidth: 1.5, bottom: 0, height: 25, justifyContent: 'center', position: 'absolute', right: 0, width: 25 },
    loading: { marginTop: 118 },
    form: { width: '100%' },
    fieldGroup: { marginBottom: 10 },
    label: { color: '#0B1B3B', fontSize: 9, fontWeight: '800', marginBottom: 5 },
    inputBox: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#CBD6E3', borderRadius: 6, borderWidth: 1, flexDirection: 'row', height: 32, paddingHorizontal: 9 },
    input: { color: '#35445C', flex: 1, fontSize: 10, height: '100%', padding: 0 },
    saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 7, height: 37, justifyContent: 'center', marginTop: 7 },
    savePressed: { backgroundColor: '#0F5FCF' },
    saveText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
    changePasswordButton: { alignItems: 'center', alignSelf: 'center', justifyContent: 'center', marginTop: 14, minHeight: 28, paddingHorizontal: 10 },
    changePasswordPressed: { opacity: 0.65 },
    changePasswordText: { color: '#146BE8', fontSize: 10, fontWeight: '800' },
    modalOverlay: {
        alignItems: 'center',
        backgroundColor: 'rgba(17, 24, 39, 0.52)',
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 38,
    },
    confirmationDialog: {
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        paddingBottom: 18,
        paddingHorizontal: 18,
        paddingTop: 24,
        width: '100%',
    },
    questionIcon: {
        alignItems: 'center',
        backgroundColor: '#EAF2FF',
        borderRadius: 22,
        height: 44,
        justifyContent: 'center',
        width: 44,
    },
    questionMark: { color: '#146BE8', fontSize: 25, fontWeight: '800' },
    confirmationTitle: { color: '#0B1B3B', fontSize: 19, fontWeight: '800', marginTop: 12 },
    confirmationText: { color: '#667085', fontSize: 12, lineHeight: 17, marginTop: 10, textAlign: 'center' },
    confirmationActions: { flexDirection: 'row', gap: 16, marginTop: 25, width: '100%' },
    cancelConfirmationButton: {
        alignItems: 'center',
        borderColor: '#CDD8E6',
        borderRadius: 8,
        borderWidth: 1.2,
        flex: 1,
        height: 41,
        justifyContent: 'center',
    },
    cancelConfirmationPressed: { backgroundColor: '#F8FAFC' },
    cancelConfirmationText: { color: '#46546A', fontSize: 11, fontWeight: '800' },
    confirmButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 8, flex: 1, height: 41, justifyContent: 'center' },
    confirmButtonPressed: { backgroundColor: '#0F5FCF' },
    confirmButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
});
