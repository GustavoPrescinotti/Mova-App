// Importa os módulos ou valores indicados: import { Feather } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
// Importa os módulos ou valores indicados: import React, { useEffect, useMemo, useRef, useState } from 'react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
// Importa os módulos ou valores indicados: import {
import {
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

// Importa os módulos ou valores indicados: import { Text } from '../components/AccessibleText';
import { Text } from '../components/AccessibleText';
// Importa os módulos ou valores indicados: import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
import ScreenHeader from '../components/ScreenHeader/ScreenHeader';
// Importa os módulos ou valores indicados: import VideoTutorial from '../components/VideoTutorial/VideoTutorial';
import VideoTutorial from '../components/VideoTutorial/VideoTutorial';

// Define uma função para agrupar este comportamento: function formatarTempo(segundos) {
function formatarTempo(segundos) {
    // Declara ou atualiza os dados usados por este trecho: const valor = Math.max(0, Math.floor(segundos || 0));
    const valor = Math.max(0, Math.floor(segundos || 0));
    // Devolve o resultado desta função: return `${String(Math.floor(valor / 60)).padStart(2, '0')}:${String(valor % 60).padStart(2, '0')}`;
    return `${String(Math.floor(valor / 60)).padStart(2, '0')}:${String(valor % 60).padStart(2, '0')}`;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function ExecutarExercicioManual({ navigation, route }) {
export default function ExecutarExercicioManual({ navigation, route }) {
    // Declara ou atualiza os dados usados por este trecho: const { exercicio, idAvaliacao } = route.params || {};
    const { exercicio, idAvaliacao } = route.params || {};
    // Declara ou atualiza os dados usados por este trecho: const totalSeries = Math.max(1, Number(exercicio?.series) || 1);
    const totalSeries = Math.max(1, Number(exercicio?.series) || 1);
    // Declara ou atualiza os dados usados por este trecho: const repeticoesPorSerie = Math.max(1, Number(exercicio?.repeticoes) || 1);
    const repeticoesPorSerie = Math.max(1, Number(exercicio?.repeticoes) || 1);
    // Declara ou atualiza os dados usados por este trecho: const intervalo = Math.max(0, Number(exercicio?.intervalo) || 0);
    const intervalo = Math.max(0, Number(exercicio?.intervalo) || 0);
    // Declara ou atualiza os dados usados por este trecho: const tempoEstimado = Math.max(0, Number(exercicio?.tempo) || 0);
    const tempoEstimado = Math.max(0, Number(exercicio?.tempo) || 0);

    // Declara ou atualiza os dados usados por este trecho: const [iniciado, setIniciado] = useState(false);
    const [iniciado, setIniciado] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [pausado, setPausado] = useState(false);
    const [pausado, setPausado] = useState(false);
    // Declara ou atualiza os dados usados por este trecho: const [serie, setSerie] = useState(1);
    const [serie, setSerie] = useState(1);
    // Declara ou atualiza os dados usados por este trecho: const [repeticao, setRepeticao] = useState(0);
    const [repeticao, setRepeticao] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const [tempoDecorrido, setTempoDecorrido] = useState(0);
    const [tempoDecorrido, setTempoDecorrido] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const [descansoRestante, setDescansoRestante] = useState(0);
    const [descansoRestante, setDescansoRestante] = useState(0);
    // Declara ou atualiza os dados usados por este trecho: const inicioRef = useRef(null);
    const inicioRef = useRef(null);
    // Declara ou atualiza os dados usados por este trecho: const acumuladoRef = useRef(0);
    const acumuladoRef = useRef(0);

    // Declara ou atualiza os dados usados por este trecho: const totalRepeticoes = totalSeries * repeticoesPorSerie;
    const totalRepeticoes = totalSeries * repeticoesPorSerie;
    // Declara ou atualiza os dados usados por este trecho: const concluidas = ((serie - 1) * repeticoesPorSerie) + repeticao;
    const concluidas = ((serie - 1) * repeticoesPorSerie) + repeticao;
    // Declara ou atualiza os dados usados por este trecho: const progresso = Math.min(100, Math.round((concluidas * 100) / totalRepeticoes));
    const progresso = Math.min(100, Math.round((concluidas * 100) / totalRepeticoes));
    // Declara ou atualiza os dados usados por este trecho: const tempoRestante = tempoEstimado ? Math.max(0, tempoEstimado - tempoDecorrido) : null;
    const tempoRestante = tempoEstimado ? Math.max(0, tempoEstimado - tempoDecorrido) : null;

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (!iniciado || pausado || descansoRestante > 0) return undefined;
        if (!iniciado || pausado || descansoRestante > 0) return undefined;
        // Atribui o valor calculado a partir desta expressão: inicioRef.current = Date.now();
        inicioRef.current = Date.now();
        // Declara ou atualiza os dados usados por este trecho: const atualizar = () => {
        const atualizar = () => {
            // Declara ou atualiza os dados usados por este trecho: const trecho = Math.floor((Date.now() - inicioRef.current) / 1000);
            const trecho = Math.floor((Date.now() - inicioRef.current) / 1000);
            // Continua a instrução iniciada nas linhas anteriores: setTempoDecorrido(acumuladoRef.current + trecho);
            setTempoDecorrido(acumuladoRef.current + trecho);
        // Fecha a estrutura aberta nas linhas anteriores.
        };
        // Continua a instrução iniciada nas linhas anteriores: atualizar();
        atualizar();
        // Declara ou atualiza os dados usados por este trecho: const timer = setInterval(atualizar, 500);
        const timer = setInterval(atualizar, 500);
        // Devolve o resultado desta função: return () => {
        return () => {
            // Atribui o valor calculado a partir desta expressão: acumuladoRef.current += Math.floor((Date.now() - inicioRef.current) / 1000);
            acumuladoRef.current += Math.floor((Date.now() - inicioRef.current) / 1000);
            // Atribui o valor calculado a partir desta expressão: inicioRef.current = null;
            inicioRef.current = null;
            // Continua a instrução iniciada nas linhas anteriores: clearInterval(timer);
            clearInterval(timer);
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [descansoRestante, iniciado, pausado]);
    }, [descansoRestante, iniciado, pausado]);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Controla este caminho condicional: if (!descansoRestante) return undefined;
        if (!descansoRestante) return undefined;
        // Declara ou atualiza os dados usados por este trecho: const timer = setInterval(() => {
        const timer = setInterval(() => {
            // Continua a instrução iniciada nas linhas anteriores: setDescansoRestante((atual) => Math.max(0, atual - 1));
            setDescansoRestante((atual) => Math.max(0, atual - 1));
        // Continua a instrução iniciada nas linhas anteriores: }, 1000);
        }, 1000);
        // Devolve o resultado desta função: return () => clearInterval(timer);
        return () => clearInterval(timer);
    // Continua a instrução iniciada nas linhas anteriores: }, [descansoRestante]);
    }, [descansoRestante]);

    // Declara ou atualiza os dados usados por este trecho: const resumo = useMemo(() => [
    const resumo = useMemo(() => [
        // Continua a instrução iniciada nas linhas anteriores: `${totalSeries} ${totalSeries === 1 ? 'série' : 'séries'}`,
        `${totalSeries} ${totalSeries === 1 ? 'série' : 'séries'}`,
        // Continua a instrução iniciada nas linhas anteriores: `${repeticoesPorSerie} repetições por série`,
        `${repeticoesPorSerie} repetições por série`,
        // Continua a instrução iniciada nas linhas anteriores: intervalo ? `${intervalo}s de intervalo` : 'sem intervalo',
        intervalo ? `${intervalo}s de intervalo` : 'sem intervalo',
    // Continua a instrução iniciada nas linhas anteriores: ].join(' · '), [intervalo, repeticoesPorSerie, totalSeries]);
    ].join(' · '), [intervalo, repeticoesPorSerie, totalSeries]);

    // Define uma função para agrupar este comportamento: function concluir() {
    function concluir() {
        // Continua a instrução iniciada nas linhas anteriores: navigation.popTo('Exercicios', {
        navigation.popTo('Exercicios', {
            // Continua a instrução iniciada nas linhas anteriores: resultadoGuiado: { exercicio, idAvaliacao },
            resultadoGuiado: { exercicio, idAvaliacao },
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Define uma função para agrupar este comportamento: function registrarRepeticao() {
    function registrarRepeticao() {
        // Controla este caminho condicional: if (!iniciado) {
        if (!iniciado) {
            // Continua a instrução iniciada nas linhas anteriores: setIniciado(true);
            setIniciado(true);
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Controla este caminho condicional: if (pausado || descansoRestante) return;
        if (pausado || descansoRestante) return;

        // Declara ou atualiza os dados usados por este trecho: const proxima = repeticao + 1;
        const proxima = repeticao + 1;
        // Controla este caminho condicional: if (proxima < repeticoesPorSerie) {
        if (proxima < repeticoesPorSerie) {
            // Continua a instrução iniciada nas linhas anteriores: setRepeticao(proxima);
            setRepeticao(proxima);
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (serie >= totalSeries) {
        if (serie >= totalSeries) {
            // Continua a instrução iniciada nas linhas anteriores: setRepeticao(repeticoesPorSerie);
            setRepeticao(repeticoesPorSerie);
            // Continua a instrução iniciada nas linhas anteriores: Alert.alert(
            Alert.alert(
                // Continua a instrução iniciada nas linhas anteriores: 'Exercício concluído',
                'Exercício concluído',
                // Continua a instrução iniciada nas linhas anteriores: 'Agora informe como foi sua execução e as notas depois do exercício.',
                'Agora informe como foi sua execução e as notas depois do exercício.',
                // Abre ou continua uma estrutura de dados ou chamada: [{ text: 'Continuar', onPress: concluir }],
                [{ text: 'Continuar', onPress: concluir }],
            // Fecha a estrutura aberta nas linhas anteriores.
            );
            // Devolve o resultado desta função: return;
            return;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: setSerie((atual) => atual + 1);
        setSerie((atual) => atual + 1);
        // Continua a instrução iniciada nas linhas anteriores: setRepeticao(0);
        setRepeticao(0);
        // Controla este caminho condicional: if (intervalo) setDescansoRestante(intervalo);
        if (intervalo) setDescansoRestante(intervalo);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return (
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
                // Continua a instrução iniciada nas linhas anteriores: ) : (
                ) : (
                    // Insere este elemento na interface: <Pressable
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
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: tela: { backgroundColor: '#F5F9FD', flex: 1 },
    tela: { backgroundColor: '#F5F9FD', flex: 1 },
    // Continua a instrução iniciada nas linhas anteriores: conteudo: { padding: 18, paddingBottom: 42 },
    conteudo: { padding: 18, paddingBottom: 42 },
    // Continua a instrução iniciada nas linhas anteriores: titulo: { color: '#10264A', fontSize: 25, fontWeight: '800' },
    titulo: { color: '#10264A', fontSize: 25, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: resumo: { color: '#52637C', lineHeight: 20, marginBottom: 16, marginTop: 5 },
    resumo: { color: '#52637C', lineHeight: 20, marginBottom: 16, marginTop: 5 },
    // Continua a instrução iniciada nas linhas anteriores: videoCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBotto
    videoCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBottom: 13, padding: 13 },
    // Continua a instrução iniciada nas linhas anteriores: instructionCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, margi
    instructionCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBottom: 13, padding: 15 },
    // Continua a instrução iniciada nas linhas anteriores: cardTitleRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginBottom: 10 },
    cardTitleRow: { alignItems: 'center', flexDirection: 'row', gap: 8, marginBottom: 10 },
    // Continua a instrução iniciada nas linhas anteriores: cardTitle: { color: '#10264A', fontSize: 15, fontWeight: '800' },
    cardTitle: { color: '#10264A', fontSize: 15, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: instructionText: { color: '#344054', lineHeight: 21 },
    instructionText: { color: '#344054', lineHeight: 21 },
    // Continua a instrução iniciada nas linhas anteriores: warning: { backgroundColor: '#FFF8E7', borderRadius: 8, color: '#8A5715', lineHeight: 19, marginTop: 10, paddi
    warning: { backgroundColor: '#FFF8E7', borderRadius: 8, color: '#8A5715', lineHeight: 19, marginTop: 10, padding: 9 },
    // Continua a instrução iniciada nas linhas anteriores: progressCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBo
    progressCard: { backgroundColor: '#FFFFFF', borderColor: '#DCE6F1', borderRadius: 15, borderWidth: 1, marginBottom: 13, padding: 17 },
    // Continua a instrução iniciada nas linhas anteriores: progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    // Continua a instrução iniciada nas linhas anteriores: progressTitle: { color: '#10264A', fontSize: 16, fontWeight: '800' },
    progressTitle: { color: '#10264A', fontSize: 16, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: progressValue: { color: '#146BE8', fontWeight: '800' },
    progressValue: { color: '#146BE8', fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: progressTrack: { backgroundColor: '#DFEAF7', borderRadius: 5, height: 9, marginTop: 12, overflow: 'hidden' },
    progressTrack: { backgroundColor: '#DFEAF7', borderRadius: 5, height: 9, marginTop: 12, overflow: 'hidden' },
    // Continua a instrução iniciada nas linhas anteriores: progressFill: { backgroundColor: '#146BE8', borderRadius: 5, height: '100%' },
    progressFill: { backgroundColor: '#146BE8', borderRadius: 5, height: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: repetition: { color: '#10264A', fontSize: 27, fontWeight: '800', marginTop: 15, textAlign: 'center' },
    repetition: { color: '#10264A', fontSize: 27, fontWeight: '800', marginTop: 15, textAlign: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: timeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 18 },
    timeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 18 },
    // Continua a instrução iniciada nas linhas anteriores: timeBlock: { alignItems: 'center', backgroundColor: '#F3F7FC', borderRadius: 10, flex: 1, flexDirection: 'row'
    timeBlock: { alignItems: 'center', backgroundColor: '#F3F7FC', borderRadius: 10, flex: 1, flexDirection: 'row', gap: 9, minWidth: 130, padding: 10 },
    // Continua a instrução iniciada nas linhas anteriores: timeLabel: { color: '#65758C', fontSize: 11 },
    timeLabel: { color: '#65758C', fontSize: 11 },
    // Continua a instrução iniciada nas linhas anteriores: timeValue: { color: '#10264A', fontSize: 17, fontWeight: '800', marginTop: 1 },
    timeValue: { color: '#10264A', fontSize: 17, fontWeight: '800', marginTop: 1 },
    // Continua a instrução iniciada nas linhas anteriores: primaryButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 12, flexDirection: 'row', gap
    primaryButton: { alignItems: 'center', backgroundColor: '#146BE8', borderRadius: 12, flexDirection: 'row', gap: 9, justifyContent: 'center', minHeight: 54, padding: 14 },
    // Continua a instrução iniciada nas linhas anteriores: disabledButton: { opacity: 0.48 },
    disabledButton: { opacity: 0.48 },
    // Continua a instrução iniciada nas linhas anteriores: primaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    primaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    // Continua a instrução iniciada nas linhas anteriores: pauseButton: { alignItems: 'center', borderColor: '#B9D2F2', borderRadius: 11, borderWidth: 1, flexDirection:
    pauseButton: { alignItems: 'center', borderColor: '#B9D2F2', borderRadius: 11, borderWidth: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 10, minHeight: 48 },
    // Continua a instrução iniciada nas linhas anteriores: pauseText: { color: '#146BE8', fontWeight: '700' },
    pauseText: { color: '#146BE8', fontWeight: '700' },
    // Continua a instrução iniciada nas linhas anteriores: restCard: { alignItems: 'center', backgroundColor: '#EAF8F1', borderColor: '#BFE6D2', borderRadius: 15, border
    restCard: { alignItems: 'center', backgroundColor: '#EAF8F1', borderColor: '#BFE6D2', borderRadius: 15, borderWidth: 1, padding: 20 },
    // Continua a instrução iniciada nas linhas anteriores: restTitle: { color: '#174D38', fontSize: 15, fontWeight: '800', marginTop: 7 },
    restTitle: { color: '#174D38', fontSize: 15, fontWeight: '800', marginTop: 7 },
    // Continua a instrução iniciada nas linhas anteriores: restTime: { color: '#087A50', fontSize: 38, fontWeight: '800', marginTop: 3 },
    restTime: { color: '#087A50', fontSize: 38, fontWeight: '800', marginTop: 3 },
    // Continua a instrução iniciada nas linhas anteriores: skipButton: { marginTop: 5, padding: 8 },
    skipButton: { marginTop: 5, padding: 8 },
    // Continua a instrução iniciada nas linhas anteriores: skipText: { color: '#087A50', fontSize: 13, fontWeight: '700' },
    skipText: { color: '#087A50', fontSize: 13, fontWeight: '700' },
// Fecha a estrutura aberta nas linhas anteriores.
});
