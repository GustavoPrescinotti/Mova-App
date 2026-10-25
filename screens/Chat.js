// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import * as DocumentPicker from 'expo-document-picker';
import * as DocumentPicker from 'expo-document-picker';
// Importa os módulos ou valores indicados: import { Directory, File, Paths } from 'expo-file-system';
import { Directory, File, Paths } from 'expo-file-system';
// Importa os módulos ou valores indicados: import * as ImagePicker from 'expo-image-picker';
import * as ImagePicker from 'expo-image-picker';
// Importa os módulos ou valores indicados: import * as Sharing from 'expo-sharing';
import * as Sharing from 'expo-sharing';
// Importa os módulos ou valores indicados: import React, { useCallback, useEffect, useState } from 'react';
import React, { useCallback, useEffect, useState } from 'react';
// Importa os módulos ou valores indicados: import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Linking, Modal, Platform, StyleSh
import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Linking, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import { io } from 'socket.io-client';
import { io } from 'socket.io-client';
// Importa os módulos ou valores indicados: import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
import MenuFisioterapeuta from '../components/MenuFisioterapeuta/MenuFisioterapeuta';
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa os módulos ou valores indicados: import { API_URL } from '../services/api';
import { API_URL } from '../services/api';
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../services/authenticatedApi';
import { authenticatedRequest, jsonBody } from '../services/authenticatedApi';
// Importa os módulos ou valores indicados: import { getDeviceMetadata, getSession } from '../services/usuario/usuarioStorage';
import { getDeviceMetadata, getSession } from '../services/usuario/usuarioStorage';

// Define uma função para agrupar este comportamento: function formatarData(data) {
function formatarData(data) {
    // Controla este caminho condicional: if (!data) return '';
    if (!data) return '';
    // Devolve o resultado desta função: return new Date(data).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute
    return new Date(data).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function mensagemLonga(texto) {
function mensagemLonga(texto) {
    // Devolve o resultado desta função: return String(texto || '').split('\n').length >= 6 || String(texto || '').length > 360;
    return String(texto || '').split('\n').length >= 6 || String(texto || '').length > 360;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function Chat({ navigation }) {
export default function Chat({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const insets = useSafeAreaInsets();
    const insets = useSafeAreaInsets();
    // Declara ou atualiza os dados usados por este trecho: const [conversas, setConversas] = useState([]);
    const [conversas, setConversas] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [atual, setAtual] = useState(null);
    const [atual, setAtual] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [mensagens, setMensagens] = useState([]);
    const [mensagens, setMensagens] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [texto, setTexto] = useState('');
    const [texto, setTexto] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [sessao, setSessao] = useState(null);
    const [sessao, setSessao] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [erro, setErro] = useState('');
    const [erro, setErro] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [menu, setMenu] = useState(null);
    const [menu, setMenu] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [respondendo, setRespondendo] = useState(null);
    const [respondendo, setRespondendo] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [editando, setEditando] = useState(null);
    const [editando, setEditando] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [expandidas, setExpandidas] = useState({});
    const [expandidas, setExpandidas] = useState({});
    // Declara ou atualiza os dados usados por este trecho: const [modalNova, setModalNova] = useState(false);
    const [modalNova, setModalNova] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [pacientes, setPacientes] = useState([]);
    const [pacientes, setPacientes] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [fisioterapeutas, setFisioterapeutas] = useState([]);
    const [fisioterapeutas, setFisioterapeutas] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [paciente, setPaciente] = useState(null);
    const [paciente, setPaciente] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [fisioterapeutasSelecionados, setFisioterapeutasSelecionados] = useState([]);
    const [fisioterapeutasSelecionados, setFisioterapeutasSelecionados] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [nomeGrupo, setNomeGrupo] = useState('');
    const [nomeGrupo, setNomeGrupo] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [anexo, setAnexo] = useState(null);
    const [anexo, setAnexo] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [enviando, setEnviando] = useState(false);
    const [enviando, setEnviando] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [abrindoAnexo, setAbrindoAnexo] = useState(null);
    const [abrindoAnexo, setAbrindoAnexo] = useState(null);

    // Declara ou atualiza os dados usados por este trecho: const idUsuario = Number(sessao?.user?.id);
    const idUsuario = Number(sessao?.user?.id);
    // Declara ou atualiza os dados usados por este trecho: const tipoPerfil = Number(sessao?.user?.profileType);
    const tipoPerfil = Number(sessao?.user?.profileType);
    // Declara ou atualiza os dados usados por este trecho: const fisioterapeuta = tipoPerfil === 1;
    const fisioterapeuta = tipoPerfil === 1;

    // Declara ou atualiza os dados usados por este trecho: const textoResumo = useCallback((conversa) => {
    const textoResumo = useCallback((conversa) => {
        // Controla este caminho condicional: if (!conversa.ultima_mensagem) return 'Nenhuma mensagem ainda';
        if (!conversa.ultima_mensagem) return 'Nenhuma mensagem ainda';
        // Declara ou atualiza os dados usados por este trecho: const remetente = Number(conversa.id_usuario_remetente_ultima) === idUsuario ? 'Você' : conversa.remetent
        const remetente = Number(conversa.id_usuario_remetente_ultima) === idUsuario ? 'Você' : conversa.remetente_ultima;
        // Devolve o resultado desta função: return `${remetente}: ${conversa.ultima_mensagem}`;
        return `${remetente}: ${conversa.ultima_mensagem}`;
    // Continua a instrução iniciada nas linhas anteriores: }, [idUsuario]);
    }, [idUsuario]);

    // Declara ou atualiza os dados usados por este trecho: const carregarConversas = useCallback(async () => {
    const carregarConversas = useCallback(async () => {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const dados = await authenticatedRequest('/conversas', { method: 'GET' });
            const dados = await authenticatedRequest('/conversas', { method: 'GET' });
            // Continua a instrução iniciada nas linhas anteriores: setConversas(dados.conversas || []);
            setConversas(dados.conversas || []);
        // Continua a instrução iniciada nas linhas anteriores: } catch (e) { setErro(e.message); }
        } catch (e) { setErro(e.message); }
        // Organiza o tratamento de erros neste trecho: finally { setCarregando(false); }
        finally { setCarregando(false); }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const atualizarResumo = useCallback((mensagem) => {
    const atualizarResumo = useCallback((mensagem) => {
        // Continua a instrução iniciada nas linhas anteriores: setConversas(lista => lista.map(conversa => conversa.id_conversa === mensagem.id_conversa
        setConversas(lista => lista.map(conversa => conversa.id_conversa === mensagem.id_conversa
            // Continua a instrução iniciada nas linhas anteriores: ? { ...conversa, ultima_mensagem: mensagem.mensagem || `Anexo: ${mensagem.arquivo_nome || 'arquivo'}`, id_usua
            ? { ...conversa, ultima_mensagem: mensagem.mensagem || `Anexo: ${mensagem.arquivo_nome || 'arquivo'}`, id_usuario_remetente_ultima: mensagem.id_usuario_remetente, remetente_ultima: mensagem.remetente }
            // Continua a instrução iniciada nas linhas anteriores: : conversa));
            : conversa));
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => { getSession().then(setSessao); Promise.resolve().then(carregarConversas); }, [carregarConvers
    useEffect(() => { getSession().then(setSessao); Promise.resolve().then(carregarConversas); }, [carregarConversas]);
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (!sessao?.accessToken || !API_URL) return undefined;
        if (!sessao?.accessToken || !API_URL) return undefined;
        // Declara ou atualiza os dados usados por este trecho: const socket = io(API_URL, { transports: ['websocket', 'polling'] });
        const socket = io(API_URL, { transports: ['websocket', 'polling'] });
        // Continua a instrução iniciada nas linhas anteriores: socket.emit('entrar_chat', { token: sessao.accessToken });
        socket.emit('entrar_chat', { token: sessao.accessToken });
        // Continua a instrução iniciada nas linhas anteriores: socket.on('nova_conversa', carregarConversas);
        socket.on('nova_conversa', carregarConversas);
        // Devolve o resultado desta função: return () => socket.disconnect();
        return () => socket.disconnect();
    // Continua a instrução iniciada nas linhas anteriores: }, [sessao?.accessToken, carregarConversas]);
    }, [sessao?.accessToken, carregarConversas]);
    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (!atual || !sessao?.accessToken || !API_URL) return undefined;
        if (!atual || !sessao?.accessToken || !API_URL) return undefined;
        // Continua a instrução iniciada nas linhas anteriores: authenticatedRequest(`/conversas/${atual}/mensagens`, { method: 'GET' }).then(dados => setMensagens(dados.mens
        authenticatedRequest(`/conversas/${atual}/mensagens`, { method: 'GET' }).then(dados => setMensagens(dados.mensagens || [])).catch(e => setErro(e.message));
        // Declara ou atualiza os dados usados por este trecho: const socket = io(API_URL, { transports: ['websocket', 'polling'] });
        const socket = io(API_URL, { transports: ['websocket', 'polling'] });
        // Continua a instrução iniciada nas linhas anteriores: socket.emit('entrar_conversa', { id_conversa: atual, token: sessao.accessToken });
        socket.emit('entrar_conversa', { id_conversa: atual, token: sessao.accessToken });
        // Continua a instrução iniciada nas linhas anteriores: socket.on('nova_mensagem', mensagem => { if (mensagem.id_conversa === atual) setMensagens(lista => [...lista,
        socket.on('nova_mensagem', mensagem => { if (mensagem.id_conversa === atual) setMensagens(lista => [...lista, mensagem]); atualizarResumo(mensagem); });
        // Continua a instrução iniciada nas linhas anteriores: socket.on('mensagem_editada', mensagem => { if (mensagem.id_conversa === atual) setMensagens(lista => lista.ma
        socket.on('mensagem_editada', mensagem => { if (mensagem.id_conversa === atual) setMensagens(lista => lista.map(item => item.id_mensagem === mensagem.id_mensagem ? mensagem : item.id_mensagem_respondida === mensagem.id_mensagem ? { ...item, mensagem_respondida: mensagem.mensagem, remetente_respondido: mensagem.remetente } : item)); atualizarResumo(mensagem); });
        // Devolve o resultado desta função: return () => socket.disconnect();
        return () => socket.disconnect();
    // Continua a instrução iniciada nas linhas anteriores: }, [atual, sessao?.accessToken, atualizarResumo]);
    }, [atual, sessao?.accessToken, atualizarResumo]);

    // Define uma função para agrupar este comportamento: async function abrirNovaConversa() {
    async function abrirNovaConversa() {
        // Continua a instrução iniciada nas linhas anteriores: setModalNova(true); setErro('');
        setModalNova(true); setErro('');
        // Organiza o tratamento de erros neste trecho: try { const dados = await authenticatedRequest('/conversas/contatos', { method: 'GET' }); setPacient
        try { const dados = await authenticatedRequest('/conversas/contatos', { method: 'GET' }); setPacientes(dados.pacientes || []); }
        // Organiza o tratamento de erros neste trecho: catch (e) { setErro(e.message); }
        catch (e) { setErro(e.message); }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Define uma função para agrupar este comportamento: async function selecionarPaciente(item) {
    async function selecionarPaciente(item) {
        // Continua a instrução iniciada nas linhas anteriores: setPaciente(item); setFisioterapeutasSelecionados([]);
        setPaciente(item); setFisioterapeutasSelecionados([]);
        // Organiza o tratamento de erros neste trecho: try { const dados = await authenticatedRequest(`/conversas/contatos?id_paciente=${item.id_usuario}`,
        try { const dados = await authenticatedRequest(`/conversas/contatos?id_paciente=${item.id_usuario}`, { method: 'GET' }); setFisioterapeutas(dados.fisioterapeutas || []); }
        // Organiza o tratamento de erros neste trecho: catch (e) { setErro(e.message); }
        catch (e) { setErro(e.message); }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Define uma função para agrupar este comportamento: async function criarConversa() {
    async function criarConversa() {
        // Controla este caminho condicional: if (!paciente) return setErro('Selecione um paciente.');
        if (!paciente) return setErro('Selecione um paciente.');
        // Controla este caminho condicional: if (fisioterapeutasSelecionados.length && !nomeGrupo.trim()) return setErro('Informe o nome do grupo.');
        if (fisioterapeutasSelecionados.length && !nomeGrupo.trim()) return setErro('Informe o nome do grupo.');
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const dados = await authenticatedRequest('/conversas', { method: 'POST', body: jsonBody({ participantes:
            const dados = await authenticatedRequest('/conversas', { method: 'POST', body: jsonBody({ participantes: [paciente.id_usuario, ...fisioterapeutasSelecionados], nome: nomeGrupo }) });
            // Continua a instrução iniciada nas linhas anteriores: setModalNova(false); setPaciente(null); setNomeGrupo(''); setFisioterapeutasSelecionados([]); await carregarCo
            setModalNova(false); setPaciente(null); setNomeGrupo(''); setFisioterapeutasSelecionados([]); await carregarConversas(); setAtual(dados.id_conversa);
        // Continua a instrução iniciada nas linhas anteriores: } catch (e) { setErro(e.message); }
        } catch (e) { setErro(e.message); }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Define uma função para agrupar este comportamento: async function escolherMidia() {
    async function escolherMidia() {
        // Declara ou atualiza os dados usados por este trecho: const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
        // Controla este caminho condicional: if (!permissao.granted) {
        if (!permissao.granted) {
            // Devolve o resultado desta função: return Alert.alert('Permissao necessaria', 'Permita o acesso a fotos e videos para anexar um arquivo.');
            return Alert.alert('Permissao necessaria', 'Permita o acesso a fotos e videos para anexar um arquivo.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const resultado = await ImagePicker.launchImageLibraryAsync({
        const resultado = await ImagePicker.launchImageLibraryAsync({
            // Continua a instrução iniciada nas linhas anteriores: mediaTypes: ['images', 'videos'],
            mediaTypes: ['images', 'videos'],
            // Continua a instrução iniciada nas linhas anteriores: quality: 0.9,
            quality: 0.9,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Controla este caminho condicional: if (!resultado.canceled && resultado.assets?.[0]) {
        if (!resultado.canceled && resultado.assets?.[0]) {
            // Declara ou atualiza os dados usados por este trecho: const arquivo = resultado.assets[0];
            const arquivo = resultado.assets[0];
            // Controla este caminho condicional: if (arquivo.fileSize && arquivo.fileSize > 25 * 1024 * 1024) {
            if (arquivo.fileSize && arquivo.fileSize > 25 * 1024 * 1024) {
                // Devolve o resultado desta função: return Alert.alert('Arquivo muito grande', 'O anexo deve ter no maximo 25 MB.');
                return Alert.alert('Arquivo muito grande', 'O anexo deve ter no maximo 25 MB.');
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Declara ou atualiza os dados usados por este trecho: const extensaoPadrao = arquivo.type === 'video' ? '.mp4' : '.jpg';
            const extensaoPadrao = arquivo.type === 'video' ? '.mp4' : '.jpg';
            // Continua a instrução iniciada nas linhas anteriores: setAnexo({
            setAnexo({
                // Continua a instrução iniciada nas linhas anteriores: uri: arquivo.uri,
                uri: arquivo.uri,
                // Continua a instrução iniciada nas linhas anteriores: name: arquivo.fileName || `midia-${Date.now()}${extensaoPadrao}`,
                name: arquivo.fileName || `midia-${Date.now()}${extensaoPadrao}`,
                // Continua a instrução iniciada nas linhas anteriores: mimeType: arquivo.mimeType || (arquivo.type === 'video' ? 'video/mp4' : 'image/jpeg'),
                mimeType: arquivo.mimeType || (arquivo.type === 'video' ? 'video/mp4' : 'image/jpeg'),
                // Continua a instrução iniciada nas linhas anteriores: size: arquivo.fileSize || null,
                size: arquivo.fileSize || null,
                // Continua a instrução iniciada nas linhas anteriores: file: arquivo.file || null,
                file: arquivo.file || null,
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function escolherDocumento() {
    async function escolherDocumento() {
        // Declara ou atualiza os dados usados por este trecho: const resultado = await DocumentPicker.getDocumentAsync({
        const resultado = await DocumentPicker.getDocumentAsync({
            // Continua a instrução iniciada nas linhas anteriores: type: [
            type: [
                // Continua a instrução iniciada nas linhas anteriores: 'application/pdf',
                'application/pdf',
                // Continua a instrução iniciada nas linhas anteriores: 'application/msword',
                'application/msword',
                // Continua a instrução iniciada nas linhas anteriores: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                // Continua a instrução iniciada nas linhas anteriores: 'application/vnd.ms-excel',
                'application/vnd.ms-excel',
                // Continua a instrução iniciada nas linhas anteriores: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                // Continua a instrução iniciada nas linhas anteriores: 'application/vnd.ms-powerpoint',
                'application/vnd.ms-powerpoint',
                // Continua a instrução iniciada nas linhas anteriores: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                // Continua a instrução iniciada nas linhas anteriores: 'text/plain',
                'text/plain',
                // Continua a instrução iniciada nas linhas anteriores: 'text/csv',
                'text/csv',
                // Continua a instrução iniciada nas linhas anteriores: 'application/zip',
                'application/zip',
            // Fecha a estrutura aberta nas linhas anteriores.
            ],
            // Continua a instrução iniciada nas linhas anteriores: copyToCacheDirectory: true,
            copyToCacheDirectory: true,
            // Continua a instrução iniciada nas linhas anteriores: multiple: false,
            multiple: false,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
        // Controla este caminho condicional: if (!resultado.canceled && resultado.assets?.[0]) {
        if (!resultado.canceled && resultado.assets?.[0]) {
            // Declara ou atualiza os dados usados por este trecho: const arquivo = resultado.assets[0];
            const arquivo = resultado.assets[0];
            // Controla este caminho condicional: if (arquivo.size && arquivo.size > 25 * 1024 * 1024) {
            if (arquivo.size && arquivo.size > 25 * 1024 * 1024) {
                // Devolve o resultado desta função: return Alert.alert('Arquivo muito grande', 'O anexo deve ter no maximo 25 MB.');
                return Alert.alert('Arquivo muito grande', 'O anexo deve ter no maximo 25 MB.');
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Continua a instrução iniciada nas linhas anteriores: setAnexo({
            setAnexo({
                // Continua a instrução iniciada nas linhas anteriores: uri: arquivo.uri,
                uri: arquivo.uri,
                // Continua a instrução iniciada nas linhas anteriores: name: arquivo.name || `documento-${Date.now()}`,
                name: arquivo.name || `documento-${Date.now()}`,
                // Continua a instrução iniciada nas linhas anteriores: mimeType: arquivo.mimeType || 'application/octet-stream',
                mimeType: arquivo.mimeType || 'application/octet-stream',
                // Continua a instrução iniciada nas linhas anteriores: size: arquivo.size || null,
                size: arquivo.size || null,
                // Continua a instrução iniciada nas linhas anteriores: file: arquivo.file || null,
                file: arquivo.file || null,
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function escolherAnexo() {
    function escolherAnexo() {
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Adicionar anexo', 'Escolha o tipo de arquivo.', [
        Alert.alert('Adicionar anexo', 'Escolha o tipo de arquivo.', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Cancelar', style: 'cancel' },
            { text: 'Cancelar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Foto ou video', onPress: escolherMidia },
            { text: 'Foto ou video', onPress: escolherMidia },
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Documento', onPress: escolherDocumento },
            { text: 'Documento', onPress: escolherDocumento },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function abrirArquivo(mensagem) {
    async function abrirArquivo(mensagem) {
        // Controla este caminho condicional: if (!mensagem.arquivo_nome || abrindoAnexo) return;
        if (!mensagem.arquivo_nome || abrindoAnexo) return;
        // Continua a instrução iniciada nas linhas anteriores: setAbrindoAnexo(mensagem.id_mensagem);
        setAbrindoAnexo(mensagem.id_mensagem);
        // Continua a instrução iniciada nas linhas anteriores: setErro('');
        setErro('');
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [sessaoAtual, dispositivo] = await Promise.all([
            const [sessaoAtual, dispositivo] = await Promise.all([
                // Continua a instrução iniciada nas linhas anteriores: getSession(),
                getSession(),
                // Continua a instrução iniciada nas linhas anteriores: getDeviceMetadata(),
                getDeviceMetadata(),
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
            // Declara ou atualiza os dados usados por este trecho: const pasta = new Directory(Paths.cache, 'mova-chat');
            const pasta = new Directory(Paths.cache, 'mova-chat');
            // Controla este caminho condicional: if (!pasta.exists) pasta.create({ idempotent: true, intermediates: true });
            if (!pasta.exists) pasta.create({ idempotent: true, intermediates: true });
            // Declara ou atualiza os dados usados por este trecho: const nomeSeguro = mensagem.arquivo_nome.replace(/[^a-zA-Z0-9._-]/g, '_');
            const nomeSeguro = mensagem.arquivo_nome.replace(/[^a-zA-Z0-9._-]/g, '_');
            // Declara ou atualiza os dados usados por este trecho: const destino = new File(pasta, `${mensagem.id_mensagem}-${nomeSeguro}`);
            const destino = new File(pasta, `${mensagem.id_mensagem}-${nomeSeguro}`);
            // Declara ou atualiza os dados usados por este trecho: const arquivo = await File.downloadFileAsync(
            const arquivo = await File.downloadFileAsync(
                // Continua a instrução iniciada nas linhas anteriores: `${API_URL}/mensagens/${mensagem.id_mensagem}/arquivo`,
                `${API_URL}/mensagens/${mensagem.id_mensagem}/arquivo`,
                // Continua a instrução iniciada nas linhas anteriores: destino,
                destino,
                // Abre ou continua uma estrutura de dados ou chamada: {
                {
                    // Continua a instrução iniciada nas linhas anteriores: idempotent: true,
                    idempotent: true,
                    // Continua a instrução iniciada nas linhas anteriores: headers: {
                    headers: {
                        // Continua a instrução iniciada nas linhas anteriores: Authorization: `Bearer ${sessaoAtual.accessToken}`,
                        Authorization: `Bearer ${sessaoAtual.accessToken}`,
                        // Continua a instrução iniciada nas linhas anteriores: 'X-Device-Id': dispositivo.deviceId,
                        'X-Device-Id': dispositivo.deviceId,
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            );
            // Controla este caminho condicional: if (await Sharing.isAvailableAsync()) {
            if (await Sharing.isAvailableAsync()) {
                // Aguarda a conclusão da operação assíncrona: await Sharing.shareAsync(arquivo.uri, {
                await Sharing.shareAsync(arquivo.uri, {
                    // Continua a instrução iniciada nas linhas anteriores: mimeType: mensagem.arquivo_mime || 'application/octet-stream',
                    mimeType: mensagem.arquivo_mime || 'application/octet-stream',
                    // Continua a instrução iniciada nas linhas anteriores: dialogTitle: `Abrir ${mensagem.arquivo_nome}`,
                    dialogTitle: `Abrir ${mensagem.arquivo_nome}`,
                    // Continua a instrução iniciada nas linhas anteriores: UTI: mensagem.arquivo_mime || undefined,
                    UTI: mensagem.arquivo_mime || undefined,
                // Fecha a estrutura aberta nas linhas anteriores.
                });
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Aguarda a conclusão da operação assíncrona: await Linking.openURL(arquivo.uri);
                await Linking.openURL(arquivo.uri);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch (e) {
        } catch (e) {
            // Continua a instrução iniciada nas linhas anteriores: setErro(e.message || 'Nao foi possivel abrir o anexo.');
            setErro(e.message || 'Nao foi possivel abrir o anexo.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setAbrindoAnexo(null);
            setAbrindoAnexo(null);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function enviar() {
    async function enviar() {
        // Controla este caminho condicional: if ((!texto.trim() && !anexo) || !atual || enviando) return;
        if ((!texto.trim() && !anexo) || !atual || enviando) return;
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Continua a instrução iniciada nas linhas anteriores: setEnviando(true);
            setEnviando(true);
            // Controla este caminho condicional: if (editando) {
            if (editando) {
                // Declara ou atualiza os dados usados por este trecho: const dados = await authenticatedRequest(`/mensagens/${editando.id_mensagem}`, { method: 'PATCH', body: j
                const dados = await authenticatedRequest(`/mensagens/${editando.id_mensagem}`, { method: 'PATCH', body: jsonBody({ mensagem: texto }) });
                // Continua a instrução iniciada nas linhas anteriores: setMensagens(lista => lista.map(item => item.id_mensagem === dados.mensagem.id_mensagem ? dados.mensagem : ite
                setMensagens(lista => lista.map(item => item.id_mensagem === dados.mensagem.id_mensagem ? dados.mensagem : item.id_mensagem_respondida === dados.mensagem.id_mensagem ? { ...item, mensagem_respondida: dados.mensagem.mensagem, remetente_respondido: dados.mensagem.remetente } : item)); atualizarResumo(dados.mensagem);
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Declara ou atualiza os dados usados por este trecho: let corpo;
                let corpo;
                // Controla este caminho condicional: if (anexo) {
                if (anexo) {
                    // Atribui o valor calculado a partir desta expressão: corpo = new FormData();
                    corpo = new FormData();
                    // Continua a instrução iniciada nas linhas anteriores: corpo.append('mensagem', texto.trim());
                    corpo.append('mensagem', texto.trim());
                    // Controla este caminho condicional: if (respondendo?.id_mensagem) corpo.append('id_mensagem_respondida', String(respondendo.id_mensagem));
                    if (respondendo?.id_mensagem) corpo.append('id_mensagem_respondida', String(respondendo.id_mensagem));
                    // Controla este caminho condicional: if (anexo.file) {
                    if (anexo.file) {
                        // Continua a instrução iniciada nas linhas anteriores: corpo.append('arquivo', anexo.file, anexo.name);
                        corpo.append('arquivo', anexo.file, anexo.name);
                    // Continua a instrução iniciada nas linhas anteriores: } else {
                    } else {
                        // Continua a instrução iniciada nas linhas anteriores: corpo.append('arquivo', {
                        corpo.append('arquivo', {
                            // Continua a instrução iniciada nas linhas anteriores: uri: anexo.uri,
                            uri: anexo.uri,
                            // Continua a instrução iniciada nas linhas anteriores: name: anexo.name,
                            name: anexo.name,
                            // Continua a instrução iniciada nas linhas anteriores: type: anexo.mimeType,
                            type: anexo.mimeType,
                        // Fecha a estrutura aberta nas linhas anteriores.
                        });
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Continua a instrução iniciada nas linhas anteriores: } else {
                } else {
                    // Atribui o valor calculado a partir desta expressão: corpo = jsonBody({ mensagem: texto, id_mensagem_respondida: respondendo?.id_mensagem || null });
                    corpo = jsonBody({ mensagem: texto, id_mensagem_respondida: respondendo?.id_mensagem || null });
                // Fecha a estrutura aberta nas linhas anteriores.
                }
                // Declara ou atualiza os dados usados por este trecho: const dados = await authenticatedRequest(`/conversas/${atual}/mensagens`, {
                const dados = await authenticatedRequest(`/conversas/${atual}/mensagens`, {
                    // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
                    method: 'POST',
                    // Continua a instrução iniciada nas linhas anteriores: body: corpo,
                    body: corpo,
                    // Continua a instrução iniciada nas linhas anteriores: timeoutMs: anexo ? 180000 : undefined,
                    timeoutMs: anexo ? 180000 : undefined,
                // Fecha a estrutura aberta nas linhas anteriores.
                });
                // Continua a instrução iniciada nas linhas anteriores: atualizarResumo(dados.mensagem);
                atualizarResumo(dados.mensagem);
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Continua a instrução iniciada nas linhas anteriores: setTexto(''); setAnexo(null); setRespondendo(null); setEditando(null);
            setTexto(''); setAnexo(null); setRespondendo(null); setEditando(null);
        // Continua a instrução iniciada nas linhas anteriores: } catch (e) { setErro(e.message); }
        } catch (e) { setErro(e.message); }
        // Organiza o tratamento de erros neste trecho: finally { setEnviando(false); }
        finally { setEnviando(false); }
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Define uma função para agrupar este comportamento: function abrirEdicao(mensagem) { setEditando(mensagem); setRespondendo(null); setTexto(mensagem.mens
    function abrirEdicao(mensagem) { setEditando(mensagem); setRespondendo(null); setTexto(mensagem.mensagem); setMenu(null); }
    // Define uma função para agrupar este comportamento: function abrirResposta(mensagem) { setRespondendo(mensagem); setEditando(null); setMenu(null); }
    function abrirResposta(mensagem) { setRespondendo(mensagem); setEditando(null); setMenu(null); }
    // Declara ou atualiza os dados usados por este trecho: const conversaAtual = conversas.find(item => item.id_conversa === atual);
    const conversaAtual = conversas.find(item => item.id_conversa === atual);

    // Controla este caminho condicional: if (!atual) {
    if (!atual) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top']} style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Chats</Text>
                    {fisioterapeuta && (
                        <TouchableOpacity style={styles.newButton} onPress={abrirNovaConversa}>
                            <Feather name="plus" size={18} color="#fff" />
                            <Text style={styles.newButtonText}>Nova conversa</Text>
                        </TouchableOpacity>
                    )}
                </View>
                {erro ? <Text style={styles.error}>{erro}</Text> : null}
                {carregando ? (
                    // Insere este elemento na interface: <ActivityIndicator style={styles.loading} />
                    <ActivityIndicator style={styles.loading} />
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Insere este elemento na interface: <FlatList
                    <FlatList
                        data={conversas}
                        keyExtractor={item => String(item.id_conversa)}
                        contentContainerStyle={styles.list}
                        ListEmptyComponent={<Text style={styles.empty}>Nenhuma conversa criada.</Text>}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.conversation} onPress={() => setAtual(item.id_conversa)}>
                                <View style={styles.avatar}>
                                    <Text style={styles.avatarText}>
                                        {item.tipo_conversa ? 'G' : (item.nome || 'C').slice(0, 1)}
                                    </Text>
                                </View>
                                <View style={styles.conversationText}>
                                    <Text style={styles.conversationName}>{item.nome || 'Conversa'}</Text>
                                    <Text numberOfLines={1} style={styles.preview}>{textoResumo(item)}</Text>
                                </View>
                            </TouchableOpacity>
                        )}
                    />
                )}
                {modalNova && (
                    <Modal transparent animationType="slide" onRequestClose={() => setModalNova(false)}>
                        <View style={styles.overlay}>
                            <View style={styles.modal}>
                                <Text style={styles.modalTitle}>Nova conversa</Text>
                                <Text style={styles.label}>Paciente</Text>
                                <FlatList
                                    data={pacientes}
                                    keyExtractor={item => String(item.id_usuario)}
                                    style={styles.contactList}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={[styles.contact, paciente?.id_usuario === item.id_usuario && styles.contactSelected]}
                                            onPress={() => selecionarPaciente(item)}
                                        >
                                            <Text>{item.nome}</Text>
                                        </TouchableOpacity>
                                    )}
                                />
                                {paciente && (
                                    <>
                                        <Text style={styles.label}>Fisioterapeutas adicionais (opcional)</Text>
                                        {fisioterapeutas.map(item => (
                                            // Insere este elemento na interface: <TouchableOpacity
                                            <TouchableOpacity
                                                key={item.id_usuario}
                                                style={styles.checkRow}
                                                onPress={() => setFisioterapeutasSelecionados(lista => (
                                                    lista.includes(item.id_usuario)
                                                        ? lista.filter(id => id !== item.id_usuario)
                                                        : [...lista, item.id_usuario]
                                                ))}
                                            >
                                                <Feather
                                                    name={fisioterapeutasSelecionados.includes(item.id_usuario) ? 'check-square' : 'square'}
                                                    size={20}
                                                    color="#1268e8"
                                                />
                                                <Text>{item.nome}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </>
                                )}
                                {fisioterapeutasSelecionados.length > 0 && (
                                    // Insere este elemento na interface: <TextInput
                                    <TextInput
                                        value={nomeGrupo}
                                        onChangeText={setNomeGrupo}
                                        maxLength={100}
                                        placeholder="Nome do grupo"
                                        style={styles.input}
                                    />
                                )}
                                <View style={styles.modalButtons}>
                                    <TouchableOpacity onPress={() => setModalNova(false)}><Text>Cancelar</Text></TouchableOpacity>
                                    <TouchableOpacity onPress={criarConversa}><Text style={styles.createText}>Criar conversa</Text></TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal>
                )}
                {/* Mantém a saída do chat visível como nas outras telas principais. */}
                {tipoPerfil === 1 && <MenuFisioterapeuta activeTab="Chat" navigation={navigation} />}
                {tipoPerfil === 0 && <MenuUsuario activeTab="Chat" navigation={navigation} />}
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top']} style={styles.container}>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.chatHeader}>
                    <TouchableOpacity
                        accessibilityLabel="Voltar para a lista de conversas"
                        accessibilityRole="button"
                        hitSlop={10}
                        onPress={() => setAtual(null)}
                    >
                        <Feather name="arrow-left" size={23} color="#14325a" />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.conversationName}>{conversaAtual?.nome || 'Conversa'}</Text>
                        <Text style={styles.preview}>{conversaAtual?.tipo_conversa ? 'Grupo de tratamento' : 'Conversa'}</Text>
                    </View>
                </View>
                {erro ? <Text style={styles.error}>{erro}</Text> : null}
                <FlatList
                    data={mensagens}
                    keyExtractor={item => String(item.id_mensagem)}
                    contentContainerStyle={styles.messages}
                    renderItem={({ item }) => {
                        const expandida = expandidas[item.id_mensagem];
                        const longa = mensagemLonga(item.mensagem);
                        return (
                            <View style={styles.message}>
                                <View style={styles.messageTop}>
                                    <Text style={styles.sender}>{item.remetente}</Text>
                                    <TouchableOpacity onPress={() => setMenu(menu === item.id_mensagem ? null : item.id_mensagem)}>
                                        <Feather name="more-vertical" size={18} color="#537192" />
                                    </TouchableOpacity>
                                </View>
                                {menu === item.id_mensagem && (
                                    <View style={styles.actions}>
                                        <TouchableOpacity style={styles.actionButton} onPress={() => abrirResposta(item)}>
                                            <Feather name="corner-up-left" size={15} color="#14325a" />
                                            <Text style={styles.actionText}>Responder</Text>
                                        </TouchableOpacity>
                                        {item.id_usuario_remetente === idUsuario && !item.arquivo_nome && (
                                            <TouchableOpacity style={styles.actionButton} onPress={() => abrirEdicao(item)}>
                                                <Feather name="edit-3" size={15} color="#14325a" />
                                                <Text style={styles.actionText}>Editar</Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                )}
                                {item.mensagem_respondida && (
                                    <View style={styles.replyPreview}>
                                        <Text style={styles.replySender}>{item.remetente_respondido}</Text>
                                        <Text numberOfLines={2}>{item.mensagem_respondida}</Text>
                                    </View>
                                )}
                                {item.arquivo_nome && (
                                    <TouchableOpacity style={styles.attachmentCard} onPress={() => abrirArquivo(item)} disabled={Boolean(abrindoAnexo)}>
                                        {abrindoAnexo === item.id_mensagem
                                            ? <ActivityIndicator color="#1268e8" />
                                            : <Feather name={item.tipo_mensagem === 1 ? 'image' : item.tipo_mensagem === 2 ? 'video' : 'file-text'} size={22} color="#1268e8" />}
                                        <View style={styles.attachmentInfo}>
                                            <Text numberOfLines={1} style={styles.attachmentName}>{item.arquivo_nome}</Text>
                                            <Text style={styles.attachmentSize}>{item.arquivo_tamanho_formatado || 'Toque para abrir'}</Text>
                                        </View>
                                        <Feather name="external-link" size={17} color="#537192" />
                                    </TouchableOpacity>
                                )}
                                {item.mensagem ? <Text numberOfLines={expandida ? undefined : 6} style={styles.messageText}>{item.mensagem}</Text> : null}
                                {longa && (
                                    <TouchableOpacity onPress={() => setExpandidas(lista => ({ ...lista, [item.id_mensagem]: !expandida }))}>
                                        <Text style={styles.seeAll}>{expandida ? 'Ver menos' : 'Ver tudo'}</Text>
                                    </TouchableOpacity>
                                )}
                                <Text style={styles.date}>{formatarData(item.data_envio)}{item.editada ? ' · Editada' : ''}</Text>
                            </View>
                        );
                    }}
                />
                {(respondendo || editando) && (
                    <View style={styles.replyBar}>
                        <Text>{editando ? 'Editando sua mensagem' : `Respondendo a ${respondendo.remetente}`}</Text>
                        <TouchableOpacity onPress={() => { setRespondendo(null); setEditando(null); setTexto(''); }}>
                            <Feather name="x" size={18} />
                        </TouchableOpacity>
                    </View>
                )}
                {anexo && (
                    <View style={styles.selectedAttachment}>
                        <Feather name="paperclip" size={17} color="#1268e8" />
                        <Text numberOfLines={1} style={styles.selectedAttachmentName}>{anexo.name}</Text>
                        <TouchableOpacity onPress={() => setAnexo(null)}>
                            <Feather name="x" size={19} color="#a52626" />
                        </TouchableOpacity>
                    </View>
                )}
                <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
                    {!editando && (
                        <TouchableOpacity accessibilityLabel="Adicionar anexo" style={styles.attachButton} onPress={escolherAnexo} disabled={enviando}>
                            <Feather name="paperclip" size={21} color="#1268e8" />
                        </TouchableOpacity>
                    )}
                    <TextInput style={styles.composerInput} value={texto} onChangeText={setTexto} multiline placeholder={editando ? 'Edite a mensagem' : 'Digite uma mensagem'} />
                    <TouchableOpacity style={[styles.sendButton, enviando && styles.disabledButton]} onPress={enviar} disabled={enviando}>
                        {enviando ? <ActivityIndicator color="#fff" /> : <Feather name="send" size={20} color="#fff" />}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({ container:{flex:1,backgroundColor:'#F6F9FD'},flex:{flex:1},header:{fle
const styles = StyleSheet.create({ container:{flex:1,backgroundColor:'#F6F9FD'},flex:{flex:1},header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',padding:20},title:{fontSize:25,fontWeight:'700',color:'#14325a'},newButton:{flexDirection:'row',gap:6,alignItems:'center',backgroundColor:'#1268e8',padding:10,borderRadius:8},newButtonText:{color:'#fff',fontWeight:'700'},loading:{marginTop:40},list:{paddingBottom:20},conversation:{flexDirection:'row',gap:12,alignItems:'center',padding:15,borderBottomWidth:1,borderColor:'#e4ebf4',backgroundColor:'#fff'},avatar:{height:42,width:42,borderRadius:21,alignItems:'center',justifyContent:'center',backgroundColor:'#e8f1ff'},avatarText:{color:'#1268e8',fontWeight:'700'},conversationText:{flex:1},conversationName:{fontSize:15,fontWeight:'700',color:'#14325a'},preview:{marginTop:3,color:'#71839b',fontSize:12},empty:{textAlign:'center',color:'#71839b',marginTop:60},error:{margin:12,padding:10,color:'#a52626',backgroundColor:'#fff0f0'},overlay:{flex:1,justifyContent:'flex-end',backgroundColor:'#0008'},modal:{maxHeight:'80%',padding:22,borderTopLeftRadius:18,borderTopRightRadius:18,backgroundColor:'#fff'},modalTitle:{fontSize:21,fontWeight:'700',color:'#14325a'},label:{marginTop:16,marginBottom:7,fontWeight:'700',color:'#294a70'},contactList:{maxHeight:150},contact:{padding:11,borderBottomWidth:1,borderColor:'#edf1f5'},contactSelected:{backgroundColor:'#eaf3ff'},checkRow:{flexDirection:'row',gap:9,alignItems:'center',paddingVertical:7},input:{marginTop:12,borderWidth:1,borderColor:'#cad8e8',borderRadius:8,padding:10},modalButtons:{flexDirection:'row',justifyContent:'space-between',marginTop:22},createText:{color:'#1268e8',fontWeight:'700'},chatHeader:{flexDirection:'row',alignItems:'center',gap:15,padding:16,borderBottomWidth:1,borderColor:'#e4ebf4',backgroundColor:'#fff'},messages:{padding:14},message:{alignSelf:'flex-start',maxWidth:'84%',marginBottom:12,padding:10,borderRadius:10,backgroundColor:'#eaf3ff'},messageTop:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:20},sender:{color:'#1268e8',fontWeight:'700',fontSize:12},messageText:{marginTop:4,color:'#1d3a5f'},date:{marginTop:5,color:'#7c8ca0',fontSize:10},actions:{flexDirection:'row',flexWrap:'wrap',gap:8,marginTop:8,paddingTop:7,borderTopWidth:1,borderColor:'#d5e3f3'},actionButton:{flexDirection:'row',alignItems:'center',gap:5,minHeight:34,paddingHorizontal:10,borderWidth:1,borderColor:'#b9cee8',borderRadius:7,backgroundColor:'#fff'},actionText:{color:'#14325a',fontSize:13,fontWeight:'700'},replyPreview:{marginTop:6,padding:6,borderLeftWidth:3,borderColor:'#1d3a5f',opacity:.8},replySender:{fontSize:11,fontWeight:'700'},seeAll:{marginTop:4,color:'#1d3a5f',textDecorationLine:'underline',fontSize:12},replyBar:{flexDirection:'row',justifyContent:'space-between',padding:8,backgroundColor:'#eef4fb'},attachmentCard:{flexDirection:'row',alignItems:'center',gap:9,marginTop:8,padding:10,borderWidth:1,borderColor:'#b9cee8',borderRadius:9,backgroundColor:'#fff'},attachmentInfo:{flex:1},attachmentName:{color:'#14325a',fontSize:13,fontWeight:'700'},attachmentSize:{marginTop:2,color:'#71839b',fontSize:11},selectedAttachment:{flexDirection:'row',alignItems:'center',gap:8,paddingHorizontal:14,paddingVertical:9,borderTopWidth:1,borderColor:'#e4ebf4',backgroundColor:'#eef5ff'},selectedAttachmentName:{flex:1,color:'#14325a',fontSize:13},composer:{flexDirection:'row',alignItems:'flex-end',gap:9,padding:12,borderTopWidth:1,borderColor:'#e4ebf4',backgroundColor:'#fff'},attachButton:{height:43,width:36,alignItems:'center',justifyContent:'center'},composerInput:{flex:1,maxHeight:105,borderWidth:1,borderColor:'#cad8e8',borderRadius:9,padding:10},sendButton:{height:43,width:43,alignItems:'center',justifyContent:'center',borderRadius:8,backgroundColor:'#1268e8'},disabledButton:{opacity:.6} });
