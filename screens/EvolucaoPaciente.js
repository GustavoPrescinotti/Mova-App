// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import * as DocumentPicker from 'expo-document-picker';
import * as DocumentPicker from 'expo-document-picker';
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import React, { useCallback, useMemo, useState } from 'react';
import React, { useCallback, useMemo, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
    // Continua a instrução iniciada nas linhas anteriores: Alert,
    Alert,
    // Continua a instrução iniciada nas linhas anteriores: Pressable,
    Pressable,
    // Continua a instrução iniciada nas linhas anteriores: ScrollView,
    ScrollView,
    // Continua a instrução iniciada nas linhas anteriores: StyleSheet,
    StyleSheet,
    // Continua a instrução iniciada nas linhas anteriores: View,
    View,
// Continua a instrução iniciada nas linhas anteriores: } from 'react-native';
} from 'react-native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: altaPaciente,
    altaPaciente,
    // Continua a instrução iniciada nas linhas anteriores: anexarDocumentoProntuario,
    anexarDocumentoProntuario,
    // Continua a instrução iniciada nas linhas anteriores: abrirDocumentoProntuario,
    abrirDocumentoProntuario,
    // Continua a instrução iniciada nas linhas anteriores: diarioPaciente,
    diarioPaciente,
    // Continua a instrução iniciada nas linhas anteriores: planoPaciente,
    planoPaciente,
    // Continua a instrução iniciada nas linhas anteriores: registrarAltaPaciente,
    registrarAltaPaciente,
    // Continua a instrução iniciada nas linhas anteriores: registrarObservacaoPaciente,
    registrarObservacaoPaciente,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/sprintMobile';
} from '../services/sprintMobile';

// Declara ou atualiza os dados usados por este trecho: const MAX_DOCUMENTOS = 5;
const MAX_DOCUMENTOS = 5;
// Declara ou atualiza os dados usados por este trecho: const MAX_DOCUMENTO_BYTES = 10 * 1024 * 1024;
const MAX_DOCUMENTO_BYTES = 10 * 1024 * 1024;
// Declara ou atualiza os dados usados por este trecho: const TIPOS_DOCUMENTO = [
const TIPOS_DOCUMENTO = [
    // Continua a instrução iniciada nas linhas anteriores: 'application/pdf',
    'application/pdf',
    // Continua a instrução iniciada nas linhas anteriores: 'image/*',
    'image/*',
    // Continua a instrução iniciada nas linhas anteriores: 'application/msword',
    'application/msword',
    // Continua a instrução iniciada nas linhas anteriores: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
// Fecha a estrutura aberta nas linhas anteriores.
];

// Define uma função para agrupar este comportamento: function formatarTamanho(bytes) {
function formatarTamanho(bytes) {
    // Controla este caminho condicional: if (!Number.isFinite(bytes) || bytes <= 0) return '';
    if (!Number.isFinite(bytes) || bytes <= 0) return '';
    // Controla este caminho condicional: if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
    if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
    // Devolve o resultado desta função: return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function montarTextoRegistro(evolucao, observacoes) {
function montarTextoRegistro(evolucao, observacoes) {
    // Declara ou atualiza os dados usados por este trecho: const partes = [`[EVOLUÇÃO CLÍNICA]\n${evolucao.trim()}`];
    const partes = [`[EVOLUÇÃO CLÍNICA]\n${evolucao.trim()}`];
    // Controla este caminho condicional: if (observacoes.trim()) partes.push(`[OBSERVAÇÕES]\n${observacoes.trim()}`);
    if (observacoes.trim()) partes.push(`[OBSERVAÇÕES]\n${observacoes.trim()}`);
    // Devolve o resultado desta função: return partes.join('\n\n');
    return partes.join('\n\n');
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function separarTextoRegistro(texto) {
function separarTextoRegistro(texto) {
    // Declara ou atualiza os dados usados por este trecho: const valor = String(texto || '');
    const valor = String(texto || '');
    // Declara ou atualiza os dados usados por este trecho: const padrao = /^\[EVOLUÇÃO CLÍNICA\]\n([\s\S]*?)(?:\n\n\[OBSERVAÇÕES\]\n([\s\S]*))?$/;
    const padrao = /^\[EVOLUÇÃO CLÍNICA\]\n([\s\S]*?)(?:\n\n\[OBSERVAÇÕES\]\n([\s\S]*))?$/;
    // Declara ou atualiza os dados usados por este trecho: const resultado = valor.match(padrao);
    const resultado = valor.match(padrao);
    // Controla este caminho condicional: if (!resultado) return { evolucao: valor, observacoes: '' };
    if (!resultado) return { evolucao: valor, observacoes: '' };
    // Devolve o resultado desta função: return { evolucao: resultado[1]?.trim(), observacoes: resultado[2]?.trim() || '' };
    return { evolucao: resultado[1]?.trim(), observacoes: resultado[2]?.trim() || '' };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function normalizarAnexo(anexo, index) {
function normalizarAnexo(anexo, index) {
    // Controla este caminho condicional: if (typeof anexo === 'string') {
    if (typeof anexo === 'string') {
        // Devolve o resultado desta função: return { id: `${anexo}-${index}`, nome: anexo };
        return { id: `${anexo}-${index}`, nome: anexo };
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: ...anexo,
        ...anexo,
        // Continua a instrução iniciada nas linhas anteriores: id: anexo.id ?? anexo.id_anexo ?? `${anexo.nome || anexo.name}-${index}`,
        id: anexo.id ?? anexo.id_anexo ?? `${anexo.nome || anexo.name}-${index}`,
        // Continua a instrução iniciada nas linhas anteriores: nome: anexo.nome || anexo.name || anexo.nome_arquivo || 'Documento',
        nome: anexo.nome || anexo.name || anexo.nome_arquivo || 'Documento',
        // Continua a instrução iniciada nas linhas anteriores: tamanho: anexo.tamanho ?? anexo.size,
        tamanho: anexo.tamanho ?? anexo.size,
        // Continua a instrução iniciada nas linhas anteriores: url: anexo.url || anexo.caminho || anexo.download_url,
        url: anexo.url || anexo.caminho || anexo.download_url,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Define uma função para agrupar este comportamento: function RegistroCard({ registro, pacienteId }) {
function RegistroCard({ registro, pacienteId }) {
    // Declara ou atualiza os dados usados por este trecho: const { evolucao, observacoes } = separarTextoRegistro(registro.texto);
    const { evolucao, observacoes } = separarTextoRegistro(registro.texto);
    // Declara ou atualiza os dados usados por este trecho: const anexos = (registro.anexos || registro.documentos || []).map(normalizarAnexo);
    const anexos = (registro.anexos || registro.documentos || []).map(normalizarAnexo);

    // Define uma função para agrupar este comportamento: async function abrirAnexo(anexo) {
    async function abrirAnexo(anexo) {
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // A abertura usa a sessão atual; o arquivo do Drive permanece privado.
            // Aguarda a conclusão da operação assíncrona: await abrirDocumentoProntuario(pacienteId, registro.id, anexo);
            await abrirDocumentoProntuario(pacienteId, registro.id, anexo);
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível abrir', falha.message || 'Tente novamente.');
            Alert.alert('Não foi possível abrir', falha.message || 'Tente novamente.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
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
                                // Continua a instrução iniciada nas linhas anteriores: day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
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
                        // Insere este elemento na interface: <Pressable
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EvolucaoPaciente({ navigation, route }) {
export default function EvolucaoPaciente({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const paciente = route.params?.patient;
    const paciente = route.params?.patient;
    // Declara ou atualiza os dados usados por este trecho: const pacienteId = paciente?.id;
    const pacienteId = paciente?.id;
    // Declara ou atualiza os dados usados por este trecho: const [aba, setAba] = useState('registros');
    const [aba, setAba] = useState('registros');
    // Declara ou atualiza os dados usados por este trecho: const [registros, setRegistros] = useState([]);
    const [registros, setRegistros] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [alta, setAlta] = useState(null);
    const [alta, setAlta] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [estadoPlano, setEstadoPlano] = useState('ativo');
    const [estadoPlano, setEstadoPlano] = useState('ativo');
    // Declara ou atualiza os dados usados por este trecho: const [evolucao, setEvolucao] = useState('');
    const [evolucao, setEvolucao] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [observacoes, setObservacoes] = useState('');
    const [observacoes, setObservacoes] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [dor, setDor] = useState('');
    const [dor, setDor] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [documentos, setDocumentos] = useState([]);
    const [documentos, setDocumentos] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [resumo, setResumo] = useState('');
    const [resumo, setResumo] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [orientacoes, setOrientacoes] = useState('');
    const [orientacoes, setOrientacoes] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [salvando, setSalvando] = useState(false);
    const [salvando, setSalvando] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [erro, setErro] = useState('');
    const [erro, setErro] = useState('');

    // Declara ou atualiza os dados usados por este trecho: const totalCaracteres = useMemo(
    const totalCaracteres = useMemo(
        // Abre ou continua uma estrutura de dados ou chamada: () => montarTextoRegistro(evolucao, observacoes).length,
        () => montarTextoRegistro(evolucao, observacoes).length,
        // Abre ou continua uma estrutura de dados ou chamada: [evolucao, observacoes],
        [evolucao, observacoes],
    // Fecha a estrutura aberta nas linhas anteriores.
    );

    // Declara ou atualiza os dados usados por este trecho: const carregar = useCallback(async () => {
    const carregar = useCallback(async () => {
        // Controla este caminho condicional: if (!pacienteId) {
        if (!pacienteId) {
            // Continua a instrução iniciada nas linhas anteriores: setErro('Não foi possível identificar o paciente.');
            setErro('Não foi possível identificar o paciente.');
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
        setCarregando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [diario, relatorio, plano] = await Promise.all([
            const [diario, relatorio, plano] = await Promise.all([
                // Continua a instrução iniciada nas linhas anteriores: diarioPaciente(pacienteId),
                diarioPaciente(pacienteId),
                // Continua a instrução iniciada nas linhas anteriores: altaPaciente(pacienteId),
                altaPaciente(pacienteId),
                // Continua a instrução iniciada nas linhas anteriores: planoPaciente(pacienteId).catch(() => null),
                planoPaciente(pacienteId).catch(() => null),
            // Fecha a estrutura aberta nas linhas anteriores.
            ]);
            // Continua a instrução iniciada nas linhas anteriores: setRegistros(diario.registros || []);
            setRegistros(diario.registros || []);
            // Continua a instrução iniciada nas linhas anteriores: setAlta(relatorio.alta || null);
            setAlta(relatorio.alta || null);
            // Controla este caminho condicional: if (plano) setEstadoPlano(plano.estado || 'ativo');
            if (plano) setEstadoPlano(plano.estado || 'ativo');
            // Continua a instrução iniciada nas linhas anteriores: setErro('');
            setErro('');
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: setErro(falha.message || 'Não foi possível carregar o prontuário.');
            setErro(falha.message || 'Não foi possível carregar o prontuário.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, [pacienteId]);
    }, [pacienteId]);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => {
    useFocusEffect(useCallback(() => {
        // Continua a instrução iniciada nas linhas anteriores: carregar();
        carregar();
    // Continua a instrução iniciada nas linhas anteriores: }, [carregar]));
    }, [carregar]));

    // Define uma função para agrupar este comportamento: async function selecionarDocumentos() {
    async function selecionarDocumentos() {
        // Controla este caminho condicional: if (documentos.length >= MAX_DOCUMENTOS) {
        if (documentos.length >= MAX_DOCUMENTOS) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Limite de documentos', `Você pode anexar até ${MAX_DOCUMENTOS} arquivos por registro.`);
            Alert.alert('Limite de documentos', `Você pode anexar até ${MAX_DOCUMENTOS} arquivos por registro.`);
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const resultado = await DocumentPicker.getDocumentAsync({
            const resultado = await DocumentPicker.getDocumentAsync({
                // Continua a instrução iniciada nas linhas anteriores: copyToCacheDirectory: true,
                copyToCacheDirectory: true,
                // Continua a instrução iniciada nas linhas anteriores: multiple: true,
                multiple: true,
                // Continua a instrução iniciada nas linhas anteriores: type: TIPOS_DOCUMENTO,
                type: TIPOS_DOCUMENTO,
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Controla este caminho condicional: if (resultado.canceled) return;
            if (resultado.canceled) return;

            // Declara ou atualiza os dados usados por este trecho: const disponiveis = MAX_DOCUMENTOS - documentos.length;
            const disponiveis = MAX_DOCUMENTOS - documentos.length;
            // Declara ou atualiza os dados usados por este trecho: const validos = [];
            const validos = [];
            // Declara ou atualiza os dados usados por este trecho: const invalidos = [];
            const invalidos = [];
            // Continua a instrução iniciada nas linhas anteriores: resultado.assets.slice(0, disponiveis).forEach((arquivo) => {
            resultado.assets.slice(0, disponiveis).forEach((arquivo) => {
                // Controla este caminho condicional: if (arquivo.size && arquivo.size > MAX_DOCUMENTO_BYTES) invalidos.push(arquivo.name);
                if (arquivo.size && arquivo.size > MAX_DOCUMENTO_BYTES) invalidos.push(arquivo.name);
                // Controla este caminho condicional: else validos.push(arquivo);
                else validos.push(arquivo);
            // Fecha a estrutura aberta nas linhas anteriores.
            });
            // Continua a instrução iniciada nas linhas anteriores: setDocumentos((atuais) => [...atuais, ...validos]);
            setDocumentos((atuais) => [...atuais, ...validos]);

            // Declara ou atualiza os dados usados por este trecho: const excedeuQuantidade = resultado.assets.length > disponiveis;
            const excedeuQuantidade = resultado.assets.length > disponiveis;
            // Controla este caminho condicional: if (invalidos.length || excedeuQuantidade) {
            if (invalidos.length || excedeuQuantidade) {
                // Declara ou atualiza os dados usados por este trecho: const mensagens = [];
                const mensagens = [];
                // Controla este caminho condicional: if (invalidos.length) mensagens.push(`Arquivos acima de 10 MB: ${invalidos.join(', ')}.`);
                if (invalidos.length) mensagens.push(`Arquivos acima de 10 MB: ${invalidos.join(', ')}.`);
                // Controla este caminho condicional: if (excedeuQuantidade) mensagens.push(`Somente os primeiros ${disponiveis} arquivos foram considerados.`)
                if (excedeuQuantidade) mensagens.push(`Somente os primeiros ${disponiveis} arquivos foram considerados.`);
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Alguns documentos não foram adicionados', mensagens.join('\n'));
                Alert.alert('Alguns documentos não foram adicionados', mensagens.join('\n'));
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch {
        } catch {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível selecionar', 'Verifique a permissão de acesso aos arquivos e tente novamente.');
            Alert.alert('Não foi possível selecionar', 'Verifique a permissão de acesso aos arquivos e tente novamente.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: async function salvarRegistro() {
    async function salvarRegistro() {
        // Declara ou atualiza os dados usados por este trecho: const textoEvolucao = evolucao.trim();
        const textoEvolucao = evolucao.trim();
        // Declara ou atualiza os dados usados por este trecho: const nota = dor.trim();
        const nota = dor.trim();
        // Controla este caminho condicional: if (!textoEvolucao) {
        if (!textoEvolucao) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Evolução obrigatória', 'Descreva a evolução clínica antes de salvar o prontuário.');
            Alert.alert('Evolução obrigatória', 'Descreva a evolução clínica antes de salvar o prontuário.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (totalCaracteres > 2000) {
        if (totalCaracteres > 2000) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Registro muito longo', 'Evolução e observações, juntas, devem ter no máximo 2.000 caracteres.');
            Alert.alert('Registro muito longo', 'Evolução e observações, juntas, devem ter no máximo 2.000 caracteres.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10)) {
        if (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10)) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Nota de dor inválida', 'Informe uma nota de 0 a 10.');
            Alert.alert('Nota de dor inválida', 'Informe uma nota de 0 a 10.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
        setSalvando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const resposta = await registrarObservacaoPaciente(
            const resposta = await registrarObservacaoPaciente(
                // Continua a instrução iniciada nas linhas anteriores: pacienteId,
                pacienteId,
                // Continua a instrução iniciada nas linhas anteriores: montarTextoRegistro(textoEvolucao, observacoes),
                montarTextoRegistro(textoEvolucao, observacoes),
                // Atribui o valor calculado a partir desta expressão: nota === '' ? null : Number(nota),
                nota === '' ? null : Number(nota),
            // Fecha a estrutura aberta nas linhas anteriores.
            );
            // Declara ou atualiza os dados usados por este trecho: const falhas = [];
            const falhas = [];
            // Repete este bloco conforme a condição indicada: for (const documento of documentos) {
            for (const documento of documentos) {
                // Organiza o tratamento de erros neste trecho: try {
                try {
                    // Aguarda a conclusão da operação assíncrona: await anexarDocumentoProntuario(pacienteId, resposta.id, documento);
                    await anexarDocumentoProntuario(pacienteId, resposta.id, documento);
                // Continua a instrução iniciada nas linhas anteriores: } catch {
                } catch {
                    // Continua a instrução iniciada nas linhas anteriores: falhas.push(documento.name);
                    falhas.push(documento.name);
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Continua a instrução iniciada nas linhas anteriores: setEvolucao('');
            setEvolucao('');
            // Continua a instrução iniciada nas linhas anteriores: setObservacoes('');
            setObservacoes('');
            // Continua a instrução iniciada nas linhas anteriores: setDor('');
            setDor('');
            // Continua a instrução iniciada nas linhas anteriores: setDocumentos([]);
            setDocumentos([]);
            // Aguarda a conclusão da operação assíncrona: await carregar();
            await carregar();

            // Controla este caminho condicional: if (falhas.length) {
            if (falhas.length) {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
                Alert.alert(
                    // Continua a instrução iniciada nas linhas anteriores: 'Evolução salva com pendências',
                    'Evolução salva com pendências',
                    // Continua a instrução iniciada nas linhas anteriores: `O registro foi criado, mas não foi possível anexar: ${falhas.join(', ')}.`,
                    `O registro foi criado, mas não foi possível anexar: ${falhas.join(', ')}.`,
                // Fecha a estrutura aberta nas linhas anteriores.
                );
            // Continua a instrução iniciada nas linhas anteriores: } else {
            } else {
                // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Prontuário atualizado', 'A evolução foi registrada com sucesso.');
                Alert.alert('Prontuário atualizado', 'A evolução foi registrada com sucesso.');
            // Fecha a estrutura aberta nas linhas anteriores.
            }
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível salvar', falha.message || 'Tente novamente em instantes.');
            Alert.alert('Não foi possível salvar', falha.message || 'Tente novamente em instantes.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
            setSalvando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function confirmarAlta() {
    function confirmarAlta() {
        // Controla este caminho condicional: if (resumo.trim().length < 20 || orientacoes.trim().length < 20) {
        if (resumo.trim().length < 20 || orientacoes.trim().length < 20) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Confira o relatório', 'Escreva pelo menos 20 caracteres no resumo clínico e nas orientações.');
            Alert.alert('Confira o relatório', 'Escreva pelo menos 20 caracteres no resumo clínico e nas orientações.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Registrar alta?', 'O plano ativo será encerrado e o paciente poderá consultar o relatório final.'
        Alert.alert('Registrar alta?', 'O plano ativo será encerrado e o paciente poderá consultar o relatório final.', [
            // Abre ou continua uma estrutura de dados ou chamada: { text: 'Voltar', style: 'cancel' },
            { text: 'Voltar', style: 'cancel' },
            // Abre ou continua uma estrutura de dados ou chamada: {
            {
                // Continua a instrução iniciada nas linhas anteriores: text: 'Registrar alta',
                text: 'Registrar alta',
                // Continua a instrução iniciada nas linhas anteriores: onPress: async () => {
                onPress: async () => {
                    // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
                    setSalvando(true);
                    // Organiza o tratamento de erros neste trecho: try {
                    try {
                        // Declara ou atualiza os dados usados por este trecho: const resposta = await registrarAltaPaciente(pacienteId, resumo.trim(), orientacoes.trim());
                        const resposta = await registrarAltaPaciente(pacienteId, resumo.trim(), orientacoes.trim());
                        // Continua a instrução iniciada nas linhas anteriores: setAlta(resposta.alta);
                        setAlta(resposta.alta);
                        // Continua a instrução iniciada nas linhas anteriores: setEstadoPlano('concluido');
                        setEstadoPlano('concluido');
                        // Continua a instrução iniciada nas linhas anteriores: setResumo('');
                        setResumo('');
                        // Continua a instrução iniciada nas linhas anteriores: setOrientacoes('');
                        setOrientacoes('');
                        // Aguarda a conclusão da operação assíncrona: await carregar();
                        await carregar();
                        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Alta registrada', 'O relatório está disponível para o paciente. Agora você pode criar um plano de
                        Alert.alert('Alta registrada', 'O relatório está disponível para o paciente. Agora você pode criar um plano de manutenção.');
                    // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
                    } catch (falha) {
                        // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível registrar a alta', falha.message);
                        Alert.alert('Não foi possível registrar a alta', falha.message);
                    // Continua a instrução iniciada nas linhas anteriores: } finally {
                    } finally {
                        // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
                        setSalvando(false);
                    // Fecha a estrutura aberta nas linhas anteriores.
                    }
                // Fecha a estrutura aberta nas linhas anteriores.
                },
            // Fecha a estrutura aberta nas linhas anteriores.
            },
        // Fecha a estrutura aberta nas linhas anteriores.
        ]);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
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
                        {registros.map((registro) => <RegistroCard key={registro.id} registro={registro} pacienteId={pacienteId} />)}
                    </>
                // Continua a instrução iniciada nas linhas anteriores: ) : (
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
                        // Continua a instrução iniciada nas linhas anteriores: ) : (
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { flex: 1, backgroundColor: '#F6FAFD' },
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 18, paddingBottom: 52 },
    conteudo: { padding: 18, paddingBottom: 52 },
    // Continua a instrução iniciada nas linhas anteriores: pacienteResumo: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14,
    pacienteResumo: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, flexDirection: 'row', padding: 14 },
    // Continua a instrução iniciada nas linhas anteriores: pacienteAvatar: { alignItems: 'center', backgroundColor: '#DDEBFF', borderRadius: 23, height: 46, justifyConte
    pacienteAvatar: { alignItems: 'center', backgroundColor: '#DDEBFF', borderRadius: 23, height: 46, justifyContent: 'center', width: 46 },
    // Continua a instrução iniciada nas linhas anteriores: pacienteIniciais: { color: '#075FC5', fontSize: 16, fontWeight: '800' },
    pacienteIniciais: { color: '#075FC5', fontSize: 16, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: pacienteInfo: { flex: 1, marginHorizontal: 12 },
    pacienteInfo: { flex: 1, marginHorizontal: 12 },
    // Continua a instrução iniciada nas linhas anteriores: pacienteNome: { color: '#10264A', fontSize: 17, fontWeight: '800' },
    pacienteNome: { color: '#10264A', fontSize: 17, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: pacienteLegenda: { color: '#617087', fontSize: 13, marginTop: 3 },
    pacienteLegenda: { color: '#617087', fontSize: 13, marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: abas: { backgroundColor: '#E9EFF6', borderRadius: 10, flexDirection: 'row', marginBottom: 4, marginTop: 16, pa
    abas: { backgroundColor: '#E9EFF6', borderRadius: 10, flexDirection: 'row', marginBottom: 4, marginTop: 16, padding: 4 },
    // Continua a instrução iniciada nas linhas anteriores: aba: { alignItems: 'center', borderRadius: 8, flex: 1, minHeight: 42, justifyContent: 'center', paddingHorizon
    aba: { alignItems: 'center', borderRadius: 8, flex: 1, minHeight: 42, justifyContent: 'center', paddingHorizontal: 10 },
    // Continua a instrução iniciada nas linhas anteriores: abaAtiva: { backgroundColor: '#FFFFFF', shadowColor: '#10264A', shadowOffset: { width: 0, height: 1 }, shadowO
    abaAtiva: { backgroundColor: '#FFFFFF', shadowColor: '#10264A', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3, elevation: 2 },
    // Continua a instrução iniciada nas linhas anteriores: abaTexto: { color: '#617087', fontSize: 14, fontWeight: '700' },
    abaTexto: { color: '#617087', fontSize: 14, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: abaTextoAtivo: { color: '#075FC5' },
    abaTextoAtivo: { color: '#075FC5' },
    // Continua a instrução iniciada nas linhas anteriores: carregando: { marginVertical: 18 },
    carregando: { marginVertical: 18 },
    // Continua a instrução iniciada nas linhas anteriores: erroBox: { alignItems: 'center', backgroundColor: '#FEF3F2', borderColor: '#FECDCA', borderRadius: 10, borderW
    erroBox: { alignItems: 'center', backgroundColor: '#FEF3F2', borderColor: '#FECDCA', borderRadius: 10, borderWidth: 1, flexDirection: 'row', gap: 9, marginTop: 14, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: erro: { color: '#B42318', flex: 1, lineHeight: 19 },
    erro: { color: '#B42318', flex: 1, lineHeight: 19 },
    // Continua a instrução iniciada nas linhas anteriores: formCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, marginTop: 1
    formCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, marginTop: 16, padding: 16 },
    // Continua a instrução iniciada nas linhas anteriores: cardTituloLinha: { alignItems: 'center', flexDirection: 'row', marginBottom: 18 },
    cardTituloLinha: { alignItems: 'center', flexDirection: 'row', marginBottom: 18 },
    // Continua a instrução iniciada nas linhas anteriores: cardTituloIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 20, height: 40, justifyCont
    cardTituloIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
    // Continua a instrução iniciada nas linhas anteriores: cardTituloTextos: { flex: 1, marginLeft: 11 },
    cardTituloTextos: { flex: 1, marginLeft: 11 },
    // Continua a instrução iniciada nas linhas anteriores: titulo: { color: '#10264A', fontSize: 17, fontWeight: '800' },
    titulo: { color: '#10264A', fontSize: 17, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: ajudaCurta: { color: '#617087', fontSize: 12, marginTop: 3 },
    ajudaCurta: { color: '#617087', fontSize: 12, marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: rotulo: { color: '#344054', fontSize: 13, fontWeight: '700', marginBottom: 7 },
    rotulo: { color: '#344054', fontSize: 13, fontWeight: '700', marginBottom: 7 },
    // Continua a instrução iniciada nas linhas anteriores: entrada: { backgroundColor: '#FBFCFE', borderColor: '#BDC9D8', borderRadius: 9, borderWidth: 1, color: '#10264
    entrada: { backgroundColor: '#FBFCFE', borderColor: '#BDC9D8', borderRadius: 9, borderWidth: 1, color: '#10264A', fontSize: 15, marginBottom: 14, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: textoLongo: { minHeight: 112 },
    textoLongo: { minHeight: 112 },
    // Continua a instrução iniciada nas linhas anteriores: observacoesEntrada: { minHeight: 82 },
    observacoesEntrada: { minHeight: 82 },
    // Continua a instrução iniciada nas linhas anteriores: campoComContador: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between' },
    campoComContador: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: dorCampo: { flex: 1 },
    dorCampo: { flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: dorEntradaLinha: { alignItems: 'center', flexDirection: 'row' },
    dorEntradaLinha: { alignItems: 'center', flexDirection: 'row' },
    // Continua a instrução iniciada nas linhas anteriores: dorEntrada: { marginBottom: 0, textAlign: 'center', width: 58 },
    dorEntrada: { marginBottom: 0, textAlign: 'center', width: 58 },
    // Continua a instrução iniciada nas linhas anteriores: dorSufixo: { color: '#617087', marginLeft: 8 },
    dorSufixo: { color: '#617087', marginLeft: 8 },
    // Continua a instrução iniciada nas linhas anteriores: contador: { color: '#7A889B', fontSize: 12, marginBottom: 12 },
    contador: { color: '#7A889B', fontSize: 12, marginBottom: 12 },
    // Continua a instrução iniciada nas linhas anteriores: contadorErro: { color: '#B42318', fontWeight: '700' },
    contadorErro: { color: '#B42318', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: divisor: { backgroundColor: '#E5EBF2', height: 1, marginVertical: 16 },
    divisor: { backgroundColor: '#E5EBF2', height: 1, marginVertical: 16 },
    // Continua a instrução iniciada nas linhas anteriores: documentosCabecalho: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
    documentosCabecalho: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: documentosContador: { color: '#617087', fontSize: 12, fontWeight: '700' },
    documentosContador: { color: '#617087', fontSize: 12, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: anexarBotao: { alignItems: 'center', backgroundColor: '#F3F8FF', borderColor: '#9FC5F8', borderRadius: 9, bord
    anexarBotao: { alignItems: 'center', backgroundColor: '#F3F8FF', borderColor: '#9FC5F8', borderRadius: 9, borderStyle: 'dashed', borderWidth: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', minHeight: 48, padding: 12 },
    // Continua a instrução iniciada nas linhas anteriores: anexarBotaoTexto: { color: '#075FC5', fontWeight: '700' },
    anexarBotaoTexto: { color: '#075FC5', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: documentoSelecionado: { alignItems: 'center', borderBottomColor: '#E5EBF2', borderBottomWidth: 1, flexDirectio
    documentoSelecionado: { alignItems: 'center', borderBottomColor: '#E5EBF2', borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 11 },
    // Continua a instrução iniciada nas linhas anteriores: anexoIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 8, height: 34, justifyContent: '
    anexoIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 8, height: 34, justifyContent: 'center', width: 34 },
    // Continua a instrução iniciada nas linhas anteriores: anexoInfo: { flex: 1, marginHorizontal: 10 },
    anexoInfo: { flex: 1, marginHorizontal: 10 },
    // Continua a instrução iniciada nas linhas anteriores: anexoNome: { color: '#273B59', fontSize: 13, fontWeight: '700' },
    anexoNome: { color: '#273B59', fontSize: 13, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: botao: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 9, flexDirection: 'row', gap: 8, just
    botao: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 9, flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 18, minHeight: 49, padding: 13 },
    // Continua a instrução iniciada nas linhas anteriores: botaoPressionado: { backgroundColor: '#075FC5' },
    botaoPressionado: { backgroundColor: '#075FC5' },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFFFFF', fontWeight: '800' },
    textoBotao: { color: '#FFFFFF', fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: desabilitado: { opacity: 0.52 },
    desabilitado: { opacity: 0.52 },
    // Continua a instrução iniciada nas linhas anteriores: pressionado: { opacity: 0.7 },
    pressionado: { opacity: 0.7 },
    // Continua a instrução iniciada nas linhas anteriores: historicoCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBotto
    historicoCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, marginTop: 25 },
    // Continua a instrução iniciada nas linhas anteriores: secao: { color: '#10264A', fontSize: 19, fontWeight: '800', marginTop: 20, marginBottom: 10 },
    secao: { color: '#10264A', fontSize: 19, fontWeight: '800', marginTop: 20, marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: totalRegistros: { color: '#617087', fontSize: 12 },
    totalRegistros: { color: '#617087', fontSize: 12 },
    // Continua a instrução iniciada nas linhas anteriores: vazio: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWid
    vazio: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, padding: 26 },
    // Continua a instrução iniciada nas linhas anteriores: vazioIcone: { alignItems: 'center', backgroundColor: '#EDF2F7', borderRadius: 24, height: 48, justifyContent:
    vazioIcone: { alignItems: 'center', backgroundColor: '#EDF2F7', borderRadius: 24, height: 48, justifyContent: 'center', width: 48 },
    // Continua a instrução iniciada nas linhas anteriores: vazioTitulo: { color: '#344054', fontSize: 15, fontWeight: '700', marginTop: 10 },
    vazioTitulo: { color: '#344054', fontSize: 15, fontWeight: '700', marginTop: 10 },
    // Continua a instrução iniciada nas linhas anteriores: vazioTexto: { color: '#617087', fontSize: 13, marginTop: 4 },
    vazioTexto: { color: '#617087', fontSize: 13, marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: registroCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderLeftColor: '#146BE8', borderLeftWidt
    registroCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderLeftColor: '#146BE8', borderLeftWidth: 4, borderRadius: 12, borderWidth: 1, marginBottom: 12, padding: 15 },
    // Continua a instrução iniciada nas linhas anteriores: registroCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom
    registroCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
    // Continua a instrução iniciada nas linhas anteriores: autorContainer: { alignItems: 'center', flex: 1, flexDirection: 'row' },
    autorContainer: { alignItems: 'center', flex: 1, flexDirection: 'row' },
    // Continua a instrução iniciada nas linhas anteriores: autorIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 16, height: 32, justifyContent:
    autorIcone: { alignItems: 'center', backgroundColor: '#E8F2FF', borderRadius: 16, height: 32, justifyContent: 'center', width: 32 },
    // Continua a instrução iniciada nas linhas anteriores: autorTextos: { flex: 1, marginLeft: 9 },
    autorTextos: { flex: 1, marginLeft: 9 },
    // Continua a instrução iniciada nas linhas anteriores: autor: { color: '#273B59', fontSize: 13, fontWeight: '800' },
    autor: { color: '#273B59', fontSize: 13, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: meta: { color: '#7A889B', fontSize: 11, marginTop: 2 },
    meta: { color: '#7A889B', fontSize: 11, marginTop: 2 },
    // Continua a instrução iniciada nas linhas anteriores: dorBadge: { backgroundColor: '#FFF3E8', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 5 },
    dorBadge: { backgroundColor: '#FFF3E8', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 5 },
    // Continua a instrução iniciada nas linhas anteriores: dorBadgeText: { color: '#B54708', fontSize: 11, fontWeight: '800' },
    dorBadgeText: { color: '#B54708', fontSize: 11, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: registroRotulo: { color: '#52637C', fontSize: 11, fontWeight: '800', letterSpacing: 0.4, marginBottom: 5, text
    registroRotulo: { color: '#52637C', fontSize: 11, fontWeight: '800', letterSpacing: 0.4, marginBottom: 5, textTransform: 'uppercase' },
    // Continua a instrução iniciada nas linhas anteriores: corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    // Continua a instrução iniciada nas linhas anteriores: observacaoBox: { backgroundColor: '#F7F9FC', borderRadius: 8, marginTop: 12, padding: 11 },
    observacaoBox: { backgroundColor: '#F7F9FC', borderRadius: 8, marginTop: 12, padding: 11 },
    // Continua a instrução iniciada nas linhas anteriores: observacaoRotulo: { color: '#52637C', fontSize: 12, fontWeight: '800', marginBottom: 4 },
    observacaoRotulo: { color: '#52637C', fontSize: 12, fontWeight: '800', marginBottom: 4 },
    // Continua a instrução iniciada nas linhas anteriores: observacaoTexto: { color: '#475467', fontSize: 14, lineHeight: 21 },
    observacaoTexto: { color: '#475467', fontSize: 14, lineHeight: 21 },
    // Continua a instrução iniciada nas linhas anteriores: anexosRegistro: { borderTopColor: '#E5EBF2', borderTopWidth: 1, marginTop: 14, paddingTop: 12 },
    anexosRegistro: { borderTopColor: '#E5EBF2', borderTopWidth: 1, marginTop: 14, paddingTop: 12 },
    // Continua a instrução iniciada nas linhas anteriores: anexoLinha: { alignItems: 'center', flexDirection: 'row', minHeight: 45, paddingVertical: 5 },
    anexoLinha: { alignItems: 'center', flexDirection: 'row', minHeight: 45, paddingVertical: 5 },
    // Continua a instrução iniciada nas linhas anteriores: altaTitulo: { alignItems: 'center', flexDirection: 'row', gap: 10, marginBottom: 14 },
    altaTitulo: { alignItems: 'center', flexDirection: 'row', gap: 10, marginBottom: 14 },
    // Continua a instrução iniciada nas linhas anteriores: altaIcone: { alignItems: 'center', backgroundColor: '#E8F7F0', borderRadius: 20, height: 40, justifyContent: '
    altaIcone: { alignItems: 'center', backgroundColor: '#E8F7F0', borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
    // Continua a instrução iniciada nas linhas anteriores: ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 12, marginTop: 10 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 12, marginTop: 10 },
// Fecha a estrutura aberta nas linhas anteriores.
});
