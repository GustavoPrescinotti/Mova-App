// Importa os módulos ou valores indicados: import { confiancaPonto, pontosVisiveis } from './angulos.js';
import { confiancaPonto, pontosVisiveis } from './angulos.js';
// Importa os módulos ou valores indicados: import { obterPontosAngulo } from './pose.js';
import { obterPontosAngulo } from './pose.js';

// Declara ou atualiza os dados usados por este trecho: const alpha = (corte, dt) => 1 / (1 + 1 / (2 * Math.PI * corte * dt));
const alpha = (corte, dt) => 1 / (1 + 1 / (2 * Math.PI * corte * dt));

// One Euro: pure state, cutoff rises with velocity. Coordinates never borrow
// confidence from an older frame; held display points cannot validate a rep.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function filtrarLandmarks(pontos, anterior = null, agoraMs = 0, opcoes = {}) {
export function filtrarLandmarks(pontos, anterior = null, agoraMs = 0, opcoes = {}) {
    // Declara ou atualiza os dados usados por este trecho: const dt = anterior ? (agoraMs - anterior.timestampMs) / 1000 : 0;
    const dt = anterior ? (agoraMs - anterior.timestampMs) / 1000 : 0;
    // Declara ou atualiza os dados usados por este trecho: const reiniciar = !anterior || dt <= 0 || dt > 0.5;
    const reiniciar = !anterior || dt <= 0 || dt > 0.5;
    // Declara ou atualiza os dados usados por este trecho: const estados = [];
    const estados = [];
    // Declara ou atualiza os dados usados por este trecho: const filtrados = (pontos || []).map((p, i) => {
    const filtrados = (pontos || []).map((p, i) => {
        // Declara ou atualiza os dados usados por este trecho: const prev = reiniciar ? null : anterior.estados?.[i];
        const prev = reiniciar ? null : anterior.estados?.[i];
        // Declara ou atualiza os dados usados por este trecho: const valido = p && Number.isFinite(p.x) && Number.isFinite(p.y) && confiancaPonto(p) >= (opcoes.limite ?
        const valido = p && Number.isFinite(p.x) && Number.isFinite(p.y) && confiancaPonto(p) >= (opcoes.limite ?? 0.6);
        // Controla este caminho condicional: if (!valido) {
        if (!valido) {
            // Controla este caminho condicional: if (prev && agoraMs - prev.vistoMs <= 150) {
            if (prev && agoraMs - prev.vistoMs <= 150) {
                // Atribui o valor calculado a partir desta expressão: estados[i] = prev;
                estados[i] = prev;
                // Devolve o resultado desta função: return { ...prev.ponto, visibility: 0, presence: 0, predito: true };
                return { ...prev.ponto, visibility: 0, presence: 0, predito: true };
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Atribui o valor calculado a partir desta expressão: estados[i] = null;
            estados[i] = null;
            // Devolve o resultado desta função: return p ? { ...p, visibility: 0 } : null;
            return p ? { ...p, visibility: 0 } : null;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Declara ou atualiza os dados usados por este trecho: const ponto = { ...p };
        const ponto = { ...p };
        // Declara ou atualiza os dados usados por este trecho: const derivadas = {};
        const derivadas = {};
        // Repete este bloco conforme a condição indicada: for (const eixo of ['x', 'y', 'z']) {
        for (const eixo of ['x', 'y', 'z']) {
            // Controla este caminho condicional: if (!Number.isFinite(p[eixo])) continue;
            if (!Number.isFinite(p[eixo])) continue;
            // Controla este caminho condicional: if (!prev || agoraMs - prev.vistoMs > 150 || !Number.isFinite(prev.ponto[eixo])) {
            if (!prev || agoraMs - prev.vistoMs > 150 || !Number.isFinite(prev.ponto[eixo])) {
                // Atribui o valor calculado a partir desta expressão: ponto[eixo] = p[eixo];
                ponto[eixo] = p[eixo];
                // Atribui o valor calculado a partir desta expressão: derivadas[eixo] = 0;
                derivadas[eixo] = 0;
                // Continua a instrução iniciada nas linhas anteriores: continue;
                continue;
            // Fecha a estrutura aberta nas linhas anteriores.
            }
            // Declara ou atualiza os dados usados por este trecho: const velocidade = (p[eixo] - prev.bruto[eixo]) / dt;
            const velocidade = (p[eixo] - prev.bruto[eixo]) / dt;
            // Declara ou atualiza os dados usados por este trecho: const aD = alpha(1, dt);
            const aD = alpha(1, dt);
            // Declara ou atualiza os dados usados por este trecho: const derivada = aD * velocidade + (1 - aD) * (prev.derivadas[eixo] || 0);
            const derivada = aD * velocidade + (1 - aD) * (prev.derivadas[eixo] || 0);
            // Declara ou atualiza os dados usados por este trecho: const corte = (opcoes.corteMinimo ?? 1.8) + (opcoes.beta ?? 0.25) * Math.abs(derivada);
            const corte = (opcoes.corteMinimo ?? 1.8) + (opcoes.beta ?? 0.25) * Math.abs(derivada);
            // Declara ou atualiza os dados usados por este trecho: const a = alpha(corte * (0.6 + confiancaPonto(p) * 0.4), dt);
            const a = alpha(corte * (0.6 + confiancaPonto(p) * 0.4), dt);
            // Atribui o valor calculado a partir desta expressão: ponto[eixo] = a * p[eixo] + (1 - a) * prev.ponto[eixo];
            ponto[eixo] = a * p[eixo] + (1 - a) * prev.ponto[eixo];
            // Atribui o valor calculado a partir desta expressão: derivadas[eixo] = derivada;
            derivadas[eixo] = derivada;
        // Fecha a estrutura aberta nas linhas anteriores.
        }
        // Atribui o valor calculado a partir desta expressão: estados[i] = { ponto, bruto: { ...p }, derivadas, vistoMs: agoraMs };
        estados[i] = { ponto, bruto: { ...p }, derivadas, vistoMs: agoraMs };
        // Devolve o resultado desta função: return ponto;
        return ponto;
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Devolve o resultado desta função: return { pontos: filtrados, estado: { timestampMs: agoraMs, estados } };
    return { pontos: filtrados, estado: { timestampMs: agoraMs, estados } };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function escolherArticulacao(pontos, config, anterior = null, bloqueado = false) {
export function escolherArticulacao(pontos, config, anterior = null, bloqueado = false) {
    // An explicit left/right prescription is never swapped by camera quality.
    // Controla este caminho condicional: if (config.lado !== 'auto') return config.numeroArticulacao;
    if (config.lado !== 'auto') return config.numeroArticulacao;
    // Controla este caminho condicional: if (bloqueado && anterior) return anterior;
    if (bloqueado && anterior) return anterior;
    // Declara ou atualiza os dados usados por este trecho: const numero = config.numeroArticulacao;
    const numero = config.numeroArticulacao;
    // Declara ou atualiza os dados usados por este trecho: const oposto = numero % 2 ? numero + 1 : numero - 1;
    const oposto = numero % 2 ? numero + 1 : numero - 1;
    // Declara ou atualiza os dados usados por este trecho: const qualidade = n => {
    const qualidade = n => {
        // Declara ou atualiza os dados usados por este trecho: const p = obterPontosAngulo(n);
        const p = obterPontosAngulo(n);
        // Devolve o resultado desta função: return p && pontosVisiveis(pontos, p.pontoA, p.pontoB, p.pontoC, 0)
        return p && pontosVisiveis(pontos, p.pontoA, p.pontoB, p.pontoC, 0)
            // Continua a instrução iniciada nas linhas anteriores: ? Math.min(...[p.pontoA, p.pontoB, p.pontoC].map(i => confiancaPonto(pontos?.[i]))) : 0;
            ? Math.min(...[p.pontoA, p.pontoB, p.pontoC].map(i => confiancaPonto(pontos?.[i]))) : 0;
    // Fecha a estrutura aberta nas linhas anteriores.
    };
    // Declara ou atualiza os dados usados por este trecho: const melhor = qualidade(oposto) > qualidade(numero) ? oposto : numero;
    const melhor = qualidade(oposto) > qualidade(numero) ? oposto : numero;
    // Devolve o resultado desta função: return anterior && qualidade(anterior) >= qualidade(melhor) - 0.15 ? anterior : melhor;
    return anterior && qualidade(anterior) >= qualidade(melhor) - 0.15 ? anterior : melhor;
// Fecha a estrutura aberta nas linhas anteriores.
}
