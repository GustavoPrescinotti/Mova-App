import { Feather } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/AccessibleText';
import MenuUsuario from '../components/MenuUsuario/MenuUsuario';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import {
    calcularQualidadeExecucao,
    compararAvaliacao,
    resumirDor,
} from '../services/resultadoAvaliacao';
import { getSession } from '../services/usuario/usuarioStorage';

const APRESENTACAO = {
    melhorou: { cor: '#087A50', fundo: '#E5F8F0', icone: 'trending-down', texto: 'Melhorou' },
    piorou: { cor: '#B42318', fundo: '#FEECEB', icone: 'trending-up', texto: 'Aumentou' },
    igual: { cor: '#52637C', fundo: '#EEF2F6', icone: 'minus', texto: 'Permaneceu igual' },
};

const QUALIDADE = {
    excelente: { cor: '#087A50', fundo: '#DDF7EA' },
    boa: { cor: '#146BE8', fundo: '#E5F0FF' },
    regular: { cor: '#9A6700', fundo: '#FFF3CD' },
    precisa_melhorar: { cor: '#B42318', fundo: '#FEECEB' },
    nao_avaliada: { cor: '#52637C', fundo: '#EEF2F6' },
};

export default function ResultadoExercicio({ navigation, route }) {
    const [acessoPaciente, setAcessoPaciente] = useState(null);
    const { exercicio, antes, depois, resultado, medidoPelaCamera = false, metricasVisao } = route.params || {};

    useEffect(() => {
        let ativo = true;
        getSession()
            .then((sessao) => {
                if (ativo) setAcessoPaciente(Number(sessao?.user?.profileType) === 0);
            })
            .catch(() => {
                if (ativo) setAcessoPaciente(false);
            });
        return () => { ativo = false; };
    }, []);

    const comparacoes = useMemo(
        () => compararAvaliacao(antes, depois),
        [antes, depois],
    );
    const resumoDor = useMemo(() => resumirDor(antes, depois), [antes, depois]);
    const desempenho = useMemo(
        () => calcularQualidadeExecucao(resultado?.corretas, resultado?.incorretas),
        [resultado?.corretas, resultado?.incorretas],
    );
    const visualQualidade = QUALIDADE[desempenho.nivel];

    if (acessoPaciente === null) {
        return (
            <SafeAreaView style={styles.centralizado}>
                <ActivityIndicator color="#146BE8" size="large" />
                <Text style={styles.carregando}>Preparando seu resultado...</Text>
            </SafeAreaView>
        );
    }

    if (!acessoPaciente || !exercicio || !antes || !depois) {
        return (
            <SafeAreaView style={styles.centralizado}>
                <Feather name="lock" color="#B42318" size={38} />
                <Text style={styles.tituloErro}>Resultado exclusivo do paciente</Text>
                <Text style={styles.textoErro}>
                    Entre com o perfil do paciente para consultar esta avaliação.
                </Text>
                <Pressable onPress={() => navigation.goBack()} style={styles.botaoPrincipal}>
                    <Text style={styles.textoBotao}>Voltar</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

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
                    const visual = APRESENTACAO[comparacao.estado];
                    const pontos = Math.abs(comparacao.diferenca);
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
    );
}

const styles = StyleSheet.create({
    tela: { backgroundColor: '#F6FAFD', flex: 1 },
    conteudo: { padding: 18, paddingBottom: 40 },
    centralizado: { alignItems: 'center', backgroundColor: '#F6FAFD', flex: 1, justifyContent: 'center', padding: 28 },
    carregando: { color: '#52637C', marginTop: 12 },
    resumoCard: { alignItems: 'center', backgroundColor: '#FFFFFF', borderColor: '#D7E5F6', borderRadius: 18, borderWidth: 1, padding: 22 },
    iconeResumo: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 28, height: 56, justifyContent: 'center', width: 56 },
    nomeExercicio: { color: '#10264A', fontSize: 21, fontWeight: '800', marginTop: 12 },
    resumoDor: { color: '#087A50', fontSize: 18, fontWeight: '800', marginTop: 8, textAlign: 'center' },
    explicacao: { color: '#52637C', lineHeight: 20, marginTop: 6, textAlign: 'center' },
    secaoTitulo: { color: '#10264A', fontSize: 18, fontWeight: '800', marginBottom: 10, marginTop: 22 },
    comparacaoCard: { backgroundColor: '#FFFFFF', borderColor: '#DFE7F1', borderRadius: 14, borderWidth: 1, marginBottom: 10, padding: 15 },
    comparacaoCabecalho: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    comparacaoRotulo: { color: '#10264A', fontSize: 16, fontWeight: '700' },
    estadoBadge: { alignItems: 'center', borderRadius: 20, flexDirection: 'row', gap: 5, paddingHorizontal: 10, paddingVertical: 5 },
    estadoTexto: { fontSize: 12, fontWeight: '800' },
    valoresLinha: { alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginTop: 14 },
    valorBloco: { alignItems: 'center', minWidth: 90 },
    valorLegenda: { color: '#68788E', fontSize: 12 },
    valorNumero: { color: '#10264A', fontSize: 28, fontWeight: '800', marginTop: 2 },
    cameraCard: { backgroundColor: '#EEF6FF', borderRadius: 14, marginTop: 8, padding: 15 },
    cameraTituloLinha: { alignItems: 'center', flexDirection: 'row', gap: 8 },
    cameraTitulo: { color: '#10264A', fontWeight: '800' },
    desempenhoLinha: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, marginTop: 14 },
    percentualLegenda: { color: '#52637C', fontSize: 12 },
    percentualValor: { color: '#10264A', fontSize: 30, fontWeight: '800', marginTop: 2 },
    qualidadeBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
    qualidadeTexto: { fontSize: 13, fontWeight: '800' },
    cameraTexto: { color: '#52637C', marginTop: 7 },
    avisoCard: { alignItems: 'flex-start', flexDirection: 'row', gap: 9, marginTop: 16, paddingHorizontal: 4 },
    avisoTexto: { color: '#52637C', flex: 1, fontSize: 12, lineHeight: 18 },
    botaoPrincipal: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: '#146BE8', borderRadius: 10, justifyContent: 'center', marginTop: 20, minHeight: 50, paddingHorizontal: 16 },
    textoBotao: { color: '#FFFFFF', fontWeight: '800' },
    tituloErro: { color: '#10264A', fontSize: 20, fontWeight: '800', marginTop: 14, textAlign: 'center' },
    textoErro: { color: '#52637C', lineHeight: 21, marginTop: 7, textAlign: 'center' },
});
