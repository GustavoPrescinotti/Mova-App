import { Text, TextInput } from '../components/AccessibleText';
// Importa os ícones Feather da Expo.
import { Feather } from '@expo/vector-icons';
// Importa o seletor de imagens da Expo para permitir upload da foto de perfil.
import * as ImagePicker from 'expo-image-picker';
// Importa o React e hooks para efeitos e controle de estados locais.
import React, { useEffect, useState } from 'react';
// Importa os blocos de construção de interface do React Native.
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
    View,
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela no topo e laterais.
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o cabeçalho padronizado do aplicativo.
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa as funções de serviço para consulta e atualização de perfil do usuário.
import { getUserProfile, updateUserProfile } from '../services/usuario/perfil';
// Importa a leitura da sessão armazenada localmente no aparelho.
import { getSession } from '../services/usuario/usuarioStorage';

// Resolve extensão e tipo MIME válidos a partir do asset retornado pelo seletor de imagens.
function resolveImageDetails(asset) {
    let ext = 'jpg';
    let mime = 'image/jpeg';

    if (asset?.mimeType) {
        const mimeLower = String(asset.mimeType).toLowerCase();
        if (mimeLower.includes('png')) {
            ext = 'png';
            mime = 'image/png';
        } else if (mimeLower.includes('webp')) {
            ext = 'webp';
            mime = 'image/webp';
        } else if (mimeLower.includes('gif')) {
            ext = 'gif';
            mime = 'image/gif';
        } else if (mimeLower.includes('jpeg') || mimeLower.includes('jpg')) {
            ext = 'jpg';
            mime = 'image/jpeg';
        }
    } else if (asset?.uri) {
        const cleanUri = String(asset.uri).split('?')[0].split('#')[0];
        const lastSegment = cleanUri.split('/').pop() || '';
        const dotIndex = lastSegment.lastIndexOf('.');
        if (dotIndex !== -1) {
            const rawExt = lastSegment.slice(dotIndex + 1).toLowerCase();
            if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(rawExt)) {
                ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
                mime = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
            }
        }
    }

    const name = asset?.fileName || `perfil_${Date.now()}.${ext}`;
    return { ext, mime, name };
}

// Converte um objeto Blob em string Base64 caso o seletor não a forneça diretamente.
function blobToBase64(blob) {
    return new Promise((resolve) => {
        // Se o Blob ou o FileReader não estiverem disponíveis, encerra com nulo.
        if (!blob || typeof FileReader === 'undefined') {
            resolve(null);
            return;
        }
        // Instancia o leitor assíncrono de arquivos da web/mobile.
        const reader = new FileReader();
        // Dispara ao concluir a leitura em formato DataURL.
        reader.onloadend = () => {
            const result = reader.result;
            if (typeof result === 'string') {
                // Remove o prefixo 'data:image/...;base64,' se existir.
                const base64Part = result.includes(',') ? result.split(',')[1] : result;
                resolve(base64Part);
            } else {
                resolve(null);
            }
        };
        // Em caso de erro na leitura, resolve com nulo de forma resiliente.
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
    });
}

// Valores padrão iniciais do formulário caso ainda não tenham sido carregados.
const DEFAULT_FORM = {
    name: 'Usuário',
    email: 'usuario@mova.com',
    cpf: '',
    crefito: '',
    birthDate: '15/04/1990',
    phone: '(11) 99999-9999',
};

// Tela de edição de dados pessoais e profissionais (CREFITO) com upload de foto de perfil.
export default function EditarPerfil({ navigation, route }) {
    // Estado unificado com todos os campos de texto do cadastro.
    const [form, setForm] = useState({
        ...DEFAULT_FORM,
        name: route?.params?.nome || DEFAULT_FORM.name,
        email: route?.params?.email || DEFAULT_FORM.email,
    });
    // Identifica se o usuário logado é fisioterapeuta para exibir o campo CREFITO.
    const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    // Controla o carregamento inicial dos dados vindos do backend.
    const [isLoading, setIsLoading] = useState(true);
    // Controla o estado de envio durante a chamada assíncrona de salvamento.
    const [isSaving, setIsSaving] = useState(false);
    // Controla a visibilidade do modal de confirmação antes de salvar.
    const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);
    // Guarda a URI da foto exibida na interface.
    const [profilePhoto, setProfilePhoto] = useState(null);
    // Guarda o arquivo ou objeto de imagem preparado para envio multipart/form-data.
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    // Carrega os dados reais do perfil e da sessão ao montar a tela.
    useEffect(() => {
        let isMounted = true;

        async function loadUser() {
            try {
                // Recupera sessão e perfil de forma assíncrona.
                const session = await getSession();
                const profile = await getUserProfile();

                if (isMounted) {
                    // Detecta se o usuário é fisioterapeuta exclusivamente pelo tipo de perfil ou parâmetro de navegação.
                    const therapistDetected =
                        session?.user?.profileType === 1 ||
                        Boolean(route?.params?.isFisioterapeuta);

                    setIsTherapist(therapistDetected);
                    // Atualiza os campos do formulário com os dados retornados pelo backend.
                    setForm((currentForm) => ({
                        ...currentForm,
                        name: profile?.nome || session?.user?.name || currentForm.name,
                        email: profile?.email || session?.user?.email || currentForm.email,
                        cpf: formatCpf(profile?.cpf || ''),
                        crefito: profile?.crefito || '',
                    }));
                    // Atualiza a foto de perfil cadastrada se houver.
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

    // Atualiza um campo específico no estado do formulário.
    const updateField = (field, value) => {
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    };

    // Abre a galeria de imagens ou a câmera do celular com validação de permissões.
    const openImagePicker = async (source) => {
        // Solicita a permissão adequada conforme a origem escolhida.
        const permission = source === 'camera'
            ? await ImagePicker.requestCameraPermissionsAsync()
            : await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert('Permissão necessária', `Permita o acesso ${source === 'camera' ? 'à câmera' : 'às fotos'} para atualizar sua imagem de perfil.`);
            return;
        }

        // Opções de recorte quadrado 1:1, compressão otimizada e extração base64.
        const options = {
            allowsEditing: true,
            aspect: [1, 1],
            mediaTypes: ['images'],
            quality: 0.7,
            base64: true,
        };
        // Abre o seletor nativo da plataforma.
        const result = source === 'camera'
            ? await ImagePicker.launchCameraAsync(options)
            : await ImagePicker.launchImageLibraryAsync(options);

        // Se o usuário cancelou a escolha, não faz nada.
        if (result.canceled || !result.assets?.[0]) {
            return;
        }

        // Obtém o primeiro arquivo selecionado e identifica nome e tipo MIME seguros.
        const asset = result.assets[0];
        const { mime, name } = resolveImageDetails(asset);

        // Atualiza a pré-visualização na interface imediatamente.
        setProfilePhoto(asset.uri);

        // Normaliza a URI para o sistema Android caso necessário.
        let normalizedUri = asset.uri;
        if (
            Platform.OS === 'android' &&
            !normalizedUri.startsWith('file://') &&
            !normalizedUri.startsWith('content://')
        ) {
            normalizedUri = `file://${normalizedUri}`;
        }

        // Prepara os dados de imagem em formato compatível com o padrão WinterCG FormData.
        let photoBlob = null;
        let photoFile = null;
        let base64String = asset.base64 || null;

        try {
            // O backend aceita foto_base64 e o ImagePicker já retorna esse valor.
            // Assim evitamos fetch(uri).blob() no Android, que gera uma cópia lenta
            // via Base64 no armazenamento nativo do React Native.
            if (!base64String && asset.file && typeof Blob !== 'undefined' && asset.file instanceof Blob) {
                photoBlob = asset.file;
                photoFile = asset.file;
                base64String = await blobToBase64(photoBlob);
            }
        } catch {
            // A imagem ainda poderá ser enviada por multipart se houver um Blob válido.
        }

        // Armazena todas as representações da imagem selecionada para envio resiliente.
        setSelectedPhoto({
            uri: normalizedUri,
            name,
            type: mime,
            base64: base64String,
            blob: photoBlob,
            file: photoFile,
        });
    };

    // Abre diálogo para o usuário escolher entre tirar foto na Câmera ou selecionar da Galeria.
    const selectProfilePhoto = () => {
        Alert.alert('Foto de perfil', 'Escolha como deseja adicionar sua foto.', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Galeria', onPress: () => openImagePicker('library') },
            { text: 'Câmera', onPress: () => openImagePicker('camera') },
        ]);
    };

    // Valida o preenchimento dos campos obrigatórios antes de abrir o modal de confirmação.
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

        // Abre o modal de confirmação.
        setIsConfirmationVisible(true);
    };

    // Executa a requisição assíncrona de atualização no backend.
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
            {/* Cabeçalho com botão de voltar e título da tela. */}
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
                    {/* Botão interativo do Avatar com ícone de câmera e pré-visualização. */}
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

                    {/* Exibe indicador giratório durante o carregamento inicial dos dados. */}
                    {isLoading ? (
                        <ActivityIndicator color="#146BE8" style={styles.loading} />
                    ) : (
                        <View style={styles.form}>
                            {/* Campo de nome completo. */}
                            <Field label="Nome completo" onChangeText={(value) => updateField('name', value)} value={form.name} />
                            {/* Campo de e-mail. */}
                            <Field label="E-mail" keyboardType="email-address" onChangeText={(value) => updateField('email', value)} value={form.email} />
                            {/* Campo de registro profissional CREFITO exclusivo para fisioterapeutas. */}
                            {isTherapist && (
                                <Field
                                    autoCapitalize="characters"
                                    label="Registro Profissional (CREFITO)"
                                    onChangeText={(value) => updateField('crefito', value.toUpperCase())}
                                    placeholder="Ex: 123456-F"
                                    value={form.crefito}
                                />
                            )}
                            {/* Campo de CPF com máscara automática. */}
                            <Field label="CPF" keyboardType="numeric" maxLength={14} onChangeText={(value) => updateField('cpf', formatCpf(value))} value={form.cpf} />
                            {/* Campo de data de nascimento. */}
                            <Field
                                label="Data de nascimento"
                                onChangeText={(value) => updateField('birthDate', value)}
                                rightIcon="calendar"
                                value={form.birthDate}
                            />
                            {/* Campo de telefone. */}
                            <Field label="Telefone" keyboardType="phone-pad" onChangeText={(value) => updateField('phone', value)} value={form.phone} />

                            {/* Botão para submeter as alterações feitas. */}
                            <Pressable
                                accessibilityRole="button"
                                disabled={isSaving}
                                onPress={handleSave}
                                style={({ pressed }) => [styles.saveButton, pressed && styles.savePressed]}
                            >
                                {isSaving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveText}>Salvar alterações</Text>}
                            </Pressable>

                            {/* Botão de atalho para navegar até a alteração de senha. */}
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

                {/* Modal de diálogo para confirmação do salvamento. */}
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

// Componente auxiliar de campo com rótulo e caixa de texto estilizada.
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

// Aplica a máscara brasileira de CPF: 000.000.000-00.
function formatCpf(value) {
    return String(value)
        .replace(/\D/g, '')
        .slice(0, 11)
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

// Estilos visuais do formulário de edição de perfil e modal de confirmação.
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
