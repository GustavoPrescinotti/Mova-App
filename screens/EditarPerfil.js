// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os ícones Feather da Expo.
// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa o seletor de imagens da Expo para permitir upload da foto de perfil.
// Importa os módulos ou valores indicados: import * as ImagePicker from 'expo-image-picker';
import * as ImagePicker from 'expo-image-picker';
// Importa o React e hooks para efeitos e controle de estados locais.
// Importa os módulos ou valores indicados: import React, { useEffect, useState } from 'react';
import React, { useEffect, useState } from 'react';
// Importa os blocos de construção de interface do React Native.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Image,
    Image,
    // Continua a instrução iniciada nas linhas anteriores: Modal,
    Modal,
    // Continua a instrução iniciada nas linhas anteriores: Platform,
    Platform,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StatusBar,
    StatusBar,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa SafeAreaView para respeitar os limites de tela no topo e laterais.
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa o cabeçalho padronizado do aplicativo.
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa as funções de serviço para consulta e atualização de perfil do usuário.
// Importa os módulos ou valores indicados: import { getUserProfile, updateUserProfile } from '../services/usuario/perfil';
import { getUserProfile, updateUserProfile } from '../services/usuario/perfil';
// Importa a leitura da sessão armazenada localmente no aparelho.
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Resolve extensão e tipo MIME válidos a partir do asset retornado pelo seletor de imagens.
// Define uma função para agrupar este comportamento: function resolveImageDetails(asset) {
function resolveImageDetails(asset) {
    // Declara ou atualiza os dados usados por este trecho: let ext = 'jpg';
    let ext = 'jpg';
    // Declara ou atualiza os dados usados por este trecho: let mime = 'image/jpeg';
    let mime = 'image/jpeg';

    // Controla este caminho condicional: if (asset?.mimeType) {
    if (asset?.mimeType) {
        // Declara ou atualiza os dados usados por este trecho: const mimeLower = String(asset.mimeType).toLowerCase();
        const mimeLower = String(asset.mimeType).toLowerCase();
        // Controla este caminho condicional: if (mimeLower.includes('png')) {
        if (mimeLower.includes('png')) {
            // Atribui o valor calculado a partir desta expressão: ext = 'png';
            ext = 'png';
            // Atribui o valor calculado a partir desta expressão: mime = 'image/png';
            mime = 'image/png';
        // Continua a instrução iniciada nas linhas anteriores: } else if (mimeLower.includes('webp')) {
        } else if (mimeLower.includes('webp')) {
            // Atribui o valor calculado a partir desta expressão: ext = 'webp';
            ext = 'webp';
            // Atribui o valor calculado a partir desta expressão: mime = 'image/webp';
            mime = 'image/webp';
        // Continua a instrução iniciada nas linhas anteriores: } else if (mimeLower.includes('gif')) {
        } else if (mimeLower.includes('gif')) {
            // Atribui o valor calculado a partir desta expressão: ext = 'gif';
            ext = 'gif';
            // Atribui o valor calculado a partir desta expressão: mime = 'image/gif';
            mime = 'image/gif';
        // Continua a instrução iniciada nas linhas anteriores: } else if (mimeLower.includes('jpeg') || mimeLower.includes('jpg')) {
        } else if (mimeLower.includes('jpeg') || mimeLower.includes('jpg')) {
            // Atribui o valor calculado a partir desta expressão: ext = 'jpg';
            ext = 'jpg';
            // Atribui o valor calculado a partir desta expressão: mime = 'image/jpeg';
            mime = 'image/jpeg';
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: } else if (asset?.uri) {
    } else if (asset?.uri) {
        // Declara ou atualiza os dados usados por este trecho: const cleanUri = String(asset.uri).split('?')[0].split('#')[0];
        const cleanUri = String(asset.uri).split('?')[0].split('#')[0];
        // Declara ou atualiza os dados usados por este trecho: const lastSegment = cleanUri.split('/').pop() || '';
        const lastSegment = cleanUri.split('/').pop() || '';
        // Declara ou atualiza os dados usados por este trecho: const dotIndex = lastSegment.lastIndexOf('.');
        const dotIndex = lastSegment.lastIndexOf('.');
        // Controla este caminho condicional: if (dotIndex !== -1) {
        if (dotIndex !== -1) {
            // Declara ou atualiza os dados usados por este trecho: const rawExt = lastSegment.slice(dotIndex + 1).toLowerCase();
            const rawExt = lastSegment.slice(dotIndex + 1).toLowerCase();
            // Controla este caminho condicional: if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(rawExt)) {
            if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(rawExt)) {
                // Atribui o valor calculado a partir desta expressão: ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
                ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
                // Atribui o valor calculado a partir desta expressão: mime = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
                mime = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const name = asset?.fileName || `perfil_${Date.now()}.${ext}`;
    const name = asset?.fileName || `perfil_${Date.now()}.${ext}`;
    // Devolve o resultado desta função: return { ext, mime, name };
    return { ext, mime, name };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Converte um objeto Blob em string Base64 caso o seletor não a forneça diretamente.
// Define uma função para agrupar este comportamento: function blobToBase64(blob) {
function blobToBase64(blob) {
    // Devolve o resultado desta função: return new Promise((resolve) => {
    return new Promise((resolve) => {
        // Se o Blob ou o FileReader não estiverem disponíveis, encerra com nulo.
        // Controla este caminho condicional: if (!blob || typeof FileReader === 'undefined') {
        if (!blob || typeof FileReader === 'undefined') {
            // Continua a instrução iniciada nas linhas anteriores: resolve(null);
            resolve(null);
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Instancia o leitor assíncrono de arquivos da web/mobile.
        // Declara ou atualiza os dados usados por este trecho: const reader = new FileReader();
        const reader = new FileReader();
        // Dispara ao concluir a leitura em formato DataURL.
        // Atribui o valor calculado a partir desta expressão: reader.onloadend = () => {
        reader.onloadend = () => {
            // Declara ou atualiza os dados usados por este trecho: const result = reader.result;
            const result = reader.result;
            // Controla este caminho condicional: if (typeof result === 'string') {
            if (typeof result === 'string') {
                // Remove o prefixo 'data:image/...;base64,' se existir.
                // Declara ou atualiza os dados usados por este trecho: const base64Part = result.includes(',') ? result.split(',')[1] : result;
                const base64Part = result.includes(',') ? result.split(',')[1] : result;
                // Continua a instrução iniciada nas linhas anteriores: resolve(base64Part);
                resolve(base64Part);
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Continua a instrução iniciada nas linhas anteriores: resolve(null);
                resolve(null);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Em caso de erro na leitura, resolve com nulo de forma resiliente.
        // Atribui o valor calculado a partir desta expressão: reader.onerror = () => resolve(null);
        reader.onerror = () => resolve(null);
        // Continua a instrução iniciada nas linhas anteriores: reader.readAsDataURL(blob);
        reader.readAsDataURL(blob);
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Valores padrão iniciais do formulário caso ainda não tenham sido carregados.
// Declara ou atualiza os dados usados por este trecho: const DEFAULT_FORM = {
const DEFAULT_FORM = {
    // Continua a instrução iniciada nas linhas anteriores: name: 'Usuário',
    name: 'Usuário',
    // Continua a instrução iniciada nas linhas anteriores: email: 'usuario@mova.com',
    email: 'usuario@mova.com',
    // Continua a instrução iniciada nas linhas anteriores: cpf: '',
    cpf: '',
    // Continua a instrução iniciada nas linhas anteriores: crefito: '',
    crefito: '',
    // Continua a instrução iniciada nas linhas anteriores: birthDate: '15/04/1990',
    birthDate: '15/04/1990',
    // Continua a instrução iniciada nas linhas anteriores: phone: '(11) 99999-9999',
    phone: '(11) 99999-9999',
// Fecha a estrutura aberta nas linhas anteriores.
};

// Tela de edição de dados pessoais e profissionais (CREFITO) com upload de foto de perfil.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EditarPerfil({ navigation, route }) {
export default function EditarPerfil({ navigation, route }) {
    // Estado unificado com todos os campos de texto do cadastro.
    // Declara ou atualiza os dados usados por este trecho: const [form, setForm] = useState({
    const [form, setForm] = useState({
        // Continua a instrução iniciada nas linhas anteriores: ...DEFAULT_FORM,
        ...DEFAULT_FORM,
        // Continua a instrução iniciada nas linhas anteriores: name: route?.params?.nome || DEFAULT_FORM.name,
        name: route?.params?.nome || DEFAULT_FORM.name,
        // Continua a instrução iniciada nas linhas anteriores: email: route?.params?.email || DEFAULT_FORM.email,
        email: route?.params?.email || DEFAULT_FORM.email,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Identifica se o usuário logado é fisioterapeuta para exibir o campo CREFITO.
    // Declara ou atualiza os dados usados por este trecho: const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    const [isTherapist, setIsTherapist] = useState(Boolean(route?.params?.isFisioterapeuta));
    // Controla o carregamento inicial dos dados vindos do backend.
    // Declara ou atualiza os dados usados por este trecho: const [isLoading, setIsLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    // Controla o estado de envio durante a chamada assíncrona de salvamento.
    // Declara ou atualiza os dados usados por este trecho: const [isSaving, setIsSaving] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    // Controla a visibilidade do modal de confirmação antes de salvar.
    // Declara ou atualiza os dados usados por este trecho: const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);
    const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);
    // Guarda a URI da foto exibida na interface.
    // Declara ou atualiza os dados usados por este trecho: const [profilePhoto, setProfilePhoto] = useState(null);
    const [profilePhoto, setProfilePhoto] = useState(null);
    // Guarda o arquivo ou objeto de imagem preparado para envio multipart/form-data.
    // Declara ou atualiza os dados usados por este trecho: const [selectedPhoto, setSelectedPhoto] = useState(null);
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    // Carrega os dados reais do perfil e da sessão ao montar a tela.
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let isMounted = true;
        let isMounted = true;

        // Define uma função para agrupar este comportamento: async function loadUser() {
        async function loadUser() {
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Recupera sessão e perfil de forma assíncrona.
                // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
                const session = await getSession();
                // Declara ou atualiza os dados usados por este trecho: const profile = await getUserProfile();
                const profile = await getUserProfile();

                // Controla este caminho condicional: if (isMounted) {
                if (isMounted) {
                    // Detecta se o usuário é fisioterapeuta exclusivamente pelo tipo de perfil ou parâmetro de navegação.
                    // Declara ou atualiza os dados usados por este trecho: const therapistDetected =
                    const therapistDetected =
                        // Continua a instrução iniciada nas linhas anteriores: session?.user?.profileType === 1 ||
                        session?.user?.profileType === 1 ||
                        // Continua a instrução iniciada nas linhas anteriores: Boolean(route?.params?.isFisioterapeuta);
                        Boolean(route?.params?.isFisioterapeuta);

                    // Continua a instrução iniciada nas linhas anteriores: setIsTherapist(therapistDetected);
                    setIsTherapist(therapistDetected);
                    // Atualiza os campos do formulário com os dados retornados pelo backend.
                    // Continua a instrução iniciada nas linhas anteriores: setForm((currentForm) => ({
                    setForm((currentForm) => ({
                        // Continua a instrução iniciada nas linhas anteriores: ...currentForm,
                        ...currentForm,
                        // Continua a instrução iniciada nas linhas anteriores: name: profile?.nome || session?.user?.name || currentForm.name,
                        name: profile?.nome || session?.user?.name || currentForm.name,
                        // Continua a instrução iniciada nas linhas anteriores: email: profile?.email || session?.user?.email || currentForm.email,
                        email: profile?.email || session?.user?.email || currentForm.email,
                        // Continua a instrução iniciada nas linhas anteriores: cpf: formatCpf(profile?.cpf || ''),
                        cpf: formatCpf(profile?.cpf || ''),
                        // Continua a instrução iniciada nas linhas anteriores: crefito: profile?.crefito || '',
                        crefito: profile?.crefito || '',
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }));
                    // Atualiza a foto de perfil cadastrada se houver.
                    // Continua a instrução iniciada nas linhas anteriores: setProfilePhoto(profile?.foto_perfil || null);
                    setProfilePhoto(profile?.foto_perfil || null);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
            } catch (error) {
                // Controla este caminho condicional: if (isMounted) {
                if (isMounted) {
                    // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível carregar o perfil', error.message);
                    Alert.alert('Não foi possível carregar o perfil', error.message);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: } finally {
            } finally {
                // Controla este caminho condicional: if (isMounted) {
                if (isMounted) {
                    // Continua a instrução iniciada nas linhas anteriores: setIsLoading(false);
                    setIsLoading(false);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: loadUser();
        loadUser();

        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: isMounted = false;
            isMounted = false;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [route?.params?.isFisioterapeuta]);
    }, [route?.params?.isFisioterapeuta]);

    // Atualiza um campo específico no estado do formulário.
    // Declara ou atualiza os dados usados por este trecho: const updateField = (field, value) => {
    const updateField = (field, value) => {
        // Continua a instrução iniciada nas linhas anteriores: setForm((currentForm) => ({ ...currentForm, [field]: value }));
        setForm((currentForm) => ({ ...currentForm, [field]: value }));
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Abre a galeria de imagens ou a câmera do celular com validação de permissões.
    // Declara ou atualiza os dados usados por este trecho: const openImagePicker = async (source) => {
    const openImagePicker = async (source) => {
        // Solicita a permissão adequada conforme a origem escolhida.
        // Declara ou atualiza os dados usados por este trecho: const permission = source === 'camera'
        const permission = source === 'camera'
            // Continua a instrução iniciada nas linhas anteriores: ? await ImagePicker.requestCameraPermissionsAsync()
            ? await ImagePicker.requestCameraPermissionsAsync()
            // Continua a instrução iniciada nas linhas anteriores: : await ImagePicker.requestMediaLibraryPermissionsAsync();
            : await ImagePicker.requestMediaLibraryPermissionsAsync();

        // Controla este caminho condicional: if (!permission.granted) {
        if (!permission.granted) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Permissão necessária', `Permita o acesso ${source === 'camera' ? 'à câmera' : 'às fotos'} para at
            Alert.alert('Permissão necessária', `Permita o acesso ${source === 'camera' ? 'à câmera' : 'às fotos'} para atualizar sua imagem de perfil.`);
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Opções de recorte quadrado 1:1, compressão otimizada e extração base64.
        // Declara ou atualiza os dados usados por este trecho: const options = {
        const options = {
            // Continua a instrução iniciada nas linhas anteriores: allowsEditing: true,
            allowsEditing: true,
            // Continua a instrução iniciada nas linhas anteriores: aspect: [1, 1],
            aspect: [1, 1],
            // Continua a instrução iniciada nas linhas anteriores: mediaTypes: ['images'],
            mediaTypes: ['images'],
            // Continua a instrução iniciada nas linhas anteriores: quality: 0.7,
            quality: 0.7,
            // Continua a instrução iniciada nas linhas anteriores: base64: true,
            base64: true,
        // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Abre o seletor nativo da plataforma.
        // Declara ou atualiza os dados usados por este trecho: const result = source === 'camera'
        const result = source === 'camera'
            // Continua a instrução iniciada nas linhas anteriores: ? await ImagePicker.launchCameraAsync(options)
            ? await ImagePicker.launchCameraAsync(options)
            // Continua a instrução iniciada nas linhas anteriores: : await ImagePicker.launchImageLibraryAsync(options);
            : await ImagePicker.launchImageLibraryAsync(options);

        // Se o usuário cancelou a escolha, não faz nada.
        // Controla este caminho condicional: if (result.canceled || !result.assets?.[0]) {
        if (result.canceled || !result.assets?.[0]) {
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Obtém o primeiro arquivo selecionado e identifica nome e tipo MIME seguros.
        // Declara ou atualiza os dados usados por este trecho: const asset = result.assets[0];
        const asset = result.assets[0];
        // Declara ou atualiza os dados usados por este trecho: const { mime, name } = resolveImageDetails(asset);
        const { mime, name } = resolveImageDetails(asset);

        // Atualiza a pré-visualização na interface imediatamente.
        // Continua a instrução iniciada nas linhas anteriores: setProfilePhoto(asset.uri);
        setProfilePhoto(asset.uri);

        // Normaliza a URI para o sistema Android caso necessário.
        // Declara ou atualiza os dados usados por este trecho: let normalizedUri = asset.uri;
        let normalizedUri = asset.uri;
        // Controla este caminho condicional: if (
        if (
            // Atribui o valor calculado a partir desta expressão: Platform.OS === 'android' &&
            Platform.OS === 'android' &&
            // Continua a instrução iniciada nas linhas anteriores: !normalizedUri.startsWith('file://') &&
            !normalizedUri.startsWith('file://') &&
            // Continua a instrução iniciada nas linhas anteriores: !normalizedUri.startsWith('content://')
            !normalizedUri.startsWith('content://')
        // Continua a instrução iniciada nas linhas anteriores: ) {
        ) {
            // Atribui o valor calculado a partir desta expressão: normalizedUri = `file://${normalizedUri}`;
            normalizedUri = `file://${normalizedUri}`;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Prepara os dados de imagem em formato compatível com o padrão WinterCG FormData.
        // Declara ou atualiza os dados usados por este trecho: let photoBlob = null;
        let photoBlob = null;
        // Declara ou atualiza os dados usados por este trecho: let photoFile = null;
        let photoFile = null;
        // Declara ou atualiza os dados usados por este trecho: let base64String = asset.base64 || null;
        let base64String = asset.base64 || null;

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // O backend aceita foto_base64 e o ImagePicker já retorna esse valor.
            // Assim evitamos fetch(uri).blob() no Android, que gera uma cópia lenta
            // via Base64 no armazenamento nativo do React Native.
            // Controla este caminho condicional: if (!base64String && asset.file && typeof Blob !== 'undefined' && asset.file instanceof Blob) {
            if (!base64String && asset.file && typeof Blob !== 'undefined' && asset.file instanceof Blob) {
                // Atribui o valor calculado a partir desta expressão: photoBlob = asset.file;
                photoBlob = asset.file;
                // Atribui o valor calculado a partir desta expressão: photoFile = asset.file;
                photoFile = asset.file;
                // Atribui o valor calculado a partir desta expressão: base64String = await blobToBase64(photoBlob);
                base64String = await blobToBase64(photoBlob);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // A imagem ainda poderá ser enviada por multipart se houver um Blob válido.
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Armazena todas as representações da imagem selecionada para envio resiliente.
        // Continua a instrução iniciada nas linhas anteriores: setSelectedPhoto({
        setSelectedPhoto({
            // Continua a instrução iniciada nas linhas anteriores: uri: normalizedUri,
            uri: normalizedUri,
            // Continua a instrução iniciada nas linhas anteriores: name,
            name,
            // Continua a instrução iniciada nas linhas anteriores: type: mime,
            type: mime,
            // Continua a instrução iniciada nas linhas anteriores: base64: base64String,
            base64: base64String,
            // Continua a instrução iniciada nas linhas anteriores: blob: photoBlob,
            blob: photoBlob,
            // Continua a instrução iniciada nas linhas anteriores: file: photoFile,
            file: photoFile,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Abre diálogo para o usuário escolher entre tirar foto na Câmera ou selecionar da Galeria.
    // Declara ou atualiza os dados usados por este trecho: const selectProfilePhoto = () => {
    const selectProfilePhoto = () => {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Foto de perfil', 'Escolha como deseja adicionar sua foto.', [
        Alert.alert('Foto de perfil', 'Escolha como deseja adicionar sua foto.', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
            { text: 'Cancelar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Galeria', onPress: () => openImagePicker('library') },
            { text: 'Galeria', onPress: () => openImagePicker('library') },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Câmera', onPress: () => openImagePicker('camera') },
            { text: 'Câmera', onPress: () => openImagePicker('camera') },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Valida o preenchimento dos campos obrigatórios antes de abrir o modal de confirmação.
    // Declara ou atualiza os dados usados por este trecho: const handleSave = () => {
    const handleSave = () => {
        // Controla este caminho condicional: if (!form.name.trim() || !form.email.trim()) {
        if (!form.name.trim() || !form.email.trim()) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Dados incompletos', 'Preencha seu nome completo e e-mail.');
            Alert.alert('Dados incompletos', 'Preencha seu nome completo e e-mail.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (form.cpf.replace(/\D/g, '').length !== 11) {
        if (form.cpf.replace(/\D/g, '').length !== 11) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            Alert.alert('CPF inválido', 'Digite os 11 números do CPF.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (isTherapist && !form.crefito?.trim()) {
        if (isTherapist && !form.crefito?.trim()) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('CREFITO obrigatório', 'Informe o seu registro profissional (CREFITO).');
            Alert.alert('CREFITO obrigatório', 'Informe o seu registro profissional (CREFITO).');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Abre o modal de confirmação.
        // Continua a instrução iniciada nas linhas anteriores: setIsConfirmationVisible(true);
        setIsConfirmationVisible(true);
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Executa a requisição assíncrona de atualização no backend.
    // Declara ou atualiza os dados usados por este trecho: const confirmSave = async () => {
    const confirmSave = async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setIsSaving(true);
            setIsSaving(true);
            // Aguarda a conclusão da operação assíncrona: await updateUserProfile({
            await updateUserProfile({
                // Continua a instrução iniciada nas linhas anteriores: name: form.name,
                name: form.name,
                // Continua a instrução iniciada nas linhas anteriores: email: form.email,
                email: form.email,
                // Continua a instrução iniciada nas linhas anteriores: cpf: form.cpf,
                cpf: form.cpf,
                // Continua a instrução iniciada nas linhas anteriores: crefito: isTherapist ? form.crefito : undefined,
                crefito: isTherapist ? form.crefito : undefined,
                // Continua a instrução iniciada nas linhas anteriores: photo: selectedPhoto,
                photo: selectedPhoto,
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Continua a instrução iniciada nas linhas anteriores: setIsConfirmationVisible(false);
            setIsConfirmationVisible(false);
            // Continua a instrução iniciada nas linhas anteriores: navigation?.goBack();
            navigation?.goBack();
        // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
        } catch (error) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível salvar', error.message || 'Tente novamente em instantes.');
            Alert.alert('Não foi possível salvar', error.message || 'Tente novamente em instantes.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setIsSaving(false);
            setIsSaving(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F6F9FD" />
            {/* Cabeçalho com botão de voltar e título da tela. */}
            <ScreenHeader navigation={navigation} title="Editar perfil" />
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
                                // Insere este elemento na interface: <Image source={{ uri: profilePhoto }} style={styles.avatarImage} />
                                <Image source={{ uri: profilePhoto }} style={styles.avatarImage} />
                            // Continua a instrução iniciada nas linhas anteriores: ) : (
                            ) : (
                                // Insere este elemento na interface: <Feather color="#146BE8" name="user" size={54} strokeWidth={2.2} />
                                <Feather color="#146BE8" name="user" size={54} strokeWidth={2.2} />
                            )}
                        </View>
                        <View style={styles.cameraBadge}>
                            <Feather color="#FFFFFF" name="camera" size={17} strokeWidth={2.4} />
                        </View>
                    </Pressable>

                    {/* Exibe indicador giratório durante o carregamento inicial dos dados. */}
                    {isLoading ? (
                        // Insere este elemento na interface: <ActivityIndicator color="#146BE8" style={styles.loading} />
                        <ActivityIndicator color="#146BE8" style={styles.loading} />
                    // Continua a instrução iniciada nas linhas anteriores: ) : (
                    ) : (
                        <View style={styles.form}>
                            {/* Campo de nome completo. */}
                            <Field label="Nome completo" onChangeText={(value) => updateField('name', value)} value={form.name} />
                            {/* Campo de e-mail. */}
                            <Field label="E-mail" keyboardType="email-address" onChangeText={(value) => updateField('email', value)} value={form.email} />
                            {/* Campo de registro profissional CREFITO exclusivo para fisioterapeutas. */}
                            {isTherapist && (
                                // Insere este elemento na interface: <Field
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
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Componente auxiliar de campo com rótulo e caixa de texto estilizada.
// Define uma função para agrupar este comportamento: function Field({ label, rightIcon, ...inputProps }) {
function Field({ label, rightIcon, ...inputProps }) {
    // Devolve o resultado desta função: return (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Aplica a máscara brasileira de CPF: 000.000.000-00.
// Define uma função para agrupar este comportamento: function formatCpf(value) {
function formatCpf(value) {
    // Devolve o resultado desta função: return String(value)
    return String(value)
        // Continua a instrução iniciada nas linhas anteriores: .replace(/\D/g, '')
        .replace(/\D/g, '')
        // Continua a instrução iniciada nas linhas anteriores: .slice(0, 11)
        .slice(0, 11)
        // Continua a instrução iniciada nas linhas anteriores: .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        // Continua a instrução iniciada nas linhas anteriores: .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        // Continua a instrução iniciada nas linhas anteriores: .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Estilos visuais do formulário de edição de perfil e modal de confirmação.
// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: container: { flex: 1, backgroundColor: '#F6F9FD' },
    container: { flex: 1, backgroundColor: '#F6F9FD' },
    // Continua a instrução iniciada nas linhas anteriores: content: { paddingBottom: 36, paddingHorizontal: 20, paddingTop: 10 },
    content: { paddingBottom: 36, paddingHorizontal: 20, paddingTop: 10 },
    // Continua a instrução iniciada nas linhas anteriores: avatarWrapper: { alignSelf: 'center', height: 103, marginBottom: 24, position: 'relative', width: 103 },
    avatarWrapper: { alignSelf: 'center', height: 103, marginBottom: 24, position: 'relative', width: 103 },
    // Continua a instrução iniciada nas linhas anteriores: avatar: { alignItems: 'center', backgroundColor: '#EAF2FF', borderColor: '#C4D4E9', borderRadius: 50, borderWi
    avatar: { alignItems: 'center', backgroundColor: '#EAF2FF', borderColor: '#C4D4E9', borderRadius: 50, borderWidth: 1.4, height: 96, justifyContent: 'center', width: 96 },
    // Continua a instrução iniciada nas linhas anteriores: avatarImage: { borderRadius: 48, height: '100%', width: '100%' },
    avatarImage: { borderRadius: 48, height: '100%', width: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: cameraBadge: { alignItems: 'center', backgroundColor: '#146BE8', borderColor: '#F6F9FD', borderRadius: 17, bor
    cameraBadge: { alignItems: 'center', backgroundColor: '#146BE8', borderColor: '#F6F9FD', borderRadius: 17, borderWidth: 2, bottom: 0, height: 34, justifyContent: 'center', position: 'absolute', right: 0, width: 34 },
    // Continua a instrução iniciada nas linhas anteriores: loading: { marginTop: 118 },
    loading: { marginTop: 118 },
    // Continua a instrução iniciada nas linhas anteriores: form: { width: '100%' },
    form: { width: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: fieldGroup: { marginBottom: 15 },
    fieldGroup: { marginBottom: 15 },
    // Continua a instrução iniciada nas linhas anteriores: label: { color: '#0B1B3B', fontSize: 13, fontWeight: '800', marginBottom: 7 },
    label: { color: '#0B1B3B', fontSize: 13, fontWeight: '800', marginBottom: 7 },
    // Continua a instrução iniciada nas linhas anteriores: inputBox: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#CBD6E3', borderRadius: 9, borderW
    inputBox: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#CBD6E3', borderRadius: 9, borderWidth: 1.2, flexDirection: 'row', height: 50, paddingHorizontal: 14 },
    // Continua a instrução iniciada nas linhas anteriores: input: { color: '#35445C', flex: 1, fontSize: 14, height: '100%', padding: 0 },
    input: { color: '#35445C', flex: 1, fontSize: 14, height: '100%', padding: 0 },
    // Continua a instrução iniciada nas linhas anteriores: saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, height: 52, justifyContent:
    saveButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 10, height: 52, justifyContent: 'center', marginTop: 5 },
    // Continua a instrução iniciada nas linhas anteriores: savePressed: { backgroundColor: '#0F5FCF' },
    savePressed: { backgroundColor: '#0F5FCF' },
    // Continua a instrução iniciada nas linhas anteriores: saveText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    saveText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: changePasswordButton: { alignItems: 'center', alignSelf: 'center', justifyContent: 'center', marginTop: 14, mi
    changePasswordButton: { alignItems: 'center', alignSelf: 'center', justifyContent: 'center', marginTop: 14, minHeight: 44, paddingHorizontal: 16 },
    // Continua a instrução iniciada nas linhas anteriores: changePasswordPressed: { opacity: 0.65 },
    changePasswordPressed: { opacity: 0.65 },
    // Continua a instrução iniciada nas linhas anteriores: changePasswordText: { color: '#146BE8', fontSize: 14, fontWeight: '800' },
    changePasswordText: { color: '#146BE8', fontSize: 14, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: modalOverlay: {
    modalOverlay: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: 'rgba(17, 24, 39, 0.52)',
        backgroundColor: 'rgba(17, 24, 39, 0.52)',
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 38,
        paddingHorizontal: 38,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: confirmationDialog: {
    confirmationDialog: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#FFFFFF',
        backgroundColor: '#FFFFFF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 18,
        borderRadius: 18,
        // Continua a instrução iniciada nas linhas anteriores: paddingBottom: 18,
        paddingBottom: 18,
        // Continua a instrução iniciada nas linhas anteriores: paddingHorizontal: 18,
        paddingHorizontal: 18,
        // Continua a instrução iniciada nas linhas anteriores: paddingTop: 24,
        paddingTop: 24,
        // Continua a instrução iniciada nas linhas anteriores: width: '100%',
        width: '100%',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: questionIcon: {
    questionIcon: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: backgroundColor: '#EAF2FF',
        backgroundColor: '#EAF2FF',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 22,
        borderRadius: 22,
        // Continua a instrução iniciada nas linhas anteriores: height: 44,
        height: 44,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
        // Continua a instrução iniciada nas linhas anteriores: width: 44,
        width: 44,
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: questionMark: { color: '#146BE8', fontSize: 25, fontWeight: '800' },
    questionMark: { color: '#146BE8', fontSize: 25, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: confirmationTitle: { color: '#0B1B3B', fontSize: 19, fontWeight: '800', marginTop: 12 },
    confirmationTitle: { color: '#0B1B3B', fontSize: 19, fontWeight: '800', marginTop: 12 },
    // Continua a instrução iniciada nas linhas anteriores: confirmationText: { color: '#667085', fontSize: 13, lineHeight: 19, marginTop: 10, textAlign: 'center' },
    confirmationText: { color: '#667085', fontSize: 13, lineHeight: 19, marginTop: 10, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: confirmationActions: { flexDirection: 'row', gap: 16, marginTop: 25, width: '100%' },
    confirmationActions: { flexDirection: 'row', gap: 16, marginTop: 25, width: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: cancelConfirmationButton: {
    cancelConfirmationButton: {
        // Continua a instrução iniciada nas linhas anteriores: alignItems: 'center',
        alignItems: 'center',
        // Continua a instrução iniciada nas linhas anteriores: borderColor: '#CDD8E6',
        borderColor: '#CDD8E6',
        // Continua a instrução iniciada nas linhas anteriores: borderRadius: 8,
        borderRadius: 8,
        // Continua a instrução iniciada nas linhas anteriores: borderWidth: 1.2,
        borderWidth: 1.2,
        // Continua a instrução iniciada nas linhas anteriores: flex: 1,
        flex: 1,
        // Continua a instrução iniciada nas linhas anteriores: height: 48,
        height: 48,
        // Continua a instrução iniciada nas linhas anteriores: justifyContent: 'center',
        justifyContent: 'center',
    // Fecha a estrutura aberta nas linhas anteriores.
    },
    // Continua a instrução iniciada nas linhas anteriores: cancelConfirmationPressed: { backgroundColor: '#F8FAFC' },
    cancelConfirmationPressed: { backgroundColor: '#F8FAFC' },
    // Continua a instrução iniciada nas linhas anteriores: cancelConfirmationText: { color: '#46546A', fontSize: 13, fontWeight: '800' },
    cancelConfirmationText: { color: '#46546A', fontSize: 13, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: confirmButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 8, flex: 1, height: 48, justi
    confirmButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 8, flex: 1, height: 48, justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: confirmButtonPressed: { backgroundColor: '#0F5FCF' },
    confirmButtonPressed: { backgroundColor: '#0F5FCF' },
    // Continua a instrução iniciada nas linhas anteriores: confirmButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    confirmButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
// Fecha a estrutura aberta nas linhas anteriores.
});
