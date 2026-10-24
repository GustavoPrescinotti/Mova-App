import { Feather } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import * as Sharing from 'expo-sharing';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Linking, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { io } from 'socket.io-client';
import { API_URL } from '../services/api';
import { authenticatedRequest, jsonBody } from '../services/authenticatedApi';
import { getDeviceMetadata, getSession } from '../services/usuario/usuarioStorage';

function formatarData(data) {
    if (!data) return '';
    return new Date(data).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function mensagemLonga(texto) {
    return String(texto || '').split('\n').length >= 6 || String(texto || '').length > 360;
}

export default function Chat({ navigation }) {
    const insets = useSafeAreaInsets();
    const [conversas, setConversas] = useState([]);
    const [atual, setAtual] = useState(null);
    const [mensagens, setMensagens] = useState([]);
    const [texto, setTexto] = useState('');
    const [sessao, setSessao] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [menu, setMenu] = useState(null);
    const [respondendo, setRespondendo] = useState(null);
    const [editando, setEditando] = useState(null);
    const [expandidas, setExpandidas] = useState({});
    const [modalNova, setModalNova] = useState(false);
    const [pacientes, setPacientes] = useState([]);
    const [fisioterapeutas, setFisioterapeutas] = useState([]);
    const [paciente, setPaciente] = useState(null);
    const [fisioterapeutasSelecionados, setFisioterapeutasSelecionados] = useState([]);
    const [nomeGrupo, setNomeGrupo] = useState('');
    const [anexo, setAnexo] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [abrindoAnexo, setAbrindoAnexo] = useState(null);

    const idUsuario = Number(sessao?.user?.id);
    const fisioterapeuta = Number(sessao?.user?.profileType) === 1;

    const textoResumo = useCallback((conversa) => {
        if (!conversa.ultima_mensagem) return 'Nenhuma mensagem ainda';
        const remetente = Number(conversa.id_usuario_remetente_ultima) === idUsuario ? 'Você' : conversa.remetente_ultima;
        return `${remetente}: ${conversa.ultima_mensagem}`;
    }, [idUsuario]);

    const carregarConversas = useCallback(async () => {
        try {
            const dados = await authenticatedRequest('/conversas', { method: 'GET' });
            setConversas(dados.conversas || []);
        } catch (e) { setErro(e.message); }
        finally { setCarregando(false); }
    }, []);

    const atualizarResumo = useCallback((mensagem) => {
        setConversas(lista => lista.map(conversa => conversa.id_conversa === mensagem.id_conversa
            ? { ...conversa, ultima_mensagem: mensagem.mensagem || `Anexo: ${mensagem.arquivo_nome || 'arquivo'}`, id_usuario_remetente_ultima: mensagem.id_usuario_remetente, remetente_ultima: mensagem.remetente }
            : conversa));
    }, []);

    useEffect(() => { getSession().then(setSessao); Promise.resolve().then(carregarConversas); }, [carregarConversas]);
    useEffect(() => {
        if (!sessao?.accessToken || !API_URL) return undefined;
        const socket = io(API_URL, { transports: ['websocket', 'polling'] });
        socket.emit('entrar_chat', { token: sessao.accessToken });
        socket.on('nova_conversa', carregarConversas);
        return () => socket.disconnect();
    }, [sessao?.accessToken, carregarConversas]);
    useEffect(() => {
        if (!atual || !sessao?.accessToken || !API_URL) return undefined;
        authenticatedRequest(`/conversas/${atual}/mensagens`, { method: 'GET' }).then(dados => setMensagens(dados.mensagens || [])).catch(e => setErro(e.message));
        const socket = io(API_URL, { transports: ['websocket', 'polling'] });
        socket.emit('entrar_conversa', { id_conversa: atual, token: sessao.accessToken });
        socket.on('nova_mensagem', mensagem => { if (mensagem.id_conversa === atual) setMensagens(lista => [...lista, mensagem]); atualizarResumo(mensagem); });
        socket.on('mensagem_editada', mensagem => { if (mensagem.id_conversa === atual) setMensagens(lista => lista.map(item => item.id_mensagem === mensagem.id_mensagem ? mensagem : item.id_mensagem_respondida === mensagem.id_mensagem ? { ...item, mensagem_respondida: mensagem.mensagem, remetente_respondido: mensagem.remetente } : item)); atualizarResumo(mensagem); });
        return () => socket.disconnect();
    }, [atual, sessao?.accessToken, atualizarResumo]);

    async function abrirNovaConversa() {
        setModalNova(true); setErro('');
        try { const dados = await authenticatedRequest('/conversas/contatos', { method: 'GET' }); setPacientes(dados.pacientes || []); }
        catch (e) { setErro(e.message); }
    }
    async function selecionarPaciente(item) {
        setPaciente(item); setFisioterapeutasSelecionados([]);
        try { const dados = await authenticatedRequest(`/conversas/contatos?id_paciente=${item.id_usuario}`, { method: 'GET' }); setFisioterapeutas(dados.fisioterapeutas || []); }
        catch (e) { setErro(e.message); }
    }
    async function criarConversa() {
        if (!paciente) return setErro('Selecione um paciente.');
        if (fisioterapeutasSelecionados.length && !nomeGrupo.trim()) return setErro('Informe o nome do grupo.');
        try {
            const dados = await authenticatedRequest('/conversas', { method: 'POST', body: jsonBody({ participantes: [paciente.id_usuario, ...fisioterapeutasSelecionados], nome: nomeGrupo }) });
            setModalNova(false); setPaciente(null); setNomeGrupo(''); setFisioterapeutasSelecionados([]); await carregarConversas(); setAtual(dados.id_conversa);
        } catch (e) { setErro(e.message); }
    }
    async function escolherMidia() {
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissao.granted) {
            return Alert.alert('Permissao necessaria', 'Permita o acesso a fotos e videos para anexar um arquivo.');
        }
        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'videos'],
            quality: 0.9,
        });
        if (!resultado.canceled && resultado.assets?.[0]) {
            const arquivo = resultado.assets[0];
            if (arquivo.fileSize && arquivo.fileSize > 25 * 1024 * 1024) {
                return Alert.alert('Arquivo muito grande', 'O anexo deve ter no maximo 25 MB.');
            }
            const extensaoPadrao = arquivo.type === 'video' ? '.mp4' : '.jpg';
            setAnexo({
                uri: arquivo.uri,
                name: arquivo.fileName || `midia-${Date.now()}${extensaoPadrao}`,
                mimeType: arquivo.mimeType || (arquivo.type === 'video' ? 'video/mp4' : 'image/jpeg'),
                size: arquivo.fileSize || null,
                file: arquivo.file || null,
            });
        }
    }

    async function escolherDocumento() {
        const resultado = await DocumentPicker.getDocumentAsync({
            type: [
                'application/pdf',
                'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'application/vnd.ms-excel',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'application/vnd.ms-powerpoint',
                'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                'text/plain',
                'text/csv',
                'application/zip',
            ],
            copyToCacheDirectory: true,
            multiple: false,
        });
        if (!resultado.canceled && resultado.assets?.[0]) {
            const arquivo = resultado.assets[0];
            if (arquivo.size && arquivo.size > 25 * 1024 * 1024) {
                return Alert.alert('Arquivo muito grande', 'O anexo deve ter no maximo 25 MB.');
            }
            setAnexo({
                uri: arquivo.uri,
                name: arquivo.name || `documento-${Date.now()}`,
                mimeType: arquivo.mimeType || 'application/octet-stream',
                size: arquivo.size || null,
                file: arquivo.file || null,
            });
        }
    }

    function escolherAnexo() {
        Alert.alert('Adicionar anexo', 'Escolha o tipo de arquivo.', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Foto ou video', onPress: escolherMidia },
            { text: 'Documento', onPress: escolherDocumento },
        ]);
    }

    async function abrirArquivo(mensagem) {
        if (!mensagem.arquivo_nome || abrindoAnexo) return;
        setAbrindoAnexo(mensagem.id_mensagem);
        setErro('');
        try {
            const [sessaoAtual, dispositivo] = await Promise.all([
                getSession(),
                getDeviceMetadata(),
            ]);
            const pasta = new Directory(Paths.cache, 'mova-chat');
            if (!pasta.exists) pasta.create({ idempotent: true, intermediates: true });
            const nomeSeguro = mensagem.arquivo_nome.replace(/[^a-zA-Z0-9._-]/g, '_');
            const destino = new File(pasta, `${mensagem.id_mensagem}-${nomeSeguro}`);
            const arquivo = await File.downloadFileAsync(
                `${API_URL}/mensagens/${mensagem.id_mensagem}/arquivo`,
                destino,
                {
                    idempotent: true,
                    headers: {
                        Authorization: `Bearer ${sessaoAtual.accessToken}`,
                        'X-Device-Id': dispositivo.deviceId,
                    },
                },
            );
            if (await Sharing.isAvailableAsync()) {
                await Sharing.shareAsync(arquivo.uri, {
                    mimeType: mensagem.arquivo_mime || 'application/octet-stream',
                    dialogTitle: `Abrir ${mensagem.arquivo_nome}`,
                    UTI: mensagem.arquivo_mime || undefined,
                });
            } else {
                await Linking.openURL(arquivo.uri);
            }
        } catch (e) {
            setErro(e.message || 'Nao foi possivel abrir o anexo.');
        } finally {
            setAbrindoAnexo(null);
        }
    }

    async function enviar() {
        if ((!texto.trim() && !anexo) || !atual || enviando) return;
        try {
            setEnviando(true);
            if (editando) {
                const dados = await authenticatedRequest(`/mensagens/${editando.id_mensagem}`, { method: 'PATCH', body: jsonBody({ mensagem: texto }) });
                setMensagens(lista => lista.map(item => item.id_mensagem === dados.mensagem.id_mensagem ? dados.mensagem : item.id_mensagem_respondida === dados.mensagem.id_mensagem ? { ...item, mensagem_respondida: dados.mensagem.mensagem, remetente_respondido: dados.mensagem.remetente } : item)); atualizarResumo(dados.mensagem);
            } else {
                let corpo;
                if (anexo) {
                    corpo = new FormData();
                    corpo.append('mensagem', texto.trim());
                    if (respondendo?.id_mensagem) corpo.append('id_mensagem_respondida', String(respondendo.id_mensagem));
                    if (anexo.file) {
                        corpo.append('arquivo', anexo.file, anexo.name);
                    } else {
                        corpo.append('arquivo', {
                            uri: anexo.uri,
                            name: anexo.name,
                            type: anexo.mimeType,
                        });
                    }
                } else {
                    corpo = jsonBody({ mensagem: texto, id_mensagem_respondida: respondendo?.id_mensagem || null });
                }
                const dados = await authenticatedRequest(`/conversas/${atual}/mensagens`, {
                    method: 'POST',
                    body: corpo,
                    timeoutMs: anexo ? 180000 : undefined,
                });
                atualizarResumo(dados.mensagem);
            }
            setTexto(''); setAnexo(null); setRespondendo(null); setEditando(null);
        } catch (e) { setErro(e.message); }
        finally { setEnviando(false); }
    }
    function abrirEdicao(mensagem) { setEditando(mensagem); setRespondendo(null); setTexto(mensagem.mensagem); setMenu(null); }
    function abrirResposta(mensagem) { setRespondendo(mensagem); setEditando(null); setMenu(null); }
    const conversaAtual = conversas.find(item => item.id_conversa === atual);

    if (!atual) return <SafeAreaView edges={['top', 'bottom']} style={styles.container}><View style={styles.header}><Text style={styles.title}>Chats</Text>{fisioterapeuta && <TouchableOpacity style={styles.newButton} onPress={abrirNovaConversa}><Feather name="plus" size={18} color="#fff" /><Text style={styles.newButtonText}>Nova conversa</Text></TouchableOpacity>}</View>{erro ? <Text style={styles.error}>{erro}</Text> : null}{carregando ? <ActivityIndicator style={styles.loading} /> : <FlatList data={conversas} keyExtractor={item => String(item.id_conversa)} contentContainerStyle={styles.list} ListEmptyComponent={<Text style={styles.empty}>Nenhuma conversa criada.</Text>} renderItem={({ item }) => <TouchableOpacity style={styles.conversation} onPress={() => setAtual(item.id_conversa)}><View style={styles.avatar}><Text style={styles.avatarText}>{item.tipo_conversa ? 'G' : (item.nome || 'C').slice(0, 1)}</Text></View><View style={styles.conversationText}><Text style={styles.conversationName}>{item.nome || 'Conversa'}</Text><Text numberOfLines={1} style={styles.preview}>{textoResumo(item)}</Text></View></TouchableOpacity>} />}{modalNova && <Modal transparent animationType="slide" onRequestClose={() => setModalNova(false)}><View style={styles.overlay}><View style={styles.modal}><Text style={styles.modalTitle}>Nova conversa</Text><Text style={styles.label}>Paciente</Text><FlatList data={pacientes} keyExtractor={item => String(item.id_usuario)} style={styles.contactList} renderItem={({ item }) => <TouchableOpacity style={[styles.contact, paciente?.id_usuario === item.id_usuario && styles.contactSelected]} onPress={() => selecionarPaciente(item)}><Text>{item.nome}</Text></TouchableOpacity>} />{paciente && <><Text style={styles.label}>Fisioterapeutas adicionais (opcional)</Text>{fisioterapeutas.map(item => <TouchableOpacity key={item.id_usuario} style={styles.checkRow} onPress={() => setFisioterapeutasSelecionados(lista => lista.includes(item.id_usuario) ? lista.filter(id => id !== item.id_usuario) : [...lista, item.id_usuario])}><Feather name={fisioterapeutasSelecionados.includes(item.id_usuario) ? 'check-square' : 'square'} size={20} color="#1268e8" /><Text>{item.nome}</Text></TouchableOpacity>)}</>}{fisioterapeutasSelecionados.length > 0 && <TextInput value={nomeGrupo} onChangeText={setNomeGrupo} maxLength={100} placeholder="Nome do grupo" style={styles.input} />}<View style={styles.modalButtons}><TouchableOpacity onPress={() => setModalNova(false)}><Text>Cancelar</Text></TouchableOpacity><TouchableOpacity onPress={criarConversa}><Text style={styles.createText}>Criar conversa</Text></TouchableOpacity></View></View></View></Modal>}</SafeAreaView>;

    return (
        <SafeAreaView edges={['top']} style={styles.container}>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.chatHeader}>
                    <TouchableOpacity onPress={() => setAtual(null)}>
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
    );
}

const styles = StyleSheet.create({ container:{flex:1,backgroundColor:'#F6F9FD'},flex:{flex:1},header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',padding:20},title:{fontSize:25,fontWeight:'700',color:'#14325a'},newButton:{flexDirection:'row',gap:6,alignItems:'center',backgroundColor:'#1268e8',padding:10,borderRadius:8},newButtonText:{color:'#fff',fontWeight:'700'},loading:{marginTop:40},list:{paddingBottom:20},conversation:{flexDirection:'row',gap:12,alignItems:'center',padding:15,borderBottomWidth:1,borderColor:'#e4ebf4',backgroundColor:'#fff'},avatar:{height:42,width:42,borderRadius:21,alignItems:'center',justifyContent:'center',backgroundColor:'#e8f1ff'},avatarText:{color:'#1268e8',fontWeight:'700'},conversationText:{flex:1},conversationName:{fontSize:15,fontWeight:'700',color:'#14325a'},preview:{marginTop:3,color:'#71839b',fontSize:12},empty:{textAlign:'center',color:'#71839b',marginTop:60},error:{margin:12,padding:10,color:'#a52626',backgroundColor:'#fff0f0'},overlay:{flex:1,justifyContent:'flex-end',backgroundColor:'#0008'},modal:{maxHeight:'80%',padding:22,borderTopLeftRadius:18,borderTopRightRadius:18,backgroundColor:'#fff'},modalTitle:{fontSize:21,fontWeight:'700',color:'#14325a'},label:{marginTop:16,marginBottom:7,fontWeight:'700',color:'#294a70'},contactList:{maxHeight:150},contact:{padding:11,borderBottomWidth:1,borderColor:'#edf1f5'},contactSelected:{backgroundColor:'#eaf3ff'},checkRow:{flexDirection:'row',gap:9,alignItems:'center',paddingVertical:7},input:{marginTop:12,borderWidth:1,borderColor:'#cad8e8',borderRadius:8,padding:10},modalButtons:{flexDirection:'row',justifyContent:'space-between',marginTop:22},createText:{color:'#1268e8',fontWeight:'700'},chatHeader:{flexDirection:'row',alignItems:'center',gap:15,padding:16,borderBottomWidth:1,borderColor:'#e4ebf4',backgroundColor:'#fff'},messages:{padding:14},message:{alignSelf:'flex-start',maxWidth:'84%',marginBottom:12,padding:10,borderRadius:10,backgroundColor:'#eaf3ff'},messageTop:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:20},sender:{color:'#1268e8',fontWeight:'700',fontSize:12},messageText:{marginTop:4,color:'#1d3a5f'},date:{marginTop:5,color:'#7c8ca0',fontSize:10},actions:{flexDirection:'row',flexWrap:'wrap',gap:8,marginTop:8,paddingTop:7,borderTopWidth:1,borderColor:'#d5e3f3'},actionButton:{flexDirection:'row',alignItems:'center',gap:5,minHeight:34,paddingHorizontal:10,borderWidth:1,borderColor:'#b9cee8',borderRadius:7,backgroundColor:'#fff'},actionText:{color:'#14325a',fontSize:13,fontWeight:'700'},replyPreview:{marginTop:6,padding:6,borderLeftWidth:3,borderColor:'#1d3a5f',opacity:.8},replySender:{fontSize:11,fontWeight:'700'},seeAll:{marginTop:4,color:'#1d3a5f',textDecorationLine:'underline',fontSize:12},replyBar:{flexDirection:'row',justifyContent:'space-between',padding:8,backgroundColor:'#eef4fb'},attachmentCard:{flexDirection:'row',alignItems:'center',gap:9,marginTop:8,padding:10,borderWidth:1,borderColor:'#b9cee8',borderRadius:9,backgroundColor:'#fff'},attachmentInfo:{flex:1},attachmentName:{color:'#14325a',fontSize:13,fontWeight:'700'},attachmentSize:{marginTop:2,color:'#71839b',fontSize:11},selectedAttachment:{flexDirection:'row',alignItems:'center',gap:8,paddingHorizontal:14,paddingVertical:9,borderTopWidth:1,borderColor:'#e4ebf4',backgroundColor:'#eef5ff'},selectedAttachmentName:{flex:1,color:'#14325a',fontSize:13},composer:{flexDirection:'row',alignItems:'flex-end',gap:9,padding:12,borderTopWidth:1,borderColor:'#e4ebf4',backgroundColor:'#fff'},attachButton:{height:43,width:36,alignItems:'center',justifyContent:'center'},composerInput:{flex:1,maxHeight:105,borderWidth:1,borderColor:'#cad8e8',borderRadius:9,padding:10},sendButton:{height:43,width:43,alignItems:'center',justifyContent:'center',borderRadius:8,backgroundColor:'#1268e8'},disabledButton:{opacity:.6} });
