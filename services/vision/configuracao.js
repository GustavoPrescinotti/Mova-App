import { obterNumeroArticulacao, obterPontosAngulo } from './pose.js';
import { normalizarPosicao } from './posicoes.js';

export const TOLERANCIA_PADRAO = 15;

function numeroOuNull(valor) {
    if (valor === null || valor === undefined || valor === '') return null;
    return Number(valor);
}

export function prepararConfiguracao(exercicio) {
    if (!exercicio) throw new Error('Exercício não informado.');

    const numeroArticulacao = obterNumeroArticulacao(exercicio);
    const pontos = obterPontosAngulo(numeroArticulacao);
    if (!pontos) {
        throw new Error('O fisioterapeuta precisa configurar um ponto corporal compatível.');
    }

    const anguloInicial = Number(exercicio.angulo_inicial ?? exercicio.angulo_maximo);
    const anguloFinal = Number(exercicio.angulo_final ?? exercicio.angulo_minimo);
    const tolerancia = Number(exercicio.tolerancia ?? TOLERANCIA_PADRAO);
    const totalSeries = Number(exercicio.series);
    const repeticoesPorSerie = Number(exercicio.repeticoes);
    const tempoMinimo = numeroOuNull(exercicio.tempo_minimo);
    const tempoMaximo = numeroOuNull(exercicio.tempo_maximo);

    if (!Number.isFinite(anguloInicial) || anguloInicial < 0 || anguloInicial > 180) {
        throw new Error('O ângulo inicial deve estar entre 0° e 180°.');
    }
    if (!Number.isFinite(anguloFinal) || anguloFinal < 0 || anguloFinal > 180) {
        throw new Error('O ângulo final deve estar entre 0° e 180°.');
    }
    if (!Number.isFinite(tolerancia) || tolerancia <= 0 || tolerancia >= 90) {
        throw new Error('A tolerância deve ser maior que 0° e menor que 90°.');
    }
    if (Math.abs(anguloInicial - anguloFinal) <= tolerancia * 2) {
        throw new Error('Os ângulos inicial e final estão próximos demais para a detecção.');
    }
    if (!Number.isInteger(totalSeries) || totalSeries <= 0) {
        throw new Error('A quantidade de séries precisa ser maior que zero.');
    }
    if (!Number.isInteger(repeticoesPorSerie) || repeticoesPorSerie <= 0) {
        throw new Error('A quantidade de repetições precisa ser maior que zero.');
    }
    if (tempoMinimo !== null && (!Number.isFinite(tempoMinimo) || tempoMinimo < 0)) {
        throw new Error('O tempo mínimo configurado é inválido.');
    }
    if (tempoMaximo !== null && (!Number.isFinite(tempoMaximo) || tempoMaximo < 0)) {
        throw new Error('O tempo máximo configurado é inválido.');
    }
    if (tempoMinimo !== null && tempoMaximo !== null && tempoMinimo > tempoMaximo) {
        throw new Error('O tempo mínimo não pode ser maior que o tempo máximo.');
    }

    return {
        nome: exercicio.nome || 'Exercício',
        posicaoEsperada: normalizarPosicao(
            exercicio.posicao_corporal ?? exercicio.posicao ?? exercicio.postura,
        ),
        numeroArticulacao,
        anguloInicial,
        anguloFinal,
        tolerancia,
        ...pontos,
        totalSeries,
        repeticoesPorSerie,
        tempoMinimo,
        tempoMaximo,
    };
}

export function validarConfiguracaoVisao(exercicio) {
    try {
        prepararConfiguracao(exercicio);
        return { disponivel: true, motivo: '' };
    } catch (erro) {
        return { disponivel: false, motivo: erro.message };
    }
}
