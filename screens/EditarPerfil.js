import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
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
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import { getUserProfile, updateUserProfile } from '../services/usuario/perfil';
import { getSession } from '../services/usuario/usuarioStorage';

const DEFAULT_FORM = {
    name: 'Dr. Fisioterapeuta',
    email: 'usuario@mova.com',
    cpf: '',
    crefito: '',
    birthDate: '15/04/1990',
    phone: '(11) 99999-9999',
};

export default function EditarPerfil({ navigation, route }) {
    const [form, setForm] = useState({
        ...DEFAULT_FORM,
        name: route?.params?.nome || DEFAULT_FORM.name,
        email: route?.params?.email || DEFAULT_FORM.email,
    });
    const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    useEffect(() => {
        let isMounted = true;

        async function loadUser() {
            try {
                const session = await getSession();
                const profile = await getUserProfile();

                if (isMounted) {
                    const therapistDetected =
                        session?.user?.profileType === 1 ||
                        Boolean(route?.params?.isFisioterapeuta) ||
                        Boolean(profile?.crefito);

                    setIsTherapist(therapistDetected);
                    setForm((currentForm) => ({
                        ...currentForm,
                        name: profile?.nome || session?.user?.name || currentForm.name,
                        email: profile?.email || session?.user?.email || currentForm.email,
                        cpf: formatCpf(profile?.cpf || ''),
                        crefito: profile?.crefito || '',
                    }));
                    setProfilePhoto(profile?.foto_perfil || null);
                }
            } catch (error) {
                if (isMounted) {
                    Alert.alert('Não foi possível carregar o perfil', error.message);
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
    }, [route?.params?.isFisioterapeuta]);

    const updateField = (field, value) => {
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    };

    const openImagePicker = async (source) => {
        const permission = source === 'camera'
            ? await ImagePicker.requestCameraPermissionsAsync()
            : await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert('Permissão necessária', `Permita o acesso ${source === 'camera' ? 'à câmera' : 'às fotos'} para atualizar sua imagem de perfil.`);
            return;
        }

        const options = {
            allowsEditing: true,
            aspect: [1, 1],
            mediaTypes: ['images'],
            quality: 0.8,
        };
        const result = source === 'camera'
            ? await ImagePicker.launchCameraAsync(options)
            : await ImagePicker.launchImageLibraryAsync(options);

        if (result.canceled || !result.assets?.[0]) {
            return;
        }

        const asset = result.assets[0];
        const extension = asset.uri.split('.').pop()?.toLowerCase() || 'jpg';

        setProfilePhoto(asset.uri);
        setSelectedPhoto(asset.file || {
            uri: asset.uri,
            name: asset.fileName || `perfil.${extension}`,
            type: asset.mimeType || `image/${extension === 'jpg' ? 'jpeg' : extension}`,
        });
    };

    const selectProfilePhoto = () => {
        Alert.alert('Foto de perfil', 'Escolha como deseja adicionar sua foto.', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Galeria', onPress: () => openImagePicker('library') },
            { text: 'Câmera', onPress: () => openImagePicker('camera') },
        ]);
    };

    const handleSave = () => {
        if (!form.name.trim() || !form.email.trim()) {
            Alert.alert('Dados incompletos', 'Preencha seu nome completo e e-mail.');
            return;
        }

        if (form.cpf.replace(/\D/g, '').length !== 11) {
            Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            return;
        }

        if (isTherapist && !form.crefito?.trim()) {
            Alert.alert('CREFITO obrigatório', 'Informe o seu registro profissional (CREFITO).');
            return;
        }

        setIsConfirmationVisible(true);
    };

    const confirmSave = async () => {
        try {
            setIsSaving(true);
            await updateUserProfile({
                name: form.name,
                email: form.email,
                cpf: form.cpf,
                crefito: isTherapist ? form.crefito : undefined,
                photo: selectedPhoto,
            });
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
            <ScreenHeader navigation={navigation} title="Editar perfil" />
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
                    <Pressable
                        accessibilityLabel="Alterar foto de perfil"
                        accessibilityRole="button"
                        onPress={selectProfilePhoto}
                        style={styles.avatarWrapper}
                    >
                        <View style={styles.avatar}>
                            {profilePhoto ? (
                                <Image source={{ uri: profilePhoto }} style={styles.avatarImage} />
                            ) : (
                                <Feather color="#146BE8" name="user" size={54} strokeWidth={2.2} />
                            )}
                        </View>
                        <View style={styles.cameraBadge}>
                            <Feather color="#FFFFFF" name="camera" size={17} strokeWidth={2.4} />
                        </View>
                    </Pressable>

                    {isLoading ? (
                        <ActivityIndicator color="#146BE8" style={styles.loading} />
                    ) : (
                        <View style={styles.form}>
                            <Field label="Nome completo" onChangeText={(value) => updateField('name', value)} value={form.name} />
                            <Field label="E-mail" keyboardType="email-address" onChangeText={(value) => updateField('email', value)} value={form.email} />
                            {isTherapist && (
                                <Field
                                    autoCapitalize="characters"
                                    label="Registro Profissional (CREFITO)"
                                    onChangeText={(value) => updateField('crefito', value.toUpperCase())}
                                    placeholder="Ex: 123456-F"
                                    value={form.crefito}
                                />
                            )}
                            <Field label="CPF" keyboardType="numeric" maxLength={14} onChangeText={(value) => updateField('cpf', formatCpf(value))} value={form.cpf} />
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
                {rightIcon && <Feather color="#35445C" name={rightIcon} size={21} />}
            </View>
        </View>
    );
}

function formatCpf(value) {
    return String(value)
        .replace(/\D/g, '')
        .slice(0, 11)
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F6F9FD' },
    keyboardView: { flex: 1 },
    content: { paddingBottom: 36, paddingHorizontal: 20, paddingTop: 10 },
    avatarWrapper: { alignSelf: 'center', height: 103, marginBottom: 24, position: 'relative', width: 103 },
    avatar: { alignItems: 'center', backgroundColor: '#EAF2FF', borderColor: '#C4D4E9', borderRadius: 50, borderWidth: 1.4, height: 96, justifyContent: 'center', width: 96 },
    avatarImage: { borderRadius: 48, height: '100%', width: '100%' },
    cameraBadge: { alignItems: 'center', backgroundColor: '#146BE8', borderColor: '#F6F9FD', borderRadius: 17, borderWidth: 2, bottom: 0, height: 34, justifyContent: 'center', position: 'absolute', right: 0, width: 34 },
    loading: { marginTop: 118 },
    form: { width: '100%' },
    fieldGroup: { marginBottom: 15 },
    label: { color: '#0B1B3B', fontSize: 13, fontWeight: '800', marginBottom: 7 },
    inputBox: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#CBD6E3', borderRadius: 9, borderWidth: 1.2, flexDirection: 'row', height: 50, paddingHorizontal: 14 },
    input: { color: '#35445C', flex: 1, fontSize: 14, height: '100%', padding: 0 },
    saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, height: 52, justifyContent: 'center', marginTop: 5 },
    savePressed: { backgroundColor: '#0F5FCF' },
    saveText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    changePasswordButton: { alignItems: 'center', alignSelf: 'center', justifyContent: 'center', marginTop: 14, minHeight: 44, paddingHorizontal: 16 },
    changePasswordPressed: { opacity: 0.65 },
    changePasswordText: { color: '#146BE8', fontSize: 14, fontWeight: '800' },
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
    confirmationText: { color: '#667085', fontSize: 13, lineHeight: 19, marginTop: 10, textAlign: 'center' },
    confirmationActions: { flexDirection: 'row', gap: 16, marginTop: 25, width: '100%' },
    cancelConfirmationButton: {
        alignItems: 'center',
        borderColor: '#CDD8E6',
        borderRadius: 8,
        borderWidth: 1.2,
        flex: 1,
        height: 48,
        justifyContent: 'center',
    },
    cancelConfirmationPressed: { backgroundColor: '#F8FAFC' },
    cancelConfirmationText: { color: '#46546A', fontSize: 13, fontWeight: '800' },
    confirmButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 8, flex: 1, height: 48, justifyContent: 'center' },
    confirmButtonPressed: { backgroundColor: '#0F5FCF' },
    confirmButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
});
