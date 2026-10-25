import { obterNumeroArticulacao, obterPontosAngulo } from './pose.js';
import { normalizarPosicao } from './posicoes.js';

export const TOLERANCIA_PADRAO = 15;
export const REGRAS_VISAO = ['tronco', 'ombro_elevado', 'cotovelo_afastado', 'joelho_medial', 'simetria', 'calcanhar'];

function numero(valor, padrao, nome, min, max) {
    const n = valor == null || valor === '' ? padrao : Number(valor);
    if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${nome} deve estar entre ${min} e ${max}.`);
    return n;
}

export function prepararConfiguracao(exercicio) {
    if (!exercicio) throw new Error('Exercício não informado.');
    const extra = exercicio.parametros_visao ?? exercicio.visao ?? {};
    const e = { ...exercicio, ...(extra && typeof extra === 'object' && !Array.isArray(extra) ? extra : {}) };
    const numeroArticulacao = obterNumeroArticulacao(e);
    const pontos = obterPontosAngulo(numeroArticulacao);
    if (!pontos) throw new Error('O fisioterapeuta precisa configurar um ponto corporal compatível.');
    const temMinimo = e.angulo_minimo != null && e.angulo_minimo !== '';
    const temMaximo = e.angulo_maximo != null && e.angulo_maximo !== '';
    if (temMinimo !== temMaximo) throw new Error('Informe os dois limites de movimento do paciente.');

    let anguloInicial;
    let anguloFinal;
    if (temMinimo && temMaximo) {
        // A prescrição individual tem prioridade sobre o catálogo. Mantemos
        // o sentido do exercício: alguns vão do maior ao menor ângulo;
        // outros começam no menor e terminam no maior.
        const minimo = numero(e.angulo_minimo, NaN, 'Ângulo mínimo', 0, 180);
        const maximo = numero(e.angulo_maximo, NaN, 'Ângulo máximo', 0, 180);
        if (minimo > maximo) throw new Error('O ângulo mínimo não pode superar o máximo.');
        const movimentoCrescente = Number(e.angulo_inicial) < Number(e.angulo_final);
        anguloInicial = movimentoCrescente ? minimo : maximo;
        anguloFinal = movimentoCrescente ? maximo : minimo;
    } else {
        // Sem ajuste individual, permanece a configuração original do catálogo.
        anguloInicial = numero(e.angulo_inicial, NaN, 'Ângulo inicial', 0, 180);
        anguloFinal = numero(e.angulo_final, NaN, 'Ângulo final', 0, 180);
    }
    const tolerancia = numero(e.tolerancia, TOLERANCIA_PADRAO, 'Tolerância', 1, 45);
    if (Math.abs(anguloInicial - anguloFinal) <= tolerancia * 2) throw new Error('Os ângulos inicial e final estão próximos demais para a detecção.');
    const totalSeries = numero(e.series, NaN, 'Séries', 1, 100);
    const repeticoesPorSerie = numero(e.repeticoes, NaN, 'Repetições', 1, 1000);
    if (!Number.isInteger(totalSeries) || !Number.isInteger(repeticoesPorSerie)) throw new Error('Séries e repetições devem ser inteiras.');
    const tempoMinimo = e.tempo_minimo == null || e.tempo_minimo === '' ? null : numero(e.tempo_minimo, null, 'Tempo mínimo', 0, 3600);
    const tempoMaximo = e.tempo_maximo == null || e.tempo_maximo === '' ? null : numero(e.tempo_maximo, null, 'Tempo máximo', 0, 3600);
    if (tempoMinimo != null && tempoMaximo != null && tempoMinimo > tempoMaximo) throw new Error('O tempo mínimo não pode ser maior que o tempo máximo.');
    const lado = e.lado ?? (numeroArticulacao % 2 ? 'esquerdo' : 'direito');
    if (!['esquerdo', 'direito', 'bilateral', 'auto'].includes(lado)) throw new Error('Lado de análise inválido.');
    if (['esquerdo', 'direito'].includes(lado) && (lado === 'esquerdo') !== Boolean(numeroArticulacao % 2)) throw new Error('O lado deve corresponder à articulação prescrita.');
    const plano = e.plano ?? 'livre';
    if (!['livre', 'frontal', 'lateral', 'transversal'].includes(plano)) throw new Error('Plano de análise inválido.');
    const compensacoes = e.compensacoes ?? ([13, 14].includes(numeroArticulacao) ? ['tronco', 'ombro_elevado'] : []);
    if (!Array.isArray(compensacoes) || compensacoes.some(r => !REGRAS_VISAO.includes(r))) throw new Error('Há uma regra de compensação não suportada.');
    const enquadramento = e.enquadramento ?? 'articulacao';
    if (!['corpo_inteiro', 'articulacao'].includes(enquadramento)) throw new Error('Enquadramento inválido.');
    const modoAngulo = e.modo_angulo ?? 'auto';
    if (!['auto', '2d', '3d'].includes(modoAngulo)) throw new Error('Modo de ângulo inválido.');
    return {
        nome: e.nome || 'Exercício', exercicioId: String(e.id_exercicio ?? e.id ?? ''),
        numeroArticulacao, ...pontos, lado, plano, compensacoes, enquadramento, modoAngulo,
        posicaoEsperada: normalizarPosicao(e.posicao_corporal ?? e.posicao ?? e.postura),
        anguloInicial, anguloFinal, tolerancia, totalSeries, repeticoesPorSerie, tempoMinimo, tempoMaximo,
        visibilidadeMinima: numero(e.visibilidade_minima, 0.6, 'Confiança mínima', 0.5, 0.95),
        confirmacaoMs: numero(e.confirmacao_ms, 200, 'Confirmação em ms', 100, 2000),
        permanenciaMs: numero(e.permanencia_ms, 200, 'Permanência em ms', 100, 10000),
        compensacaoMs: numero(e.compensacao_ms, 500, 'Confirmação de postura em ms', 200, 3000),
        amplitudeMinima: numero(e.amplitude_minima, Math.min(20, Math.abs(anguloInicial - anguloFinal)), 'Amplitude mínima', 5, Math.abs(anguloInicial - anguloFinal)),
        velocidadeMinima: e.velocidade_minima == null ? null : numero(e.velocidade_minima, null, 'Velocidade mínima', 0, 1000),
        velocidadeMaxima: e.velocidade_maxima == null ? null : numero(e.velocidade_maxima, null, 'Velocidade máxima', 1, 1000),
        modeloClassificador: e.modeloClassificador ?? null,
    };
}

export function validarConfiguracaoVisao(exercicio) {
    try { prepararConfiguracao(exercicio); return { disponivel: true, motivo: '' }; }
    catch (erro) { return { disponivel: false, motivo: erro.message }; }
}
