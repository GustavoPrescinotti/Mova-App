// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React, { useEffect, useMemo, useState } from 'react';
import React, { useEffect, useMemo, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: ActivityIndicator,
    ActivityIndicator,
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
// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: calcularQualidadeExecucao,
    calcularQualidadeExecucao,
    // Continua a instrução iniciada nas linhas anteriores: compararAvaliacao,
    compararAvaliacao,
    // Continua a instrução iniciada nas linhas anteriores: resumirDor,
    resumirDor,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/resultadoAvaliacao';
} from '../services/resultadoAvaliacao';
// Importa os módulos ou valores indicados: import { getSession } from '../services/usuario/usuarioStorage';
import { getSession } from '../services/usuario/usuarioStorage';

// Declara ou atualiza os dados usados por este trecho: const APRESENTACAO = {
const APRESENTACAO = {
    // Continua a instrução iniciada nas linhas anteriores: melhorou: { cor: '#087A50', fundo: '#E5F8F0', icone: 'trending-down', texto: 'Melhorou' },
    melhorou: { cor: '#087A50', fundo: '#E5F8F0', icone: 'trending-down', texto: 'Melhorou' },
    // Continua a instrução iniciada nas linhas anteriores: piorou: { cor: '#B42318', fundo: '#FEECEB', icone: 'trending-up', texto: 'Aumentou' },
    piorou: { cor: '#B42318', fundo: '#FEECEB', icone: 'trending-up', texto: 'Aumentou' },
    // Continua a instrução iniciada nas linhas anteriores: igual: { cor: '#52637C', fundo: '#EEF2F6', icone: 'minus', texto: 'Permaneceu igual' },
    igual: { cor: '#52637C', fundo: '#EEF2F6', icone: 'minus', texto: 'Permaneceu igual' },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Declara ou atualiza os dados usados por este trecho: const QUALIDADE = {
const QUALIDADE = {
    // Continua a instrução iniciada nas linhas anteriores: excelente: { cor: '#087A50', fundo: '#DDF7EA' },
    excelente: { cor: '#087A50', fundo: '#DDF7EA' },
    // Continua a instrução iniciada nas linhas anteriores: boa: { cor: '#146BE8', fundo: '#E5F0FF' },
    boa: { cor: '#146BE8', fundo: '#E5F0FF' },
    // Continua a instrução iniciada nas linhas anteriores: regular: { cor: '#9A6700', fundo: '#FFF3CD' },
    regular: { cor: '#9A6700', fundo: '#FFF3CD' },
    // Continua a instrução iniciada nas linhas anteriores: precisa_melhorar: { cor: '#B42318', fundo: '#FEECEB' },
    precisa_melhorar: { cor: '#B42318', fundo: '#FEECEB' },
    // Continua a instrução iniciada nas linhas anteriores: nao_avaliada: { cor: '#52637C', fundo: '#EEF2F6' },
    nao_avaliada: { cor: '#52637C', fundo: '#EEF2F6' },
// Fecha a estrutura aberta nas linhas anteriores.
};

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function ResultadoExercicio({ navigation, route }) {
export default function ResultadoExercicio({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const [acessoPaciente, setAcessoPaciente] = useState(null);
    const [acessoPaciente, setAcessoPaciente] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const { exercicio, antes, depois, resultado, medidoPelaCamera = false, metricasVisao } = route.params ||
    const { exercicio, antes, depois, resultado, medidoPelaCamera = false, metricasVisao } = route.params || {};

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let ativo = true;
        let ativo = true;
        // Continua a instrução iniciada nas linhas anteriores: getSession()
        getSession()
            // Continua a instrução iniciada nas linhas anteriores: .then((sessao) => {
            .then((sessao) => {
                // Controla este caminho condicional: if (ativo) setAcessoPaciente(Number(sessao?.user?.profileType) === 0);
                if (ativo) setAcessoPaciente(Number(sessao?.user?.profileType) === 0);
            // Fecha a estrutura aberta nas linhas anteriores.
            })
            // Continua a instrução iniciada nas linhas anteriores: .catch(() => {
            .catch(() => {
                // Controla este caminho condicional: if (ativo) setAcessoPaciente(false);
                if (ativo) setAcessoPaciente(false);
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Devolve o resultado desta função: return () => { ativo = false; };
        return () => { ativo = false; };
    // Continua a instrução iniciada nas linhas anteriores: }, []);
    }, []);

    // Declara ou atualiza os dados usados por este trecho: const comparacoes = useMemo(
    const comparacoes = useMemo(
        // Abre ou continua uma estrutura de dados ou chamada: () => compararAvaliacao(antes, depois),
        () => compararAvaliacao(antes, depois),
        // Abre ou continua uma estrutura de dados ou chamada: [antes, depois],
        [antes, depois],
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Declara ou atualiza os dados usados por este trecho: const resumoDor = useMemo(() => resumirDor(antes, depois), [antes, depois]);
    const resumoDor = useMemo(() => resumirDor(antes, depois), [antes, depois]);
    // Declara ou atualiza os dados usados por este trecho: const desempenho = useMemo(
    const desempenho = useMemo(
        // Abre ou continua uma estrutura de dados ou chamada: () => calcularQualidadeExecucao(resultado?.corretas, resultado?.incorretas),
        () => calcularQualidadeExecucao(resultado?.corretas, resultado?.incorretas),
        // Abre ou continua uma estrutura de dados ou chamada: [resultado?.corretas, resultado?.incorretas],
        [resultado?.corretas, resultado?.incorretas],
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Declara ou atualiza os dados usados por este trecho: const visualQualidade = QUALIDADE[desempenho.nivel];
    const visualQualidade = QUALIDADE[desempenho.nivel];

    // Controla este caminho condicional: if (acessoPaciente === null) {
    if (acessoPaciente === null) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.centralizado}>
                <ActivityIndicator color="#146BE8" size="large" />
                <Text style={styles.carregando}>Preparando seu resultado...</Text>
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (!acessoPaciente || !exercicio || !antes || !depois) {
    if (!acessoPaciente || !exercicio || !antes || !depois) {
        // Devolve o resultado desta função: return (
        return (
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.centralizado}>
                <Feather name="lock" color="#B42318" size={38} />
                <Text style={styles.tituloErro}>Resultado exclusivo do paciente</Text>
                <Text style={styles.textoErro}>
                    Entre com o perfil do paciente para consultar esta avaliação.
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.botaoPrincipal}>
                    <Text style={styles.textoBotao}>Voltar</Text>
                </Pressable>
            </SafeAreaView>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
    return (
        <SafeAreaView edges={['top']} style={styles.tela}>
            <ScreenHeader navigation={navigation} title="Resultado do exercício" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <View style={styles.resumoCard}>
                    <View style={styles.iconeResumo}>
                        <Feather name="activity" color="#FFFFFF" size={28} />
                    </View>
                    <Text style={styles.nomeExercicio}>{exercicio.nome}</Text>
                    <Text style={styles.resumoDor}>{resumoDor}</Text>
                    <Text style={styles.explicacao}>
                        Comparação das notas informadas antes e depois da execução.
                    </Text>
                </View>

                <Text style={styles.secaoTitulo}>Sua evolução</Text>
                {comparacoes.map((comparacao) => {
                    // Declara ou atualiza os dados usados por este trecho: const visual = APRESENTACAO[comparacao.estado];
                    const visual = APRESENTACAO[comparacao.estado];
                    // Declara ou atualiza os dados usados por este trecho: const pontos = Math.abs(comparacao.diferenca);
                    const pontos = Math.abs(comparacao.diferenca);
                    // Devolve o resultado desta função: return (
                    return (
                        <View key={comparacao.campo} style={styles.comparacaoCard}>
                            <View style={styles.comparacaoCabecalho}>
                                <Text style={styles.comparacaoRotulo}>{comparacao.rotulo}</Text>
                                <View style={[styles.estadoBadge, { backgroundColor: visual.fundo }]}>
                                    <Feather name={visual.icone} color={visual.cor} size={15} />
                                    <Text style={[styles.estadoTexto, { color: visual.cor }]}>
                                        {visual.texto}{pontos ? ` ${pontos}` : ''}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.valoresLinha}>
                                <View style={styles.valorBloco}>
                                    <Text style={styles.valorLegenda}>Antes</Text>
                                    <Text style={styles.valorNumero}>{comparacao.antes}</Text>
                                </View>
                                <Feather name="arrow-right" color="#8291A5" size={22} />
                                <View style={styles.valorBloco}>
                                    <Text style={styles.valorLegenda}>Depois</Text>
                                    <Text style={[styles.valorNumero, { color: visual.cor }]}>
                                        {comparacao.depois}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    // Fecha a estrutura aberta nas linhas anteriores.
                    );
                })}

                <View style={styles.cameraCard}>
                    <View style={styles.cameraTituloLinha}>
                        <Feather name="camera" color="#146BE8" size={20} />
                        <Text style={styles.cameraTitulo}>
                            {medidoPelaCamera ? 'Medição da visão computacional' : 'Execução informada pelo paciente'}
                        </Text>
                    </View>
                    <View style={styles.desempenhoLinha}>
                        <View>
                            <Text style={styles.percentualLegenda}>Percentual de acerto</Text>
                            <Text style={styles.percentualValor}>
                                {desempenho.percentual == null ? '—' : `${desempenho.percentual}%`}
                            </Text>
                        </View>
                        <View style={[styles.qualidadeBadge, { backgroundColor: visualQualidade.fundo }]}>
                            <Text style={[styles.qualidadeTexto, { color: visualQualidade.cor }]}>
                                {desempenho.qualidade}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.cameraTexto}>
                        Repetições corretas: {resultado?.corretas ?? 0}
                    </Text>
                    <Text style={styles.cameraTexto}>
                        Repetições incorretas: {resultado?.incorretas ?? 0}
                    </Text>
                </View>

                {medidoPelaCamera && Number.isFinite(metricasVisao?.resumo?.notaMedia) && <View style={styles.cameraCard}>
                    <Text style={styles.cameraTitulo}>Qualidade dos movimentos</Text>
                    <Text style={styles.percentualValor}>{Math.round(metricasVisao.resumo.notaMedia)} / 100</Text>
                    <Text style={styles.cameraTexto}>Amplitude média: {Math.round(metricasVisao.resumo.amplitudeMedia || 0)}°</Text>
                    {!!metricasVisao.resumo.mensagem && <Text style={styles.cameraTexto}>{metricasVisao.resumo.mensagem}</Text>}
                    {(metricasVisao.repeticoes || []).slice(-5).map((repeticao, indice) => <Text key={indice} style={styles.cameraTexto}>Repetição {(metricasVisao.repeticoes || []).length - Math.min(5, (metricasVisao.repeticoes || []).length) + indice + 1}: {Math.round(repeticao.nota || 0)} / 100 · {Math.round(repeticao.amplitude || 0)}°</Text>)}
                    <Text style={styles.cameraTexto}>Pontuação indicativa da câmera, para acompanhamento com o fisioterapeuta.</Text>
                </View>}

                <View style={styles.avisoCard}>
                    <Feather name="info" color="#52637C" size={18} />
                    <Text style={styles.avisoTexto}>
                        Este resultado usa as notas informadas por você e não substitui a avaliação do fisioterapeuta.
                    </Text>
                </View>

                <Pressable
                    onPress={() => navigation.popTo('Exercicios')}
                    style={styles.botaoPrincipal}
                >
                    <Text style={styles.textoBotao}>Voltar aos exercícios</Text>
                </Pressable>
            </ScrollView>
            <MenuUsuario activeTab="Exercises" navigation={navigation} />
        </SafeAreaView>
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { backgroundColor: '#F6FAFD', flex: 1 },
    tela: { backgroundColor: '#F6FAFD', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 18, paddingBottom: 40 },
    conteudo: { padding: 18, paddingBottom: 40 },
    // Continua a instrução iniciada nas linhas anteriores: centralizado: { alignItems: 'center', backgroundColor: '#F6FAFD', flex: 1, justifyContent: 'center', padding:
    centralizado: { alignItems: 'center', backgroundColor: '#F6FAFD', flex: 1, justifyContent: 'center', padding: 28 },
    // Continua a instrução iniciada nas linhas anteriores: carregando: { color: '#52637C', marginTop: 12 },
    carregando: { color: '#52637C', marginTop: 12 },
    // Continua a instrução iniciada nas linhas anteriores: resumoCard: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#D7E5F6', borderRadius: 18, bord
    resumoCard: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#D7E5F6', borderRadius: 18, borderWidth: 1, padding: 22 },
    // Continua a instrução iniciada nas linhas anteriores: iconeResumo: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 28, height: 56, justifyContent:
    iconeResumo: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 28, height: 56, justifyContent: 'center', width: 56 },
    // Continua a instrução iniciada nas linhas anteriores: nomeExercicio: { color: '#10264A', fontSize: 21, fontWeight: '800', marginTop: 12 },
    nomeExercicio: { color: '#10264A', fontSize: 21, fontWeight: '800', marginTop: 12 },
    // Continua a instrução iniciada nas linhas anteriores: resumoDor: { color: '#087A50', fontSize: 18, fontWeight: '800', marginTop: 8, textAlign: 'center' },
    resumoDor: { color: '#087A50', fontSize: 18, fontWeight: '800', marginTop: 8, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: explicacao: { color: '#52637C', lineHeight: 20, marginTop: 6, textAlign: 'center' },
    explicacao: { color: '#52637C', lineHeight: 20, marginTop: 6, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: secaoTitulo: { color: '#10264A', fontSize: 18, fontWeight: '800', marginBottom: 10, marginTop: 22 },
    secaoTitulo: { color: '#10264A', fontSize: 18, fontWeight: '800', marginBottom: 10, marginTop: 22 },
    // Continua a instrução iniciada nas linhas anteriores: comparacaoCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, margin
    comparacaoCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, marginBottom: 10, padding: 15 },
    // Continua a instrução iniciada nas linhas anteriores: comparacaoCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    comparacaoCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: comparacaoRotulo: { color: '#10264A', fontSize: 16, fontWeight: '700' },
    comparacaoRotulo: { color: '#10264A', fontSize: 16, fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: estadoBadge: { alignItems: 'center', borderRadius: 20, flexDirection: 'row', gap: 5, paddingHorizontal: 10, pa
    estadoBadge: { alignItems: 'center', borderRadius: 20, flexDirection: 'row', gap: 5, paddingHorizontal: 10, paddingVertical: 5 },
    // Continua a instrução iniciada nas linhas anteriores: estadoTexto: { fontSize: 12, fontWeight: '800' },
    estadoTexto: { fontSize: 12, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: valoresLinha: { alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginTop: 14 },
    valoresLinha: { alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginTop: 14 },
    // Continua a instrução iniciada nas linhas anteriores: valorBloco: { alignItems: 'center', minWidth: 90 },
    valorBloco: { alignItems: 'center', minWidth: 90 },
    // Continua a instrução iniciada nas linhas anteriores: valorLegenda: { color: '#68788E', fontSize: 12 },
    valorLegenda: { color: '#68788E', fontSize: 12 },
    // Continua a instrução iniciada nas linhas anteriores: valorNumero: { color: '#10264A', fontSize: 28, fontWeight: '800', marginTop: 2 },
    valorNumero: { color: '#10264A', fontSize: 28, fontWeight: '800', marginTop: 2 },
    // Continua a instrução iniciada nas linhas anteriores: cameraCard: { backgroundColor: '#EEF6FF', borderRadius: 14, marginTop: 8, padding: 15 },
    cameraCard: { backgroundColor: '#EEF6FF', borderRadius: 14, marginTop: 8, padding: 15 },
    // Continua a instrução iniciada nas linhas anteriores: cameraTituloLinha: { alignItems: 'center', flexDirection: 'row', gap: 8 },
    cameraTituloLinha: { alignItems: 'center', flexDirection: 'row', gap: 8 },
    // Continua a instrução iniciada nas linhas anteriores: cameraTitulo: { color: '#10264A', fontWeight: '800' },
    cameraTitulo: { color: '#10264A', fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: desempenhoLinha: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom:
    desempenhoLinha: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, marginTop: 14 },
    // Continua a instrução iniciada nas linhas anteriores: percentualLegenda: { color: '#52637C', fontSize: 12 },
    percentualLegenda: { color: '#52637C', fontSize: 12 },
    // Continua a instrução iniciada nas linhas anteriores: percentualValor: { color: '#10264A', fontSize: 30, fontWeight: '800', marginTop: 2 },
    percentualValor: { color: '#10264A', fontSize: 30, fontWeight: '800', marginTop: 2 },
    // Continua a instrução iniciada nas linhas anteriores: qualidadeBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
    qualidadeBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
    // Continua a instrução iniciada nas linhas anteriores: qualidadeTexto: { fontSize: 13, fontWeight: '800' },
    qualidadeTexto: { fontSize: 13, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: cameraTexto: { color: '#52637C', marginTop: 7 },
    cameraTexto: { color: '#52637C', marginTop: 7 },
    // Continua a instrução iniciada nas linhas anteriores: avisoCard: { alignItems: 'flex-start', flexDirection: 'row', gap: 9, marginTop: 16, paddingHorizontal: 4 },
    avisoCard: { alignItems: 'flex-start', flexDirection: 'row', gap: 9, marginTop: 16, paddingHorizontal: 4 },
    // Continua a instrução iniciada nas linhas anteriores: avisoTexto: { color: '#52637C', flex: 1, fontSize: 12, lineHeight: 18 },
    avisoTexto: { color: '#52637C', flex: 1, fontSize: 12, lineHeight: 18 },
    // Continua a instrução iniciada nas linhas anteriores: botaoPrincipal: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: '#146BE8', borderRadius: 10, ju
    botaoPrincipal: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: '#146BE8', borderRadius: 10, justifyContent: 'center', marginTop: 20, minHeight: 50, paddingHorizontal: 16 },
    // Continua a instrução iniciada nas linhas anteriores: textoBotao: { color: '#FFFFFF', fontWeight: '800' },
    textoBotao: { color: '#FFFFFF', fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: tituloErro: { color: '#10264A', fontSize: 20, fontWeight: '800', marginTop: 14, textAlign: 'center' },
    tituloErro: { color: '#10264A', fontSize: 20, fontWeight: '800', marginTop: 14, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: textoErro: { color: '#52637C', lineHeight: 21, marginTop: 7, textAlign: 'center' },
    textoErro: { color: '#52637C', lineHeight: 21, marginTop: 7, textAlign: 'center' },
// Fecha a estrutura aberta nas linhas anteriores.
});
