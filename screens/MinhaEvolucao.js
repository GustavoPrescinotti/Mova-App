// Importa os módulos ou valores indicados: import { Text, TextInput } from '../components/AccessibleText';
import { Text, TextInput } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import React, { useCallback, useState } from 'react';
import React, { useCallback, useState } from 'react';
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
// Importa os módulos ou valores indicados: import { useFocusEffect } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
// Importa os módulos ou valores indicados: import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa os módulos ou valores indicados: import { meuDiario, minhaAlta, registrarMeuDiario } from '../services/sprintMobile';
import { meuDiario, minhaAlta, registrarMeuDiario } from '../services/sprintMobile';

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function MinhaEvolucao({ navigation }) {
export default function MinhaEvolucao({ navigation }) {
    // Declara ou atualiza os dados usados por este trecho: const [registros, setRegistros] = useState([]);
    const [registros, setRegistros] = useState([]);
    // Declara ou atualiza os dados usados por este trecho: const [alta, setAlta] = useState(null);
    const [alta, setAlta] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [texto, setTexto] = useState('');
    const [texto, setTexto] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [dor, setDor] = useState('');
    const [dor, setDor] = useState('');
    // Declara ou atualiza os dados usados por este trecho: const [carregando, setCarregando] = useState(true);
    const [carregando, setCarregando] = useState(true);
    // Declara ou atualiza os dados usados por este trecho: const [salvando, setSalvando] = useState(false);
    const [salvando, setSalvando] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [erro, setErro] = useState('');
    const [erro, setErro] = useState('');

    // Declara ou atualiza os dados usados por este trecho: const carregar = useCallback(async () => {
    const carregar = useCallback(async () => {
        // Continua a instrução iniciada nas linhas anteriores: setCarregando(true);
        setCarregando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Declara ou atualiza os dados usados por este trecho: const [diario, relatorio] = await Promise.all([meuDiario(), minhaAlta()]);
            const [diario, relatorio] = await Promise.all([meuDiario(), minhaAlta()]);
            // Continua a instrução iniciada nas linhas anteriores: setRegistros(diario.registros || []);
            setRegistros(diario.registros || []);
            // Continua a instrução iniciada nas linhas anteriores: setAlta(relatorio.alta || null);
            setAlta(relatorio.alta || null);
            // Continua a instrução iniciada nas linhas anteriores: setErro('');
            setErro('');
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: setErro(falha.message || 'Não foi possível carregar sua evolução.');
            setErro(falha.message || 'Não foi possível carregar sua evolução.');
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setCarregando(false);
            setCarregando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Continua a instrução iniciada nas linhas anteriores: useFocusEffect(useCallback(() => { carregar(); }, [carregar]));
    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    // Define uma função para agrupar este comportamento: async function salvar() {
    async function salvar() {
        // Declara ou atualiza os dados usados por este trecho: const observacao = texto.trim();
        const observacao = texto.trim();
        // Declara ou atualiza os dados usados por este trecho: const nota = dor.trim();
        const nota = dor.trim();
        // Controla este caminho condicional: if (!observacao || observacao.length > 2000 || (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10)))
        if (!observacao || observacao.length > 2000 || (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10))) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Confira o registro', 'Escreva uma observação e, se informar dor, use uma nota de 0 a 10.');
            Alert.alert('Confira o registro', 'Escreva uma observação e, se informar dor, use uma nota de 0 a 10.');
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Continua a instrução iniciada nas linhas anteriores: setSalvando(true);
        setSalvando(true);
        // Organiza o tratamento de erros neste trecho: try {
        try {
            // Aguarda a conclusão da operação assíncrona: await registrarMeuDiario(observacao, nota === '' ? null : Number(nota));
            await registrarMeuDiario(observacao, nota === '' ? null : Number(nota));
            // Continua a instrução iniciada nas linhas anteriores: setTexto('');
            setTexto('');
            // Continua a instrução iniciada nas linhas anteriores: setDor('');
            setDor('');
            // Aguarda a conclusão da operação assíncrona: await carregar();
            await carregar();
        // Continua a instrução iniciada nas linhas anteriores: } catch (falha) {
        } catch (falha) {
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert('Não foi possível salvar', falha.message);
            Alert.alert('Não foi possível salvar', falha.message);
        // Continua a instrução iniciada nas linhas anteriores: } finally {
        } finally {
            // Continua a instrução iniciada nas linhas anteriores: setSalvando(false);
            setSalvando(false);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView style={styles.tela} edges={['top']}>
            <ScreenHeader navigation={navigation} title="Minha evolução" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <Text style={styles.ajuda}>Registre como você está se sentindo. Seu fisioterapeuta vinculado poderá acompanhar seus relatos.</Text>
                {carregando && <ActivityIndicator color="#146BE8" />}
                {!!erro && <Text style={styles.erro}>{erro}</Text>}

                <View style={styles.cartao}>
                    <Text style={styles.titulo}>Novo registro no diário</Text>
                    <TextInput
                        accessibilityLabel="Como foi sua evolução?"
                        maxLength={2000}
                        multiline
                        onChangeText={setTexto}
                        placeholder="Conte como você se sentiu hoje..."
                        style={[styles.entrada, styles.textoLongo]}
                        value={texto}
                    />
                    <TextInput
                        accessibilityLabel="Nível de dor, opcional"
                        keyboardType="number-pad"
                        maxLength={2}
                        onChangeText={setDor}
                        placeholder="Dor de 0 a 10 (opcional)"
                        style={styles.entrada}
                        value={dor}
                    />
                    <Pressable disabled={salvando} onPress={salvar} style={styles.botao}>
                        <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Salvar registro'}</Text>
                    </Pressable>
                </View>

                <Text style={styles.secao}>Histórico do diário</Text>
                {!carregando && !registros.length && <Text style={styles.ajuda}>Ainda não há registros.</Text>}
                {registros.map((registro) => (
                    <View key={registro.id} style={styles.cartao}>
                        <Text style={styles.meta}>{new Date(registro.data).toLocaleString('pt-BR')} · {registro.autor}</Text>
                        <Text style={styles.corpo}>{registro.texto}</Text>
                        {registro.dor != null && <Text style={styles.meta}>Dor informada: {registro.dor}/10</Text>}
                    </View>
                ))}

                <Text style={styles.secao}>Relatório de alta</Text>
                {alta ? <View style={styles.cartao}>
                    <Text style={styles.titulo}>Alta de {new Date(alta.data).toLocaleDateString('pt-BR')}</Text>
                    <Text style={styles.corpo}>{alta.texto_relatorio}</Text>
                </View> : !carregando && <Text style={styles.ajuda}>Nenhuma alta foi registrada para seu tratamento.</Text>}
            </ScrollView>
            <MenuUsuario activeTab="Home" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { flex: 1, backgroundColor: '#F6FAFD' },
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 18, paddingBottom: 42 },
    conteudo: { padding: 18, paddingBottom: 42 },
    // Continua a instrução iniciada nas linhas anteriores: secao: { fontSize: 19, fontWeight: '700', color: '#10264A', marginTop: 20, marginBottom: 10 },
    secao: { fontSize: 19, fontWeight: '700', color: '#10264A', marginTop: 20, marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: cartao: { backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#DFE7F1', padding: 16, marg
    cartao: { backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#DFE7F1', padding: 16, marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: titulo: { fontSize: 17, fontWeight: '700', color: '#10264A', marginBottom: 10 },
    titulo: { fontSize: 17, fontWeight: '700', color: '#10264A', marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    // Continua a instrução iniciada nas linhas anteriores: meta: { color: '#52637C', fontSize: 13, marginBottom: 6 },
    meta: { color: '#52637C', fontSize: 13, marginBottom: 6 },
    // Continua a instrução iniciada nas linhas anteriores: ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 14 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 14 },
    // Continua a instrução iniciada nas linhas anteriores: erro: { color: '#B42318', marginBottom: 12 },
    erro: { color: '#B42318', marginBottom: 12 },
    // Continua a instrução iniciada nas linhas anteriores: entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginBotto
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: textoLongo: { minHeight: 95, textAlignVertical: 'top' },
    textoLongo: { minHeight: 95, textAlignVertical: 'top' },
    // Continua a instrução iniciada nas linhas anteriores: botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 4 },
    botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 4 },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFF', fontWeight: '700' },
    textoBotao: { color: '#FFF', fontWeight: '700' },
// Fecha a estrutura aberta nas linhas anteriores.
});
