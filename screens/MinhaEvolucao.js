import { Text, TextInput } from '../components/AccessibleText';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import { meuDiario, minhaAlta, registrarMeuDiario } from '../services/sprintMobile';

export default function MinhaEvolucao({ navigation }) {
    const [registros, setRegistros] = useState([]);
    const [alta, setAlta] = useState(null);
    const [texto, setTexto] = useState('');
    const [dor, setDor] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');

    const carregar = useCallback(async () => {
        setCarregando(true);
        try {
            const [diario, relatorio] = await Promise.all([meuDiario(), minhaAlta()]);
            setRegistros(diario.registros || []);
            setAlta(relatorio.alta || null);
            setErro('');
        } catch (falha) {
            setErro(falha.message || 'Não foi possível carregar sua evolução.');
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

    async function salvar() {
        const observacao = texto.trim();
        const nota = dor.trim();
        if (!observacao || observacao.length > 2000 || (nota && (!/^\d{1,2}$/.test(nota) || Number(nota) > 10))) {
            Alert.alert('Confira o registro', 'Escreva uma observação e, se informar dor, use uma nota de 0 a 10.');
            return;
        }
        setSalvando(true);
        try {
            await registrarMeuDiario(observacao, nota === '' ? null : Number(nota));
            setTexto('');
            setDor('');
            await carregar();
        } catch (falha) {
            Alert.alert('Não foi possível salvar', falha.message);
        } finally {
            setSalvando(false);
        }
    }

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
    );
}

const styles = StyleSheet.create({
    tela: { flex: 1, backgroundColor: '#F6FAFD' },
    conteudo: { padding: 18, paddingBottom: 42 },
    secao: { fontSize: 19, fontWeight: '700', color: '#10264A', marginTop: 20, marginBottom: 10 },
    cartao: { backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#DFE7F1', padding: 16, marginBottom: 10 },
    titulo: { fontSize: 17, fontWeight: '700', color: '#10264A', marginBottom: 10 },
    corpo: { color: '#344054', fontSize: 15, lineHeight: 23 },
    meta: { color: '#52637C', fontSize: 13, marginBottom: 6 },
    ajuda: { color: '#52637C', lineHeight: 21, marginBottom: 14 },
    erro: { color: '#B42318', marginBottom: 12 },
    entrada: { borderWidth: 1, borderColor: '#BDC9D8', borderRadius: 8, padding: 10, color: '#10264A', marginBottom: 10 },
    textoLongo: { minHeight: 95, textAlignVertical: 'top' },
    botao: { backgroundColor: '#146BE8', borderRadius: 9, padding: 13, alignItems: 'center', marginTop: 4 },
    textoBotao: { color: '#FFF', fontWeight: '700' },
});
