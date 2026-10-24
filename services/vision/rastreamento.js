import { confiancaPonto, pontosVisiveis } from './angulos.js';
import { obterPontosAngulo } from './pose.js';

const alpha = (corte, dt) => 1 / (1 + 1 / (2 * Math.PI * corte * dt));

// One Euro: pure state, cutoff rises with velocity. Coordinates never borrow
// confidence from an older frame; held display points cannot validate a rep.
export function filtrarLandmarks(pontos, anterior = null, agoraMs = 0, opcoes = {}) {
    const dt = anterior ? (agoraMs - anterior.timestampMs) / 1000 : 0;
    const reiniciar = !anterior || dt <= 0 || dt > 0.5;
    const estados = [];
    const filtrados = (pontos || []).map((p, i) => {
        const prev = reiniciar ? null : anterior.estados?.[i];
        const valido = p && Number.isFinite(p.x) && Number.isFinite(p.y) && confiancaPonto(p) >= (opcoes.limite ?? 0.6);
        if (!valido) {
            if (prev && agoraMs - prev.vistoMs <= 150) {
                estados[i] = prev;
                return { ...prev.ponto, visibility: 0, presence: 0, predito: true };
            }
            estados[i] = null;
            return p ? { ...p, visibility: 0 } : null;
        }
        const ponto = { ...p };
        const derivadas = {};
        for (const eixo of ['x', 'y', 'z']) {
            if (!Number.isFinite(p[eixo])) continue;
            if (!prev || agoraMs - prev.vistoMs > 150 || !Number.isFinite(prev.ponto[eixo])) {
                ponto[eixo] = p[eixo];
                derivadas[eixo] = 0;
                continue;
            }
            const velocidade = (p[eixo] - prev.bruto[eixo]) / dt;
            const aD = alpha(1, dt);
            const derivada = aD * velocidade + (1 - aD) * (prev.derivadas[eixo] || 0);
            const corte = (opcoes.corteMinimo ?? 1.8) + (opcoes.beta ?? 0.25) * Math.abs(derivada);
            const a = alpha(corte * (0.6 + confiancaPonto(p) * 0.4), dt);
            ponto[eixo] = a * p[eixo] + (1 - a) * prev.ponto[eixo];
            derivadas[eixo] = derivada;
        }
        estados[i] = { ponto, bruto: { ...p }, derivadas, vistoMs: agoraMs };
        return ponto;
    });
    return { pontos: filtrados, estado: { timestampMs: agoraMs, estados } };
}

export function escolherArticulacao(pontos, config, anterior = null, bloqueado = false) {
    // An explicit left/right prescription is never swapped by camera quality.
    if (config.lado !== 'auto') return config.numeroArticulacao;
    if (bloqueado && anterior) return anterior;
    const numero = config.numeroArticulacao;
    const oposto = numero % 2 ? numero + 1 : numero - 1;
    const qualidade = n => {
        const p = obterPontosAngulo(n);
        return p && pontosVisiveis(pontos, p.pontoA, p.pontoB, p.pontoC, 0)
            ? Math.min(...[p.pontoA, p.pontoB, p.pontoC].map(i => confiancaPonto(pontos?.[i]))) : 0;
    };
    const melhor = qualidade(oposto) > qualidade(numero) ? oposto : numero;
    return anterior && qualidade(anterior) >= qualidade(melhor) - 0.15 ? anterior : melhor;
}
