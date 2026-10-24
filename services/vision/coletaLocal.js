import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { confiancaPonto } from './angulos.js';

const PREFIXO_MODELO = 'mova:visao:modelo:';
const LIMITE_AMOSTRAS = 3000;

export function criarColetaLocal({ participante, sessao, rotulo, exercicio, indices = [11, 12, 23, 24] }) {
    const codigo = (valor) => String(valor || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
    if (!codigo(participante) || !codigo(sessao) || !String(rotulo || '').trim()) {
        throw new Error('Informe códigos do participante e da sessão e a classe da amostra.');
    }
    return {
        participante: codigo(participante),
        sessao: codigo(sessao),
        rotulo: String(rotulo).trim().slice(0, 80),
        exercicio: String(exercicio || '').trim().slice(0, 80),
        indices: [...new Set(indices)],
        amostras: [],
        ultimaCapturaMs: null,
    };
}

export function adicionarAmostra(coleta, quadro, agoraMs = Date.now()) {
    if (!coleta || coleta.amostras.length >= LIMITE_AMOSTRAS) return false;
    if (coleta.ultimaCapturaMs !== null && agoraMs - coleta.ultimaCapturaMs < 200) return false;
    const pontos = quadro?.points;
    if (!Array.isArray(pontos) || pontos.length !== 33
        || pontos.some((ponto) => !Number.isFinite(ponto?.x) || !Number.isFinite(ponto?.y))) return false;
    const confiaveis = pontos.filter((ponto) => confiancaPonto(ponto) >= 0.6).length;
    if (confiaveis < 15 || coleta.indices.some(indice => confiancaPonto(pontos[indice]) < 0.6)) return false;
    const reduzirPonto = (ponto) => ({
        x: ponto.x, y: ponto.y,
        ...(Number.isFinite(ponto.z) ? { z: ponto.z } : {}),
        visibility: Number.isFinite(ponto.visibility ?? ponto.visibilityScore)
            ? ponto.visibility ?? ponto.visibilityScore : 0,
        ...(Number.isFinite(ponto.presence ?? ponto.presenceScore)
            ? { presence: ponto.presence ?? ponto.presenceScore } : {}),
    });
    const mundoValido = Array.isArray(quadro.worldLandmarks) && quadro.worldLandmarks.length === 33
        && quadro.worldLandmarks.every((ponto) => ponto && ['x', 'y', 'z'].every(eixo => Number.isFinite(ponto[eixo])));
    const pontosMundo = mundoValido ? quadro.worldLandmarks.map((ponto, indice) => {
        const imagem = reduzirPonto(pontos[indice]);
        const mundo = reduzirPonto(ponto);
        const temVisibilidade = Number.isFinite(ponto.visibility ?? ponto.visibilityScore);
        const presencas = [mundo.presence, imagem.presence].filter(Number.isFinite);
        return {
            ...mundo,
            visibility: temVisibilidade ? Math.min(mundo.visibility, imagem.visibility) : imagem.visibility,
            ...(presencas.length ? { presence: Math.min(...presencas) } : {}),
        };
    }) : undefined;
    coleta.amostras.push({
        versao: 1,
        participanteId: coleta.participante,
        sessaoId: coleta.sessao,
        classe: coleta.rotulo,
        exercicioId: coleta.exercicio,
        timestampMs: Number.isFinite(quadro.timestampMs) ? quadro.timestampMs : agoraMs,
        landmarks: pontos.map(reduzirPonto),
        worldLandmarks: pontosMundo,
        ...Object.fromEntries(['imageWidth', 'imageHeight', 'fps', 'inferenceMs', 'brightness']
            .filter(chave => Number.isFinite(quadro[chave])).map(chave => [chave, quadro[chave]])),
    });
    coleta.ultimaCapturaMs = agoraMs;
    return true;
}

export async function exportarColetaLocal(coleta) {
    if (!coleta?.amostras?.length) throw new Error('Colete ao menos uma amostra válida antes de exportar.');
    if (!await Sharing.isAvailableAsync()) throw new Error('O compartilhamento de arquivos não está disponível.');
    const arquivo = new File(Paths.cache, `mova-landmarks-${Date.now()}.jsonl`);
    arquivo.create({ overwrite: true });
    arquivo.write(`${coleta.amostras.map((item) => JSON.stringify(item)).join('\n')}\n`);
    try {
        await Sharing.shareAsync(arquivo.uri, { mimeType: 'application/x-ndjson', dialogTitle: 'Exportar amostras autorizadas' });
    } finally {
        if (arquivo.exists) arquivo.delete();
    }
}

export async function salvarModeloLocal(chaveExercicio, modelo) {
    await AsyncStorage.setItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`, JSON.stringify(modelo));
}

export async function carregarModeloLocal(chaveExercicio) {
    const valor = await AsyncStorage.getItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`);
    return valor ? JSON.parse(valor) : null;
}

export async function removerModeloLocal(chaveExercicio) {
    await AsyncStorage.removeItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`);
}

