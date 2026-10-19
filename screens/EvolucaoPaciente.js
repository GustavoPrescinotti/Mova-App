import { Feather } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TextInput } from '../components/AccessibleText';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import { resolveApiAssetUrl } from '../services/api';
import {
    altaPaciente,
    anexarDocumentoProntuario,
    diarioPaciente,
    planoPaciente,
    registrarAltaPaciente,
    registrarObservacaoPaciente,
} from '../services/sprintMobile';

const MAX_DOCUMENTOS = 5;
const MAX_DOCUMENTO_BYTES = 10 * 1024 * 1024;
const TIPOS_DOCUMENTO = [
    'application/pdf',
    'image/*',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function formatarTamanho(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '';
    if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function montarTextoRegistro(evolucao, observacoes) {
    const partes = [`[EVOLUÇÃO CLÍNICA]\n${evolucao.trim()}`];
    if (observacoes.trim()) partes.push(`[OBSERVAÇÕES]\n${observacoes.trim()}`);
    return partes.join('\n\n');
}

function separarTextoRegistro(texto) {
    const valor = String(texto || '');
    const padrao = /^\[EVOLUÇÃO CLÍNICA\]\n([\s\S]*?)(?:\n\n\[OBSERVAÇÕES\]\n([\s\S]*))?$/;
    const resultado = valor.match(padrao);
    if (!resultado) return { evolucao: valor, observacoes: '' };
    return { evolucao: resultado[1]?.trim(), observacoes: resultado[2]?.trim() || '' };
}

function normalizarAnexo(anexo, index) {
    if (typeof anexo === 'string') {
        return { id: `${anexo}-${index}`, nome: anexo };
    }
    return {
        ...anexo,
        id: anexo.id ?? anexo.id_anexo ?? `${anexo.nome || anexo.name}-${index}`,
        nome: anexo.nome || anexo.name || anexo.nome_arquivo || 'Documento',
        tamanho: anexo.tamanho ?? anexo.size,
        url: anexo.url || anexo.caminho || anexo.download_url,
    };
}

function RegistroCard({ registro }) {
    const { evolucao, observacoes } = separarTextoRegistro(registro.texto);
    const anexos = (registro.anexos || registro.documentos || []).map(normalizarAnexo);

    async function abrirAnexo(anexo) {
        const url = resolveApiAssetUrl(anexo.url);
        if (!url) {
            Alert.alert('Documento indisponível', 'O servidor não informou um endereço para abrir este documento.');
            return;
        }
        try {
            const suportado = await Linking.canOpenURL(url);
            if (!suportado) throw new Error('URL não suportada');
            await Linking.openURL(url);
        } catch {
            Alert.alert('Não foi possível abrir', 'Tente novamente ou acesse o documento pelo sistema web.');
        }
    }

    return (
        <View style={styles.registroCard}>
            <View style={styles.registroCabecalho}>
                <View style={styles.autorContainer}>
                    <View style={styles.autorIcone}>
                        <Feather name={registro.tipo_autor === 'paciente' ? 'user' : 'activity'} size={14} color="#075FC5" />
                    </View>
                    <View style={styles.autorTextos}>
                        <Text numberOfLines={1} style={styles.autor}>{registro.autor || 'Profissional'}</Text>
                        <Text style={styles.meta}>
                            {new Date(registro.data).toLocaleString('pt-BR', {
                                day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
                            })}
                        </Text>
                    </View>
                </View>
                {registro.dor != null ? (
                    <View style={styles.dorBadge}>
                        <Text style={styles.dorBadgeText}>Dor {registro.dor}/10</Text>
                    </View>
                ) : null}
            </View>

            <Text style={styles.registroRotulo}>Evolução clínica</Text>
            <Text style={styles.corpo}>{evolucao}</Text>
            {observacoes ? (
                <View style={styles.observacaoBox}>
                    <Text style={styles.observacaoRotulo}>Observações</Text>
                    <Text style={styles.observacaoTexto}>{observacoes}</Text>
                </View>
            ) : null}

            {anexos.length ? (
                <View style={styles.anexosRegistro}>
                    <Text style={styles.registroRotulo}>Documentos</Text>
                    {anexos.map((anexo) => (
                        <Pressable
                            accessibilityLabel={`Abrir documento ${anexo.nome}`}
                            accessibilityRole="button"
                            key={anexo.id}
                            onPress={() => abrirAnexo(anexo)}
                            style={({ pressed }) => [styles.anexoLinha, pressed && styles.pressionado]}
                        >
                            <View style={styles.anexoIcone}>
                                <Feather name="file-text" size={18} color="#075FC5" />
                            </View>
                            <View style={styles.anexoInfo}>
                                <Text numberOfLines={1} style={styles.anexoNome}>{anexo.nome}</Text>
                                {anexo.tamanho ? <Text style={styles.meta}>{formatarTamanho(anexo.tamanho)}</Text> : null}
                            </View>
                            <Feather name="external-link" size={17} color="#617087" />
                        </Pressable>
                    ))}
                </View>
            ) : null}
        </View>
    );
}

export default function EvolucaoPaciente({ navigation, route }) {
    const paciente = route.params?.patient;
    const pacienteId = paciente?.id;
    const [aba, setAba] = useState('registros');
    const [registros, setRegistros] = useState([]);
    const [alta, setAlta] = useState(null);
    const [estadoPlano, setEstadoPlano] = useState('ativo');
    const [evolucao, setEvolucao] = useState('');
    const [observacoes, setObservacoes] = useState('');
    const [dor, setDor] = useState('');
    const [documentos, setDocumentos] = useState([]);
    const [resumo, setResumo] = useState('');
    const [orientacoes, setOrientacoes] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');

    const totalCaracteres = useMemo(
        () => montarTextoRegistro(evolucao, observacoes).length,
        [evolucao, observacoes],
    );

    const carregar = useCallback(async () => {
        if (!pacienteId) {
            setErro('Não foi possível identificar o paciente.');
            setCarregando(false);
            return;
        }
        setCarregando(true);
        try {
            const [diario, relatorio, plano] = await Promise.all([
                diarioPaciente(pacienteId),
                altaPaciente(pacienteId),
                planoPaciente(pacienteId).catch(() => null),
            ]);
            setRegistros(diario.registros || []);
            setAlta(relatorio.alta || null);
            if (plano) setEstadoPlano(plano.estado || 'ativo');
            setErro('');
        } catch (falha) {
            setErro(falha.message || 'Não foi possível carregar o prontuário.');
        } finally {
            setCarregando(false);
        }
    }, [pacienteId]);

    useFocusEffect(useCallback(() => {
        carregar();
    }, [carregar]));

    async function selecionarDocumentos() {
        if (documentos.length >= MAX_DOCUMENTOS) {
            Alert.alert('Limite de documentos', `Você pode anexar até ${MAX_DOCUMENTOS} arquivos por registro.`);
            return;
        }

        try {
            const resultado = await DocumentPicker.getDocumentAsync({
                copyToCacheDirectory: true,
                multiple: true,
                type: TIPOS_DOCUMENTO,
            });
            if (resultado.canceled) return;

            const disponiveis = MAX_DOCUMENTOS - documentos.length;
            const validos = [];
            const invalidos = [];
            resultado.assets.slice(0, disponiveis).forEach((arquivo) => {
                if (arquivo.size && arquivo.size > MAX_DOCUMENTO_BYTES) invalidos.push(arquivo.name);
                else validos.push(arquivo);
            });
            setDocumentos((atuais) => [...atuais, ...validos]);

            const excedeuQuantidade = resultado.assets.length > disponiveis;
            if (invalidos.length || excedeuQuantidade) {
                const mensagens = [];
                if (invalidos.length) mensagens.push(`Arquivos acima de 10 MB: ${invalidos.join(', ')}.`);
                if (excedeuQuantidade) mensagens.push(`Somente os primeiros ${disponiveis} arquivos foram considerados.`);
                Alert.alert('Alguns documentos não foram adicionados', mensagens.join('\n'));
            }
        } catch {
            Alert.alert('Não foi possível selecionar', 'Verifique a permissão de acesso aos arquivos e tente novamente.');
        }
    }

    async function salvarRegistro() {
        const textoEvolucao = evolucao.trim();
        const nota = dor.trim();
        if (!textoEvolucao) {
            Alert.alert('Evolução obrigatória', 'Descreva a evolução clínica antes de salvar o prontuário.');
            return;
        }
        if (totalCaracteres > 2000) {
            Alert.alert('Registro muito longo', 'Evolução e observações, juntas, devem ter no máximo 2.000 caracteres.');
            return;
        }
        if (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10)) {
            Alert.alert('Nota de dor inválida', 'Informe uma nota de 0 a 10.');
            return;
        }

        setSalvando(true);
        try {
            const resposta = await registrarObservacaoPaciente(
                pacienteId,
                montarTextoRegistro(textoEvolucao, observacoes),
                nota === '' ? null : Number(nota),
            );
            const falhas = [];
            for (const documento of documentos) {
                try {
                    await anexarDocumentoProntuario(pacienteId, resposta.id, documento);
                } catch {
                    falhas.push(documento.name);
                }
            }

            setEvolucao('');
            setObservacoes('');
            setDor('');
            setDocumentos([]);
            await carregar();

            if (falhas.length) {
                Alert.alert(
                    'Evolução salva com pendências',
                    `O registro foi criado, mas não foi possível anexar: ${falhas.join(', ')}.`,
                );
            } else {
                Alert.alert('Prontuário atualizado', 'A evolução foi registrada com sucesso.');
            }
        } catch (falha) {
            Alert.alert('Não foi possível salvar', falha.message || 'Tente novamente em instantes.');
        } finally {
            setSalvando(false);
        }
    }

    function confirmarAlta() {
        if (resumo.trim().length < 20 || orientacoes.trim().length < 20) {
            Alert.alert('Confira o relatório', 'Escreva pelo menos 20 caracteres no resumo clínico e nas orientações.');
            return;
        }
        Alert.alert('Registrar alta?', 'O plano ativo será encerrado e o paciente poderá consultar o relatório final.', [
            { text: 'Voltar', style: 'cancel' },
            {
                text: 'Registrar alta',
                onPress: async () => {
                    setSalvando(true);
                    try {
                        const resposta = await registrarAltaPaciente(pacienteId, resumo.trim(), orientacoes.trim());
                        setAlta(resposta.alta);
                        setEstadoPlano('concluido');
                        setResumo('');
                        setOrientacoes('');
                        await carregar();
                        Alert.alert('Alta registrada', 'O relatório está disponível para o paciente. Agora você pode criar um plano de manutenção.');
                    } catch (falha) {
                        Alert.alert('Não foi possível registrar a alta', falha.message);
                    } finally {
                        setSalvando(false);
                    }
                },
            },
        ]);
    }

    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title="Prontuário" />
            <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
                <View style={styles.pacienteResumo}>
                    <View style={styles.pacienteAvatar}>
                        <Text style={styles.pacienteIniciais}>{paciente?.initials || 'P'}</Text>
                    </View>
                    <View style={styles.pacienteInfo}>
                        <Text numberOfLines={1} style={styles.pacienteNome}>{paciente?.name || 'Paciente'}</Text>
                        <Text style={styles.pacienteLegenda}>Prontuário fisioterapêutico</Text>
                    </View>
                    <Feather name="shield" size={20} color="#178A61" />
                </View>

                <View accessibilityRole="tablist" style={styles.abas}>
                    <Pressable
                        accessibilityRole="tab"
                        accessibilityState={{ selected: aba === 'registros' }}
                        onPress={() => setAba('registros')}
                        style={[styles.aba, aba === 'registros' && styles.abaAtiva]}
                    >
                        <Text style={[styles.abaTexto, aba === 'registros' && styles.abaTextoAtivo]}>Registros</Text>
                    </Pressable>
                    <Pressable
                        accessibilityRole="tab"
                        accessibilityState={{ selected: aba === 'alta' }}
                        onPress={() => setAba('alta')}
                        style={[styles.aba, aba === 'alta' && styles.abaAtiva]}
                    >
                        <Text style={[styles.abaTexto, aba === 'alta' && styles.abaTextoAtivo]}>Alta clínica</Text>
                    </Pressable>
                </View>

                {carregando ? <ActivityIndicator color="#146BE8" style={styles.carregando} /> : null}
                {erro ? (
                    <Pressable accessibilityRole="button" onPress={carregar} style={styles.erroBox}>
                        <Feather name="alert-circle" size={18} color="#B42318" />
                        <Text style={styles.erro}>{erro} Toque para tentar novamente.</Text>
                    </Pressable>
                ) : null}

                {aba === 'registros' ? (
                    <>
                        <View style={styles.formCard}>
                            <View style={styles.cardTituloLinha}>
                                <View style={styles.cardTituloIcone}>
                                    <Feather name="edit-3" size={18} color="#075FC5" />
                                </View>
                                <View style={styles.cardTituloTextos}>
                                    <Text style={styles.titulo}>Nova evolução</Text>
                                    <Text style={styles.ajudaCurta}>Registre o atendimento no prontuário.</Text>
                                </View>
                            </View>

                            <Text style={styles.rotulo}>Evolução clínica *</Text>
                            <TextInput
                                accessibilityLabel="Evolução clínica"
                                maxLength={1800}
                                multiline
                                onChangeText={setEvolucao}
                                placeholder="Descreva resposta ao tratamento, condutas e progresso..."
                                placeholderTextColor="#8B98A9"
                                style={[styles.entrada, styles.textoLongo]}
                                textAlignVertical="top"
                                value={evolucao}
                            />

                            <Text style={styles.rotulo}>Observações complementares</Text>
                            <TextInput
                                accessibilityLabel="Observações complementares"
                                maxLength={700}
                                multiline
                                onChangeText={setObservacoes}
                                placeholder="Intercorrências, recomendações ou informações adicionais..."
                                placeholderTextColor="#8B98A9"
                                style={[styles.entrada, styles.observacoesEntrada]}
                                textAlignVertical="top"
                                value={observacoes}
                            />

                            <View style={styles.campoComContador}>
                                <View style={styles.dorCampo}>
                                    <Text style={styles.rotulo}>Dor relatada</Text>
                                    <View style={styles.dorEntradaLinha}>
                                        <TextInput
                                            accessibilityLabel="Dor relatada, opcional, de zero a dez"
                                            keyboardType="number-pad"
                                            maxLength={2}
                                            onChangeText={setDor}
                                            placeholder="0"
                                            placeholderTextColor="#8B98A9"
                                            style={[styles.entrada, styles.dorEntrada]}
                                            value={dor}
                                        />
                                        <Text style={styles.dorSufixo}>/ 10</Text>
                                    </View>
                                </View>
                                <Text style={[styles.contador, totalCaracteres > 2000 && styles.contadorErro]}>
                                    {totalCaracteres}/2000
                                </Text>
                            </View>

                            <View style={styles.divisor} />
                            <View style={styles.documentosCabecalho}>
                                <View>
                                    <Text style={styles.rotulo}>Documentos</Text>
                                    <Text style={styles.ajudaCurta}>PDF, imagem ou Word · até 10 MB</Text>
                                </View>
                                <Text style={styles.documentosContador}>{documentos.length}/{MAX_DOCUMENTOS}</Text>
                            </View>
                            <Pressable
                                accessibilityLabel="Selecionar documentos"
                                accessibilityRole="button"
                                disabled={documentos.length >= MAX_DOCUMENTOS}
                                onPress={selecionarDocumentos}
                                style={({ pressed }) => [
                                    styles.anexarBotao,
                                    documentos.length >= MAX_DOCUMENTOS && styles.desabilitado,
                                    pressed && styles.pressionado,
                                ]}
                            >
                                <Feather name="paperclip" size={18} color="#075FC5" />
                                <Text style={styles.anexarBotaoTexto}>Selecionar documentos</Text>
                            </Pressable>

                            {documentos.map((documento, index) => (
                                <View key={`${documento.uri}-${index}`} style={styles.documentoSelecionado}>
                                    <View style={styles.anexoIcone}>
                                        <Feather name="file-text" size={18} color="#075FC5" />
                                    </View>
                                    <View style={styles.anexoInfo}>
                                        <Text numberOfLines={1} style={styles.anexoNome}>{documento.name}</Text>
                                        <Text style={styles.meta}>{formatarTamanho(documento.size)}</Text>
                                    </View>
                                    <Pressable
                                        accessibilityLabel={`Remover ${documento.name}`}
                                        accessibilityRole="button"
                                        hitSlop={10}
                                        onPress={() => setDocumentos((atuais) => atuais.filter((_, itemIndex) => itemIndex !== index))}
                                    >
                                        <Feather name="x" size={20} color="#B42318" />
                                    </Pressable>
                                </View>
                            ))}

                            <Pressable
                                accessibilityRole="button"
                                disabled={salvando}
                                onPress={salvarRegistro}
                                style={({ pressed }) => [styles.botao, salvando && styles.desabilitado, pressed && styles.botaoPressionado]}
                            >
                                {salvando ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Feather name="save" size={18} color="#FFFFFF" />}
                                <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Salvar no prontuário'}</Text>
                            </Pressable>
                        </View>

                        <View style={styles.historicoCabecalho}>
                            <Text style={styles.secao}>Histórico clínico</Text>
                            <Text style={styles.totalRegistros}>{registros.length} {registros.length === 1 ? 'registro' : 'registros'}</Text>
                        </View>
                        {!carregando && !registros.length ? (
                            <View style={styles.vazio}>
                                <View style={styles.vazioIcone}>
                                    <Feather name="clipboard" size={25} color="#617087" />
                                </View>
                                <Text style={styles.vazioTitulo}>Nenhum registro clínico</Text>
                                <Text style={styles.vazioTexto}>A primeira evolução salva aparecerá aqui.</Text>
                            </View>
                        ) : null}
                        {registros.map((registro) => <RegistroCard key={registro.id} registro={registro} />)}
                    </>
                ) : (
                    <>
                        <Text style={styles.secao}>Alta e relatório final</Text>
                        {alta ? (
                            <View style={styles.formCard}>
                                <View style={styles.altaTitulo}>
                                    <View style={styles.altaIcone}>
                                        <Feather name="check-circle" size={21} color="#178A61" />
                                    </View>
                                    <Text style={styles.titulo}>Alta registrada</Text>
                                </View>
                                <Text style={styles.corpo}>{alta.texto_relatorio}</Text>
                                <Text style={styles.ajuda}>O relatório também está disponível no aplicativo do paciente.</Text>
                                <Pressable
                                    accessibilityRole="button"
                                    onPress={() => navigation.navigate('EditarPlanoPaciente', { patient: paciente })}
                                    style={styles.botao}
                                >
                                    <Feather name="activity" size={18} color="#FFFFFF" />
                                    <Text style={styles.textoBotao}>
                                        {estadoPlano === 'manutencao' ? 'Editar plano de manutenção' : 'Criar plano de manutenção'}
                                    </Text>
                                </Pressable>
                            </View>
                        ) : (
                            <View style={styles.formCard}>
                                <Text style={styles.ajuda}>Após resolver as consultas futuras, escreva a conclusão clínica e as orientações para o paciente. Os totais registrados serão incluídos automaticamente.</Text>
                                <Text style={styles.rotulo}>Resumo clínico</Text>
                                <TextInput
                                    accessibilityLabel="Resumo clínico da alta"
                                    maxLength={3000}
                                    multiline
                                    onChangeText={setResumo}
                                    style={[styles.entrada, styles.textoLongo]}
                                    textAlignVertical="top"
                                    value={resumo}
                                />
                                <Text style={styles.rotulo}>Orientações após a alta</Text>
                                <TextInput
                                    accessibilityLabel="Orientações após a alta"
                                    maxLength={3000}
                                    multiline
                                    onChangeText={setOrientacoes}
                                    style={[styles.entrada, styles.textoLongo]}
                                    textAlignVertical="top"
                                    value={orientacoes}
                                />
                                <Pressable disabled={salvando} onPress={confirmarAlta} style={[styles.botao, salvando && styles.desabilitado]}>
                                    <Feather name="check-circle" size={18} color="#FFFFFF" />
                                    <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Registrar alta e gerar relatório'}</Text>
                                </Pressable>
                            </View>
                        )}
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 52 },
    pacienteResumo: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, flexDirection: 'row', padding: 14 },
    pacienteAvatar: { alignItems: 'center', backgroundColor: '#DDEBFF', borderRadius: 23, height: 46, justifyContent: 'center', width: 46 },
    pacienteIniciais: { color: '#075FC5', fontSize: 16, fontWeight: '800' },
    pacienteInfo: { flex: 1, marginHorizontal: 12 },
    pacienteNome: { color: '#10264A', fontSize: 17, fontWeight: '800' },
    pacienteLegenda: { color: '#617087', fontSize: 13, marginTop: 3 },
    abas: { backgroundColor: '#E9EFF6', borderRadius: 10, flexDirection: 'row', marginBottom: 4, marginTop: 16, padding: 4 },
    aba: { alignItems: 'center', borderRadius: 8, flex: 1, minHeight: 42, justifyContent: 'center', paddingHorizontal: 10 },
    abaAtiva: { backgroundColor: '#FFFFFF', shadowColor: '#10264A', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3, elevation: 2 },
    abaTexto: { color: '#617087', fontSize: 14, fontWeight: '700' },
    abaTextoAtivo: { color: '#075FC5' },
    carregando: { marginVertical: 18 },
    erroBox: { alignItems: 'center', backgroundColor: '#FEF3F2', borderColor: '#FECDCA', borderRadius: 10, borderWidth: 1, flexDirection: 'row', gap: 9, marginTop: 14, padding: 12 },
    erro: { color: '#B42318', flex: 1, lineHeight: 19 },
    formCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, marginTop: 16, padding: 16 },
    cardTituloLinha: { alignItems: 'center', flexDirection: 'row', marginBottom: 18 },
    cardTituloIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
    cardTituloTextos: { flex: 1, marginLeft: 11 },
    titulo: { color: '#10264A', fontSize: 17, fontWeight: '800' },
    ajudaCurta: { color: '#617087', fontSize: 12, marginTop: 3 },
    rotulo: { color: '#344054', fontSize: 13, fontWeight: '700', marginBottom: 7 },
    entrada: { backgroundColor: '#FBFCFE', borderColor: '#BDC9D8', borderRadius: 9, borderWidth: 1, color: '#10264A', fontSize: 15, marginBottom: 14, padding: 12 },
    textoLongo: { minHeight: 112 },
    observacoesEntrada: { minHeight: 82 },
    campoComContador: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between' },
    dorCampo: { flex: 1 },
    dorEntradaLinha: { alignItems: 'center', flexDirection: 'row' },
    dorEntrada: { marginBottom: 0, textAlign: 'center', width: 58 },
    dorSufixo: { color: '#617087', marginLeft: 8 },
    contador: { color: '#7A889B', fontSize: 12, marginBottom: 12 },
    contadorErro: { color: '#B42318', fontWeight: '700' },
    divisor: { backgroundColor: '#E5EBF2', height: 1, marginVertical: 16 },
    documentosCabecalho: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
    documentosContador: { color: '#617087', fontSize: 12, fontWeight: '700' },
    anexarBotao: { alignItems: 'center', backgroundColor: '#F3F8FF', borderColor: '#9FC5F8', borderRadius: 9, borderStyle: 'dashed', borderWidth: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', minHeight: 48, padding: 12 },
    anexarBotaoTexto: { color: '#075FC5', fontWeight: '700' },
    documentoSelecionado: { alignItems: 'center', borderBottomColor: '#E5EBF2', borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 11 },
    anexoIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 8, height: 34, justifyContent: 'center', width: 34 },
    anexoInfo: { flex: 1, marginHorizontal: 10 },
    anexoNome: { color: '#273B59', fontSize: 13, fontWeight: '700' },
    botao: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 9, flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 18, minHeight: 49, padding: 13 },
    botaoPressionado: { backgroundColor: '#075FC5' },
    textoBotao: { color: '#FFFFFF', fontWeight: '800' },
    desabilitado: { opacity: 0.52 },
    pressionado: { opacity: 0.7 },
    historicoCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, marginTop: 25 },
    secao: { color: '#10264A', fontSize: 19, fontWeight: '800', marginTop: 20, marginBottom: 10 },
    totalRegistros: { color: '#617087', fontSize: 12 },
    vazio: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, padding: 26 },
    vazioIcone: { alignItems: 'center', backgroundColor: '#EDF2F7', borderRadius: 24, height: 48, justifyContent: 'center', width: 48 },
    vazioTitulo: { color: '#344054', fontSize: 15, fontWeight: '700', marginTop: 10 },
    vazioTexto: { color: '#617087', fontSize: 13, marginTop: 4 },
    registroCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderLeftColor: '#146BE8', borderLeftWidth: 4, borderRadius: 12, borderWidth: 1, marginBottom: 12, padding: 15 },
    registroCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
    autorContainer: { alignItems: 'center', flex: 1, flexDirection: 'row' },
    autorIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 16, height: 32, justifyContent: 'center', width: 32 },
    autorTextos: { flex: 1, marginLeft: 9 },
    autor: { color: '#273B59', fontSize: 13, fontWeight: '800' },
    meta: { color: '#7A889B', fontSize: 11, marginTop: 2 },
    dorBadge: { backgroundColor: '#FFF3E8', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 5 },
    dorBadgeText: { color: '#B54708', fontSize: 11, fontWeight: '800' },
    registroRotulo: { color: '#52637C', fontSize: 11, fontWeight: '800', letterSpacing: 0.4, marginBottom: 5, textTransform: 'uppercase' },
    corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    observacaoBox: { backgroundColor: '#F7F9FC', borderRadius: 8, marginTop: 12, padding: 11 },
    observacaoRotulo: { color: '#52637C', fontSize: 12, fontWeight: '800', marginBottom: 4 },
    observacaoTexto: { color: '#475467', fontSize: 14, lineHeight: 21 },
    anexosRegistro: { borderTopColor: '#E5EBF2', borderTopWidth: 1, marginTop: 14, paddingTop: 12 },
    anexoLinha: { alignItems: 'center', flexDirection: 'row', minHeight: 45, paddingVertical: 5 },
    altaTitulo: { alignItems: 'center', flexDirection: 'row', gap: 10, marginBottom: 14 },
    altaIcone: { alignItems: 'center', backgroundColor: '#E8F7F0', borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 12, marginTop: 10 },
});
