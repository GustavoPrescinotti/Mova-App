// Importa os módulos ou valores indicados: import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Importa os módulos ou valores indicados: import { File, Paths } from 'expo-file-system';
import { File, Paths } from 'expo-file-system';
// Importa os módulos ou valores indicados: import * as Sharing from 'expo-sharing';
import * as Sharing from 'expo-sharing';
// Importa os módulos ou valores indicados: import { confiancaPonto } from './angulos.js';
import { confiancaPonto } from './angulos.js';

// Declara ou atualiza os dados usados por este trecho: const PREFIXO_MODELO = 'mova:visao:modelo:';
const PREFIXO_MODELO = 'mova:visao:modelo:';
// Declara ou atualiza os dados usados por este trecho: const LIMITE_AMOSTRAS = 3000;
const LIMITE_AMOSTRAS = 3000;

// Exporta a declaração ou valor indicado para uso em outros módulos: export function criarColetaLocal({ participante, sessao, rotulo, exercicio, indices = [11, 12,
export function criarColetaLocal({ participante, sessao, rotulo, exercicio, indices = [11, 12, 23, 24] }) {
    // Declara ou atualiza os dados usados por este trecho: const codigo = (valor) => String(valor || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
    const codigo = (valor) => String(valor || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
    // Controla este caminho condicional: if (!codigo(participante) || !codigo(sessao) || !String(rotulo || '').trim()) {
    if (!codigo(participante) || !codigo(sessao) || !String(rotulo || '').trim()) {
        // Sinaliza uma falha lançando este erro: throw new Error('Informe códigos do participante e da sessão e a classe da amostra.');
        throw new Error('Informe códigos do participante e da sessão e a classe da amostra.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: participante: codigo(participante),
        participante: codigo(participante),
        // Continua a instrução iniciada nas linhas anteriores: sessao: codigo(sessao),
        sessao: codigo(sessao),
        // Continua a instrução iniciada nas linhas anteriores: rotulo: String(rotulo).trim().slice(0, 80),
        rotulo: String(rotulo).trim().slice(0, 80),
        // Continua a instrução iniciada nas linhas anteriores: exercicio: String(exercicio || '').trim().slice(0, 80),
        exercicio: String(exercicio || '').trim().slice(0, 80),
        // Continua a instrução iniciada nas linhas anteriores: indices: [...new Set(indices)],
        indices: [...new Set(indices)],
        // Continua a instrução iniciada nas linhas anteriores: amostras: [],
        amostras: [],
        // Continua a instrução iniciada nas linhas anteriores: ultimaCapturaMs: null,
        ultimaCapturaMs: null,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function adicionarAmostra(coleta, quadro, agoraMs = Date.now()) {
export function adicionarAmostra(coleta, quadro, agoraMs = Date.now()) {
    // Controla este caminho condicional: if (!coleta || coleta.amostras.length >= LIMITE_AMOSTRAS) return false;
    if (!coleta || coleta.amostras.length >= LIMITE_AMOSTRAS) return false;
    // Controla este caminho condicional: if (coleta.ultimaCapturaMs !== null && agoraMs - coleta.ultimaCapturaMs < 200) return false;
    if (coleta.ultimaCapturaMs !== null && agoraMs - coleta.ultimaCapturaMs < 200) return false;
    // Declara ou atualiza os dados usados por este trecho: const pontos = quadro?.points;
    const pontos = quadro?.points;
    // Controla este caminho condicional: if (!Array.isArray(pontos) || pontos.length !== 33
    if (!Array.isArray(pontos) || pontos.length !== 33
        // Continua a instrução iniciada nas linhas anteriores: || pontos.some((ponto) => !Number.isFinite(ponto?.x) || !Number.isFinite(ponto?.y))) return false;
        || pontos.some((ponto) => !Number.isFinite(ponto?.x) || !Number.isFinite(ponto?.y))) return false;
    // Declara ou atualiza os dados usados por este trecho: const confiaveis = pontos.filter((ponto) => confiancaPonto(ponto) >= 0.6).length;
    const confiaveis = pontos.filter((ponto) => confiancaPonto(ponto) >= 0.6).length;
    // Controla este caminho condicional: if (confiaveis < 15 || coleta.indices.some(indice => confiancaPonto(pontos[indice]) < 0.6)) return false;
    if (confiaveis < 15 || coleta.indices.some(indice => confiancaPonto(pontos[indice]) < 0.6)) return false;
    // Declara ou atualiza os dados usados por este trecho: const reduzirPonto = (ponto) => ({
    const reduzirPonto = (ponto) => ({
        // Continua a instrução iniciada nas linhas anteriores: x: ponto.x, y: ponto.y,
        x: ponto.x, y: ponto.y,
        // Continua a instrução iniciada nas linhas anteriores: ...(Number.isFinite(ponto.z) ? { z: ponto.z } : {}),
        ...(Number.isFinite(ponto.z) ? { z: ponto.z } : {}),
        // Continua a instrução iniciada nas linhas anteriores: visibility: Number.isFinite(ponto.visibility ?? ponto.visibilityScore)
        visibility: Number.isFinite(ponto.visibility ?? ponto.visibilityScore)
            // Continua a instrução iniciada nas linhas anteriores: ? ponto.visibility ?? ponto.visibilityScore : 0,
            ? ponto.visibility ?? ponto.visibilityScore : 0,
        // Continua a instrução iniciada nas linhas anteriores: ...(Number.isFinite(ponto.presence ?? ponto.presenceScore)
        ...(Number.isFinite(ponto.presence ?? ponto.presenceScore)
            // Continua a instrução iniciada nas linhas anteriores: ? { presence: ponto.presence ?? ponto.presenceScore } : {}),
            ? { presence: ponto.presence ?? ponto.presenceScore } : {}),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Declara ou atualiza os dados usados por este trecho: const mundoValido = Array.isArray(quadro.worldLandmarks) && quadro.worldLandmarks.length === 33
    const mundoValido = Array.isArray(quadro.worldLandmarks) && quadro.worldLandmarks.length === 33
        // Continua a instrução iniciada nas linhas anteriores: && quadro.worldLandmarks.every((ponto) => ponto && ['x', 'y', 'z'].every(eixo => Number.isFinite(ponto[eixo]))
        && quadro.worldLandmarks.every((ponto) => ponto && ['x', 'y', 'z'].every(eixo => Number.isFinite(ponto[eixo])));
    // Declara ou atualiza os dados usados por este trecho: const pontosMundo = mundoValido ? quadro.worldLandmarks.map((ponto, indice) => {
    const pontosMundo = mundoValido ? quadro.worldLandmarks.map((ponto, indice) => {
        // Declara ou atualiza os dados usados por este trecho: const imagem = reduzirPonto(pontos[indice]);
        const imagem = reduzirPonto(pontos[indice]);
        // Declara ou atualiza os dados usados por este trecho: const mundo = reduzirPonto(ponto);
        const mundo = reduzirPonto(ponto);
        // Declara ou atualiza os dados usados por este trecho: const temVisibilidade = Number.isFinite(ponto.visibility ?? ponto.visibilityScore);
        const temVisibilidade = Number.isFinite(ponto.visibility ?? ponto.visibilityScore);
        // Declara ou atualiza os dados usados por este trecho: const presencas = [mundo.presence, imagem.presence].filter(Number.isFinite);
        const presencas = [mundo.presence, imagem.presence].filter(Number.isFinite);
        // Devolve o resultado desta função: return {
        return {
            // Continua a instrução iniciada nas linhas anteriores: ...mundo,
            ...mundo,
            // Continua a instrução iniciada nas linhas anteriores: visibility: temVisibilidade ? Math.min(mundo.visibility, imagem.visibility) : imagem.visibility,
            visibility: temVisibilidade ? Math.min(mundo.visibility, imagem.visibility) : imagem.visibility,
            // Continua a instrução iniciada nas linhas anteriores: ...(presencas.length ? { presence: Math.min(...presencas) } : {}),
            ...(presencas.length ? { presence: Math.min(...presencas) } : {}),
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }) : undefined;
    }) : undefined;
    // Continua a instrução iniciada nas linhas anteriores: coleta.amostras.push({
    coleta.amostras.push({
        // Continua a instrução iniciada nas linhas anteriores: versao: 1,
        versao: 1,
        // Continua a instrução iniciada nas linhas anteriores: participanteId: coleta.participante,
        participanteId: coleta.participante,
        // Continua a instrução iniciada nas linhas anteriores: sessaoId: coleta.sessao,
        sessaoId: coleta.sessao,
        // Continua a instrução iniciada nas linhas anteriores: classe: coleta.rotulo,
        classe: coleta.rotulo,
        // Continua a instrução iniciada nas linhas anteriores: exercicioId: coleta.exercicio,
        exercicioId: coleta.exercicio,
        // Continua a instrução iniciada nas linhas anteriores: timestampMs: Number.isFinite(quadro.timestampMs) ? quadro.timestampMs : agoraMs,
        timestampMs: Number.isFinite(quadro.timestampMs) ? quadro.timestampMs : agoraMs,
        // Continua a instrução iniciada nas linhas anteriores: landmarks: pontos.map(reduzirPonto),
        landmarks: pontos.map(reduzirPonto),
        // Continua a instrução iniciada nas linhas anteriores: worldLandmarks: pontosMundo,
        worldLandmarks: pontosMundo,
        // Continua a instrução iniciada nas linhas anteriores: ...Object.fromEntries(['imageWidth', 'imageHeight', 'fps', 'inferenceMs', 'brightness']
        ...Object.fromEntries(['imageWidth', 'imageHeight', 'fps', 'inferenceMs', 'brightness']
            // Continua a instrução iniciada nas linhas anteriores: .filter(chave => Number.isFinite(quadro[chave])).map(chave => [chave, quadro[chave]])),
            .filter(chave => Number.isFinite(quadro[chave])).map(chave => [chave, quadro[chave]])),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Atribui o valor calculado a partir desta expressão: coleta.ultimaCapturaMs = agoraMs;
    coleta.ultimaCapturaMs = agoraMs;
    // Devolve o resultado desta função: return true;
    return true;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function exportarColetaLocal(coleta) {
export async function exportarColetaLocal(coleta) {
    // Controla este caminho condicional: if (!coleta?.amostras?.length) throw new Error('Colete ao menos uma amostra válida antes de exportar.');
    if (!coleta?.amostras?.length) throw new Error('Colete ao menos uma amostra válida antes de exportar.');
    // Controla este caminho condicional: if (!await Sharing.isAvailableAsync()) throw new Error('O compartilhamento de arquivos não está disponíve
    if (!await Sharing.isAvailableAsync()) throw new Error('O compartilhamento de arquivos não está disponível.');
    // Declara ou atualiza os dados usados por este trecho: const arquivo = new File(Paths.cache, `mova-landmarks-${Date.now()}.jsonl`);
    const arquivo = new File(Paths.cache, `mova-landmarks-${Date.now()}.jsonl`);
    // Continua a instrução iniciada nas linhas anteriores: arquivo.create({ overwrite: true });
    arquivo.create({ overwrite: true });
    // Continua a instrução iniciada nas linhas anteriores: arquivo.write(`${coleta.amostras.map((item) => JSON.stringify(item)).join('\n')}\n`);
    arquivo.write(`${coleta.amostras.map((item) => JSON.stringify(item)).join('\n')}\n`);
    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Aguarda a conclusão da operação assíncrona: await Sharing.shareAsync(arquivo.uri, { mimeType: 'application/x-ndjson', dialogTitle: 'Exportar amo
        await Sharing.shareAsync(arquivo.uri, { mimeType: 'application/x-ndjson', dialogTitle: 'Exportar amostras autorizadas' });
    // Continua a instrução iniciada nas linhas anteriores: } finally {
    } finally {
        // Controla este caminho condicional: if (arquivo.exists) arquivo.delete();
        if (arquivo.exists) arquivo.delete();
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function salvarModeloLocal(chaveExercicio, modelo) {
export async function salvarModeloLocal(chaveExercicio, modelo) {
    // Aguarda a conclusão da operação assíncrona: await AsyncStorage.setItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`, JSON.stringify(modelo));
    await AsyncStorage.setItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`, JSON.stringify(modelo));
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function carregarModeloLocal(chaveExercicio) {
export async function carregarModeloLocal(chaveExercicio) {
    // Declara ou atualiza os dados usados por este trecho: const valor = await AsyncStorage.getItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`);
    const valor = await AsyncStorage.getItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`);
    // Devolve o resultado desta função: return valor ? JSON.parse(valor) : null;
    return valor ? JSON.parse(valor) : null;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function removerModeloLocal(chaveExercicio) {
export async function removerModeloLocal(chaveExercicio) {
    // Aguarda a conclusão da operação assíncrona: await AsyncStorage.removeItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`);
    await AsyncStorage.removeItem(`${PREFIXO_MODELO}${String(chaveExercicio)}`);
// Fecha a estrutura aberta nas linhas anteriores.
}

