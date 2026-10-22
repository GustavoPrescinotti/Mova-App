import { Feather } from '@expo/vector-icons';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '../components/AccessibleText';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import VideoTutorial from '../components/VideoTutorial/VideoTutorial';

function formatarTempo(segundos) {
    const valor = Math.max(0, Math.floor(segundos || 0));
    return `${String(Math.floor(valor / 60)).padStart(2, '0')}:${String(valor % 60).padStart(2, '0')}`;
}

export default function ExecutarExercicioManual({ navigation, route }) {
    const { exercicio, idAvaliacao } = route.params || {};
    const totalSeries = Math.max(1, Number(exercicio?.series) || 1);
    const repeticoesPorSerie = Math.max(1, Number(exercicio?.repeticoes) || 1);
    const intervalo = Math.max(0, Number(exercicio?.intervalo) || 0);
    const tempoEstimado = Math.max(0, Number(exercicio?.tempo) || 0);

    const [iniciado, setIniciado] = useState(false);
    const [pausado, setPausado] = useState(false);
    const [serie, setSerie] = useState(1);
    const [repeticao, setRepeticao] = useState(0);
    const [tempoDecorrido, setTempoDecorrido] = useState(0);
    const [descansoRestante, setDescansoRestante] = useState(0);
    const inicioRef = useRef(null);
    const acumuladoRef = useRef(0);

    const totalRepeticoes = totalSeries * repeticoesPorSerie;
    const concluidas = ((serie - 1) * repeticoesPorSerie) + repeticao;
    const progresso = Math.min(100, Math.round((concluidas * 100) / totalRepeticoes));
    const tempoRestante = tempoEstimado ? Math.max(0, tempoEstimado - tempoDecorrido) : null;

    useEffect(() => {
        if (!iniciado || pausado || descansoRestante > 0) return undefined;
        inicioRef.current = Date.now();
        const atualizar = () => {
            const trecho = Math.floor((Date.now() - inicioRef.current) / 1000);
            setTempoDecorrido(acumuladoRef.current + trecho);
        };
        atualizar();
        const timer = setInterval(atualizar, 500);
        return () => {
            acumuladoRef.current += Math.floor((Date.now() - inicioRef.current) / 1000);
            inicioRef.current = null;
            clearInterval(timer);
        };
    }, [descansoRestante, iniciado, pausado]);

    useEffect(() => {
        if (!descansoRestante) return undefined;
        const timer = setInterval(() => {
            setDescansoRestante((atual) => Math.max(0, atual - 1));
        }, 1000);
        return () => clearInterval(timer);
    }, [descansoRestante]);

    const resumo = useMemo(() => [
        `${totalSeries} ${totalSeries === 1 ? 'série' : 'séries'}`,
        `${repeticoesPorSerie} repetições por série`,
        intervalo ? `${intervalo}s de intervalo` : 'sem intervalo',
    ].join(' · '), [intervalo, repeticoesPorSerie, totalSeries]);

    function concluir() {
        navigation.popTo('Exercicios', {
            resultadoGuiado: { exercicio, idAvaliacao },
        });
    }

    function registrarRepeticao() {
        if (!iniciado) {
            setIniciado(true);
            return;
        }
        if (pausado || descansoRestante) return;

        const proxima = repeticao + 1;
        if (proxima < repeticoesPorSerie) {
            setRepeticao(proxima);
            return;
        }

        if (serie >= totalSeries) {
            setRepeticao(repeticoesPorSerie);
            Alert.alert(
                'Exercício concluído',
                'Agora informe como foi sua execução e as notas depois do exercício.',
                [{ text: 'Continuar', onPress: concluir }],
            );
            return;
        }

        setSerie((atual) => atual + 1);
        setRepeticao(0);
        if (intervalo) setDescansoRestante(intervalo);
    }

    return (
        <SafeAreaView edges={['top']} style={styles.tela}>
            <ScreenHeader navigation={navigation} title="Execução guiada" />
            <ScrollView contentContainerStyle={styles.conteudo}>
                <Text style={styles.titulo}>{exercicio?.nome || 'Exercício'}</Text>
                <Text style={styles.resumo}>{resumo}</Text>

                {exercicio?.video_disponivel && (
                    <View style={styles.videoCard}>
                        <View style={styles.cardTitleRow}>
                            <Feather color="#146BE8" name="play-circle" size={19} />
                            <Text style={styles.cardTitle}>Veja a demonstração</Text>
                        </View>
                        <VideoTutorial caminho={`/mobile/me/exercicios/${exercicio.id_paciente_exercicio}/video-tutorial`} />
                    </View>
                )}

                <View style={styles.instructionCard}>
                    <View style={styles.cardTitleRow}>
                        <Feather color="#146BE8" name="clipboard" size={18} />
                        <Text style={styles.cardTitle}>Instruções</Text>
                    </View>
                    <Text style={styles.instructionText}>
                        {exercicio?.orientacao || 'Realize o movimento lentamente, respeitando seus limites.'}
                    </Text>
                    {!!exercicio?.criterios && <Text style={styles.warning}>Cuidados: {exercicio.criterios}</Text>}
                </View>

                <View style={styles.progressCard}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressTitle}>Série {serie} de {totalSeries}</Text>
                        <Text style={styles.progressValue}>{progresso}%</Text>
                    </View>
                    <View style={styles.progressTrack}>
                        <View style={[styles.progressFill, { width: `${progresso}%` }]} />
                    </View>
                    <Text accessibilityLiveRegion="polite" style={styles.repetition}>
                        {repeticao} de {repeticoesPorSerie} repetições
                    </Text>

                    <View style={styles.timeRow}>
                        <View style={styles.timeBlock}>
                            <Feather color="#52637C" name="clock" size={17} />
                            <View>
                                <Text style={styles.timeLabel}>Tempo</Text>
                                <Text style={styles.timeValue}>{formatarTempo(tempoDecorrido)}</Text>
                            </View>
                        </View>
                        {tempoRestante != null && (
                            <View style={styles.timeBlock}>
                                <Feather color="#52637C" name="clock" size={17} />
                                <View>
                                    <Text style={styles.timeLabel}>Estimativa restante</Text>
                                    <Text style={styles.timeValue}>{formatarTempo(tempoRestante)}</Text>
                                </View>
                            </View>
                        )}
                    </View>
                </View>

                {descansoRestante > 0 ? (
                    <View style={styles.restCard}>
                        <Feather color="#087A50" name="coffee" size={24} />
                        <Text style={styles.restTitle}>Intervalo entre as séries</Text>
                        <Text accessibilityLiveRegion="polite" style={styles.restTime}>{descansoRestante}s</Text>
                        <Pressable onPress={() => setDescansoRestante(0)} style={styles.skipButton}>
                            <Text style={styles.skipText}>Pular intervalo</Text>
                        </Pressable>
                    </View>
                ) : (
                    <Pressable
                        disabled={pausado}
                        onPress={registrarRepeticao}
                        style={[styles.primaryButton, pausado && styles.disabledButton]}
                    >
                        <Feather color="#FFFFFF" name={iniciado ? 'check' : 'play'} size={20} />
                        <Text style={styles.primaryText}>
                            {iniciado ? 'Concluir repetição' : 'Começar exercício'}
                        </Text>
                    </Pressable>
                )}

                {iniciado && !descansoRestante && (
                    <Pressable onPress={() => setPausado((atual) => !atual)} style={styles.pauseButton}>
                        <Feather color="#146BE8" name={pausado ? 'play' : 'pause'} size={17} />
                        <Text style={styles.pauseText}>{pausado ? 'Continuar' : 'Pausar'}</Text>
                    </Pressable>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: { backgroundColor: '#F5F9FD', flex: 1 },
    conteudo: { padding: 18, paddingBottom: 42 },
    titulo: { color: '#10264A', fontSize: 25, fontWeight: '800' },
    resumo: { color: '#52637C', lineHeight: 20, marginBottom: 16, marginTop: 5 },
    videoCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBottom: 13, padding: 13 },
    instructionCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBottom: 13, padding: 15 },
    cardTitleRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginBottom: 10 },
    cardTitle: { color: '#10264A', fontSize: 15, fontWeight: '800' },
    instructionText: { color: '#344054', lineHeight: 21 },
    warning: { backgroundColor: '#FFF8E7', borderRadius: 8, color: '#8A5715', lineHeight: 19, marginTop: 10, padding: 9 },
    progressCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBottom: 13, padding: 17 },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    progressTitle: { color: '#10264A', fontSize: 16, fontWeight: '800' },
    progressValue: { color: '#146BE8', fontWeight: '800' },
    progressTrack: { backgroundColor: '#DFEAF7', borderRadius: 5, height: 9, marginTop: 12, overflow: 'hidden' },
    progressFill: { backgroundColor: '#146BE8', borderRadius: 5, height: '100%' },
    repetition: { color: '#10264A', fontSize: 27, fontWeight: '800', marginTop: 15, textAlign: 'center' },
    timeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 18 },
    timeBlock: { alignItems: 'center', backgroundColor: '#F3F7FC', borderRadius: 10, flex: 1, flexDirection: 'row', gap: 9, minWidth: 130, padding: 10 },
    timeLabel: { color: '#65758C', fontSize: 11 },
    timeValue: { color: '#10264A', fontSize: 17, fontWeight: '800', marginTop: 1 },
    primaryButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 12, flexDirection: 'row', gap: 9, justifyContent: 'center', minHeight: 54, padding: 14 },
    disabledButton: { opacity: 0.48 },
    primaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    pauseButton: { alignItems: 'center', borderColor: '#B9D2F2', borderRadius: 11, borderWidth: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 10, minHeight: 48 },
    pauseText: { color: '#146BE8', fontWeight: '700' },
    restCard: { alignItems: 'center', backgroundColor: '#EAF8F1', borderColor: '#BFE6D2', borderRadius: 15, borderWidth: 1, padding: 20 },
    restTitle: { color: '#174D38', fontSize: 15, fontWeight: '800', marginTop: 7 },
    restTime: { color: '#087A50', fontSize: 38, fontWeight: '800', marginTop: 3 },
    skipButton: { marginTop: 5, padding: 8 },
    skipText: { color: '#087A50', fontSize: 13, fontWeight: '700' },
});
