// Importa os módulos ou valores indicados: import { confiancaPonto, pontosVisiveis } from './angulos.js';
import { confiancaPonto, pontosVisiveis } from './angulos.js';

// Exporta a declaração ou valor indicado para uso em outros módulos: export function avaliarEnquadramento(pontos, config, quadro = {}, anterior = {}, agoraMs = 0) {
export function avaliarEnquadramento(pontos, config, quadro = {}, anterior = {}, agoraMs = 0) {
    // Declara ou atualiza os dados usados por este trecho: const indices = config.enquadramento === 'corpo_inteiro'
    const indices = config.enquadramento === 'corpo_inteiro'
        // Continua a instrução iniciada nas linhas anteriores: ? [11, 12, 23, 24, 25, 26, 27, 28, 31, 32]
        ? [11, 12, 23, 24, 25, 26, 27, 28, 31, 32]
        // Continua a instrução iniciada nas linhas anteriores: : [config.pontoA, config.pontoB, config.pontoC];
        : [config.pontoA, config.pontoB, config.pontoC];
    // Declara ou atualiza os dados usados por este trecho: const visiveis = indices.every(i => pontosVisiveis(pontos, i, i, i, config.visibilidadeMinima));
    const visiveis = indices.every(i => pontosVisiveis(pontos, i, i, i, config.visibilidadeMinima));
    // Declara ou atualiza os dados usados por este trecho: let mensagem = 'Mantenha a posição para ajustar a câmera.';
    let mensagem = 'Mantenha a posição para ajustar a câmera.';
    // Declara ou atualiza os dados usados por este trecho: let problema = null;
    let problema = null;
    // Declara ou atualiza os dados usados por este trecho: const selecionados = indices.map(i => pontos?.[i]).filter(Boolean);
    const selecionados = indices.map(i => pontos?.[i]).filter(Boolean);
    // Declara ou atualiza os dados usados por este trecho: const margem = selecionados.some(p => p.x < 0.035 || p.x > 0.965 || p.y < 0.035 || p.y > 0.965);
    const margem = selecionados.some(p => p.x < 0.035 || p.x > 0.965 || p.y < 0.035 || p.y > 0.965);
    // Declara ou atualiza os dados usados por este trecho: const escalaX = quadro.imageWidth && quadro.imageHeight ? quadro.imageWidth / quadro.imageHeight : 1;
    const escalaX = quadro.imageWidth && quadro.imageHeight ? quadro.imageWidth / quadro.imageHeight : 1;
    // Declara ou atualiza os dados usados por este trecho: const tamanho = selecionados.length ? Math.max(
    const tamanho = selecionados.length ? Math.max(
        // Abre ou continua uma estrutura de dados ou chamada: (Math.max(...selecionados.map(p => p.x)) - Math.min(...selecionados.map(p => p.x))) * escalaX,
        (Math.max(...selecionados.map(p => p.x)) - Math.min(...selecionados.map(p => p.x))) * escalaX,
        // Continua a instrução iniciada nas linhas anteriores: Math.max(...selecionados.map(p => p.y)) - Math.min(...selecionados.map(p => p.y)),
        Math.max(...selecionados.map(p => p.y)) - Math.min(...selecionados.map(p => p.y)),
    // Continua a instrução iniciada nas linhas anteriores: ) : 0;
    ) : 0;
    // Controla este caminho condicional: if (!visiveis) problema = config.enquadramento === 'corpo_inteiro' ? 'Mostre o corpo e os dois pés por in
    if (!visiveis) problema = config.enquadramento === 'corpo_inteiro' ? 'Mostre o corpo e os dois pés por inteiro.' : 'Mostre toda a articulação indicada na tela.';
    // Controla este caminho condicional: else if (Number.isFinite(quadro.brightness) && quadro.brightness < 0.12) problema = 'Aumente a iluminação
    else if (Number.isFinite(quadro.brightness) && quadro.brightness < 0.12) problema = 'Aumente a iluminação do ambiente.';
    // Controla este caminho condicional: else if (margem) problema = 'Afaste um pouco o celular: há pontos perto da borda.';
    else if (margem) problema = 'Afaste um pouco o celular: há pontos perto da borda.';
    // Controla este caminho condicional: else if (tamanho < 0.12) problema = 'Aproxime o celular para enxergar melhor o movimento.';
    else if (tamanho < 0.12) problema = 'Aproxime o celular para enxergar melhor o movimento.';
    // Controla este caminho condicional: if (!problema && ['frontal', 'lateral'].includes(config.plano)
    if (!problema && ['frontal', 'lateral'].includes(config.plano)
        // Continua a instrução iniciada nas linhas anteriores: && [11, 12, 23, 24].every(i => pontosVisiveis(pontos, i, i, i, config.visibilidadeMinima))) {
        && [11, 12, 23, 24].every(i => pontosVisiveis(pontos, i, i, i, config.visibilidadeMinima))) {
        // Declara ou atualiza os dados usados por este trecho: const ombros = Math.hypot((pontos[11].x - pontos[12].x) * escalaX, pontos[11].y - pontos[12].y);
        const ombros = Math.hypot((pontos[11].x - pontos[12].x) * escalaX, pontos[11].y - pontos[12].y);
        // Declara ou atualiza os dados usados por este trecho: const tronco = (Math.hypot((pontos[11].x - pontos[23].x) * escalaX, pontos[11].y - pontos[23].y)
        const tronco = (Math.hypot((pontos[11].x - pontos[23].x) * escalaX, pontos[11].y - pontos[23].y)
            // Continua a instrução iniciada nas linhas anteriores: + Math.hypot((pontos[12].x - pontos[24].x) * escalaX, pontos[12].y - pontos[24].y)) / 2;
            + Math.hypot((pontos[12].x - pontos[24].x) * escalaX, pontos[12].y - pontos[24].y)) / 2;
        // Controla este caminho condicional: if (tronco > 0.08 && config.plano === 'lateral' && ombros / tronco > 0.8)
        if (tronco > 0.08 && config.plano === 'lateral' && ombros / tronco > 0.8)
            // Atribui o valor calculado a partir desta expressão: problema = 'Fique de lado para a câmera, conforme a orientação do exercício.';
            problema = 'Fique de lado para a câmera, conforme a orientação do exercício.';
        // Controla este caminho condicional: if (tronco > 0.08 && config.plano === 'frontal' && ombros / tronco < 0.18)
        if (tronco > 0.08 && config.plano === 'frontal' && ombros / tronco < 0.18)
            // Atribui o valor calculado a partir desta expressão: problema = 'Fique de frente para a câmera e mostre os dois ombros.';
            problema = 'Fique de frente para a câmera e mostre os dois ombros.';
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const centro = selecionados.length ? {
    const centro = selecionados.length ? {
        // Continua a instrução iniciada nas linhas anteriores: x: selecionados.reduce((s, p) => s + p.x, 0) / selecionados.length,
        x: selecionados.reduce((s, p) => s + p.x, 0) / selecionados.length,
        // Continua a instrução iniciada nas linhas anteriores: y: selecionados.reduce((s, p) => s + p.y, 0) / selecionados.length,
        y: selecionados.reduce((s, p) => s + p.y, 0) / selecionados.length,
    // Continua a instrução iniciada nas linhas anteriores: } : null;
    } : null;
    // Declara ou atualiza os dados usados por este trecho: const dt = anterior.timestampMs == null ? 0 : agoraMs - anterior.timestampMs;
    const dt = anterior.timestampMs == null ? 0 : agoraMs - anterior.timestampMs;
    // Controla este caminho condicional: if (!problema && anterior.centro && centro && dt > 0 && dt < 400
    if (!problema && anterior.centro && centro && dt > 0 && dt < 400
        // Continua a instrução iniciada nas linhas anteriores: && Math.hypot(centro.x - anterior.centro.x, centro.y - anterior.centro.y) > 0.08) {
        && Math.hypot(centro.x - anterior.centro.x, centro.y - anterior.centro.y) > 0.08) {
        // Atribui o valor calculado a partir desta expressão: problema = 'Apoie o celular e mantenha a posição por um instante.';
        problema = 'Apoie o celular e mantenha a posição por um instante.';
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const desdeMs = problema || dt > 500 || dt < 0 ? null : (anterior.desdeMs ?? agoraMs);
    const desdeMs = problema || dt > 500 || dt < 0 ? null : (anterior.desdeMs ?? agoraMs);
    // Declara ou atualiza os dados usados por este trecho: const progresso = desdeMs == null ? 0 : Math.min(1, (agoraMs - desdeMs) / 1000);
    const progresso = desdeMs == null ? 0 : Math.min(1, (agoraMs - desdeMs) / 1000);
    // Declara ou atualiza os dados usados por este trecho: const pronto = !problema && progresso >= 1;
    const pronto = !problema && progresso >= 1;
    // Controla este caminho condicional: if (problema) mensagem = problema;
    if (problema) mensagem = problema;
    // Controla este caminho condicional: else if (pronto) mensagem = 'Enquadramento pronto. Vamos ajustar o movimento.';
    else if (pronto) mensagem = 'Enquadramento pronto. Vamos ajustar o movimento.';
    // Devolve o resultado desta função: return { pronto, mensagem, progresso, desdeMs, centro, timestampMs: agoraMs,
    return { pronto, mensagem, progresso, desdeMs, centro, timestampMs: agoraMs,
        // Continua a instrução iniciada nas linhas anteriores: confianca: visiveis ? Math.min(...indices.map(i => confiancaPonto(pontos[i]))) : 0,
        confianca: visiveis ? Math.min(...indices.map(i => confiancaPonto(pontos[i]))) : 0,
        // Continua a instrução iniciada nas linhas anteriores: iluminacaoMedida: Number.isFinite(quadro.brightness) };
        iluminacaoMedida: Number.isFinite(quadro.brightness) };
// Fecha a estrutura aberta nas linhas anteriores.
}
