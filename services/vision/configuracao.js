// Importa os módulos ou valores indicados: import { obterNumeroArticulacao, obterPontosAngulo } from './pose.js';
import { obterNumeroArticulacao, obterPontosAngulo } from './pose.js';
// Importa os módulos ou valores indicados: import { normalizarPosicao } from './posicoes.js';
import { normalizarPosicao } from './posicoes.js';

// Exporta a declaração ou valor indicado para uso em outros módulos: export const TOLERANCIA_PADRAO = 15;
export const TOLERANCIA_PADRAO = 15;
// Exporta a declaração ou valor indicado para uso em outros módulos: export const REGRAS_VISAO = ['tronco', 'ombro_elevado', 'cotovelo_afastado', 'joelho_medial', '
export const REGRAS_VISAO = ['tronco', 'ombro_elevado', 'cotovelo_afastado', 'joelho_medial', 'simetria', 'calcanhar'];

// Define uma função para agrupar este comportamento: function numero(valor, padrao, nome, min, max) {
function numero(valor, padrao, nome, min, max) {
    // Declara ou atualiza os dados usados por este trecho: const n = valor == null || valor === '' ? padrao : Number(valor);
    const n = valor == null || valor === '' ? padrao : Number(valor);
    // Controla este caminho condicional: if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${nome} deve estar entre ${min} e ${max}.
    if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${nome} deve estar entre ${min} e ${max}.`);
    // Devolve o resultado desta função: return n;
    return n;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function prepararConfiguracao(exercicio) {
export function prepararConfiguracao(exercicio) {
    // Controla este caminho condicional: if (!exercicio) throw new Error('Exercício não informado.');
    if (!exercicio) throw new Error('Exercício não informado.');
    // Declara ou atualiza os dados usados por este trecho: const extra = exercicio.parametros_visao ?? exercicio.visao ?? {};
    const extra = exercicio.parametros_visao ?? exercicio.visao ?? {};
    // Declara ou atualiza os dados usados por este trecho: const e = { ...exercicio, ...(extra && typeof extra === 'object' && !Array.isArray(extra) ? extra : {}) }
    const e = { ...exercicio, ...(extra && typeof extra === 'object' && !Array.isArray(extra) ? extra : {}) };
    // Declara ou atualiza os dados usados por este trecho: const numeroArticulacao = obterNumeroArticulacao(e);
    const numeroArticulacao = obterNumeroArticulacao(e);
    // Declara ou atualiza os dados usados por este trecho: const pontos = obterPontosAngulo(numeroArticulacao);
    const pontos = obterPontosAngulo(numeroArticulacao);
    // Controla este caminho condicional: if (!pontos) throw new Error('O fisioterapeuta precisa configurar um ponto corporal compatível.');
    if (!pontos) throw new Error('O fisioterapeuta precisa configurar um ponto corporal compatível.');
    // Declara ou atualiza os dados usados por este trecho: const temMinimo = e.angulo_minimo != null && e.angulo_minimo !== '';
    const temMinimo = e.angulo_minimo != null && e.angulo_minimo !== '';
    // Declara ou atualiza os dados usados por este trecho: const temMaximo = e.angulo_maximo != null && e.angulo_maximo !== '';
    const temMaximo = e.angulo_maximo != null && e.angulo_maximo !== '';
    // Controla este caminho condicional: if (temMinimo !== temMaximo) throw new Error('Informe os dois limites de movimento do paciente.');
    if (temMinimo !== temMaximo) throw new Error('Informe os dois limites de movimento do paciente.');

    // Declara ou atualiza os dados usados por este trecho: let anguloInicial;
    let anguloInicial;
    // Declara ou atualiza os dados usados por este trecho: let anguloFinal;
    let anguloFinal;
    // Controla este caminho condicional: if (temMinimo && temMaximo) {
    if (temMinimo && temMaximo) {
        // A prescrição individual tem prioridade sobre o catálogo. Mantemos
        // o sentido do exercício: alguns vão do maior ao menor ângulo;
        // outros começam no menor e terminam no maior.
        // Declara ou atualiza os dados usados por este trecho: const minimo = numero(e.angulo_minimo, NaN, 'Ângulo mínimo', 0, 180);
        const minimo = numero(e.angulo_minimo, NaN, 'Ângulo mínimo', 0, 180);
        // Declara ou atualiza os dados usados por este trecho: const maximo = numero(e.angulo_maximo, NaN, 'Ângulo máximo', 0, 180);
        const maximo = numero(e.angulo_maximo, NaN, 'Ângulo máximo', 0, 180);
        // Controla este caminho condicional: if (minimo > maximo) throw new Error('O ângulo mínimo não pode superar o máximo.');
        if (minimo > maximo) throw new Error('O ângulo mínimo não pode superar o máximo.');
        // Declara ou atualiza os dados usados por este trecho: const movimentoCrescente = Number(e.angulo_inicial) < Number(e.angulo_final);
        const movimentoCrescente = Number(e.angulo_inicial) < Number(e.angulo_final);
        // Atribui o valor calculado a partir desta expressão: anguloInicial = movimentoCrescente ? minimo : maximo;
        anguloInicial = movimentoCrescente ? minimo : maximo;
        // Atribui o valor calculado a partir desta expressão: anguloFinal = movimentoCrescente ? maximo : minimo;
        anguloFinal = movimentoCrescente ? maximo : minimo;
    // Continua a instrução iniciada nas linhas anteriores: } else {
    } else {
        // Sem ajuste individual, permanece a configuração original do catálogo.
        // Atribui o valor calculado a partir desta expressão: anguloInicial = numero(e.angulo_inicial, NaN, 'Ângulo inicial', 0, 180);
        anguloInicial = numero(e.angulo_inicial, NaN, 'Ângulo inicial', 0, 180);
        // Atribui o valor calculado a partir desta expressão: anguloFinal = numero(e.angulo_final, NaN, 'Ângulo final', 0, 180);
        anguloFinal = numero(e.angulo_final, NaN, 'Ângulo final', 0, 180);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const tolerancia = numero(e.tolerancia, TOLERANCIA_PADRAO, 'Tolerância', 1, 45);
    const tolerancia = numero(e.tolerancia, TOLERANCIA_PADRAO, 'Tolerância', 1, 45);
    // Controla este caminho condicional: if (Math.abs(anguloInicial - anguloFinal) <= tolerancia * 2) throw new Error('Os ângulos inicial e final
    if (Math.abs(anguloInicial - anguloFinal) <= tolerancia * 2) throw new Error('Os ângulos inicial e final estão próximos demais para a detecção.');
    // Declara ou atualiza os dados usados por este trecho: const totalSeries = numero(e.series, NaN, 'Séries', 1, 100);
    const totalSeries = numero(e.series, NaN, 'Séries', 1, 100);
    // Declara ou atualiza os dados usados por este trecho: const repeticoesPorSerie = numero(e.repeticoes, NaN, 'Repetições', 1, 1000);
    const repeticoesPorSerie = numero(e.repeticoes, NaN, 'Repetições', 1, 1000);
    // Controla este caminho condicional: if (!Number.isInteger(totalSeries) || !Number.isInteger(repeticoesPorSerie)) throw new Error('Séries e re
    if (!Number.isInteger(totalSeries) || !Number.isInteger(repeticoesPorSerie)) throw new Error('Séries e repetições devem ser inteiras.');
    // Declara ou atualiza os dados usados por este trecho: const tempoMinimo = e.tempo_minimo == null || e.tempo_minimo === '' ? null : numero(e.tempo_minimo, null,
    const tempoMinimo = e.tempo_minimo == null || e.tempo_minimo === '' ? null : numero(e.tempo_minimo, null, 'Tempo mínimo', 0, 3600);
    // Declara ou atualiza os dados usados por este trecho: const tempoMaximo = e.tempo_maximo == null || e.tempo_maximo === '' ? null : numero(e.tempo_maximo, null,
    const tempoMaximo = e.tempo_maximo == null || e.tempo_maximo === '' ? null : numero(e.tempo_maximo, null, 'Tempo máximo', 0, 3600);
    // Controla este caminho condicional: if (tempoMinimo != null && tempoMaximo != null && tempoMinimo > tempoMaximo) throw new Error('O tempo mín
    if (tempoMinimo != null && tempoMaximo != null && tempoMinimo > tempoMaximo) throw new Error('O tempo mínimo não pode ser maior que o tempo máximo.');
    // Declara ou atualiza os dados usados por este trecho: const lado = e.lado ?? (numeroArticulacao % 2 ? 'esquerdo' : 'direito');
    const lado = e.lado ?? (numeroArticulacao % 2 ? 'esquerdo' : 'direito');
    // Controla este caminho condicional: if (!['esquerdo', 'direito', 'bilateral', 'auto'].includes(lado)) throw new Error('Lado de análise inváli
    if (!['esquerdo', 'direito', 'bilateral', 'auto'].includes(lado)) throw new Error('Lado de análise inválido.');
    // Controla este caminho condicional: if (['esquerdo', 'direito'].includes(lado) && (lado === 'esquerdo') !== Boolean(numeroArticulacao % 2)) t
    if (['esquerdo', 'direito'].includes(lado) && (lado === 'esquerdo') !== Boolean(numeroArticulacao % 2)) throw new Error('O lado deve corresponder à articulação prescrita.');
    // Declara ou atualiza os dados usados por este trecho: const plano = e.plano ?? 'livre';
    const plano = e.plano ?? 'livre';
    // Controla este caminho condicional: if (!['livre', 'frontal', 'lateral', 'transversal'].includes(plano)) throw new Error('Plano de análise in
    if (!['livre', 'frontal', 'lateral', 'transversal'].includes(plano)) throw new Error('Plano de análise inválido.');
    // Declara ou atualiza os dados usados por este trecho: const compensacoes = e.compensacoes ?? ([13, 14].includes(numeroArticulacao) ? ['tronco', 'ombro_elevado'
    const compensacoes = e.compensacoes ?? ([13, 14].includes(numeroArticulacao) ? ['tronco', 'ombro_elevado'] : []);
    // Controla este caminho condicional: if (!Array.isArray(compensacoes) || compensacoes.some(r => !REGRAS_VISAO.includes(r))) throw new Error('H
    if (!Array.isArray(compensacoes) || compensacoes.some(r => !REGRAS_VISAO.includes(r))) throw new Error('Há uma regra de compensação não suportada.');
    // Declara ou atualiza os dados usados por este trecho: const enquadramento = e.enquadramento ?? 'articulacao';
    const enquadramento = e.enquadramento ?? 'articulacao';
    // Controla este caminho condicional: if (!['corpo_inteiro', 'articulacao'].includes(enquadramento)) throw new Error('Enquadramento inválido.')
    if (!['corpo_inteiro', 'articulacao'].includes(enquadramento)) throw new Error('Enquadramento inválido.');
    // Declara ou atualiza os dados usados por este trecho: const modoAngulo = e.modo_angulo ?? 'auto';
    const modoAngulo = e.modo_angulo ?? 'auto';
    // Controla este caminho condicional: if (!['auto', '2d', '3d'].includes(modoAngulo)) throw new Error('Modo de ângulo inválido.');
    if (!['auto', '2d', '3d'].includes(modoAngulo)) throw new Error('Modo de ângulo inválido.');
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: nome: e.nome || 'Exercício', exercicioId: String(e.id_exercicio ?? e.id ?? ''),
        nome: e.nome || 'Exercício', exercicioId: String(e.id_exercicio ?? e.id ?? ''),
        // Continua a instrução iniciada nas linhas anteriores: numeroArticulacao, ...pontos, lado, plano, compensacoes, enquadramento, modoAngulo,
        numeroArticulacao, ...pontos, lado, plano, compensacoes, enquadramento, modoAngulo,
        // Continua a instrução iniciada nas linhas anteriores: posicaoEsperada: normalizarPosicao(e.posicao_corporal ?? e.posicao ?? e.postura),
        posicaoEsperada: normalizarPosicao(e.posicao_corporal ?? e.posicao ?? e.postura),
        // Continua a instrução iniciada nas linhas anteriores: anguloInicial, anguloFinal, tolerancia, totalSeries, repeticoesPorSerie, tempoMinimo, tempoMaximo,
        anguloInicial, anguloFinal, tolerancia, totalSeries, repeticoesPorSerie, tempoMinimo, tempoMaximo,
        // Continua a instrução iniciada nas linhas anteriores: visibilidadeMinima: numero(e.visibilidade_minima, 0.6, 'Confiança mínima', 0.5, 0.95),
        visibilidadeMinima: numero(e.visibilidade_minima, 0.6, 'Confiança mínima', 0.5, 0.95),
        // Continua a instrução iniciada nas linhas anteriores: confirmacaoMs: numero(e.confirmacao_ms, 200, 'Confirmação em ms', 100, 2000),
        confirmacaoMs: numero(e.confirmacao_ms, 200, 'Confirmação em ms', 100, 2000),
        // Continua a instrução iniciada nas linhas anteriores: permanenciaMs: numero(e.permanencia_ms, 200, 'Permanência em ms', 100, 10000),
        permanenciaMs: numero(e.permanencia_ms, 200, 'Permanência em ms', 100, 10000),
        // Continua a instrução iniciada nas linhas anteriores: compensacaoMs: numero(e.compensacao_ms, 500, 'Confirmação de postura em ms', 200, 3000),
        compensacaoMs: numero(e.compensacao_ms, 500, 'Confirmação de postura em ms', 200, 3000),
        // Continua a instrução iniciada nas linhas anteriores: amplitudeMinima: numero(e.amplitude_minima, Math.min(20, Math.abs(anguloInicial - anguloFinal)), 'Amplitude mí
        amplitudeMinima: numero(e.amplitude_minima, Math.min(20, Math.abs(anguloInicial - anguloFinal)), 'Amplitude mínima', 5, Math.abs(anguloInicial - anguloFinal)),
        // Continua a instrução iniciada nas linhas anteriores: velocidadeMinima: e.velocidade_minima == null ? null : numero(e.velocidade_minima, null, 'Velocidade mínima',
        velocidadeMinima: e.velocidade_minima == null ? null : numero(e.velocidade_minima, null, 'Velocidade mínima', 0, 1000),
        // Continua a instrução iniciada nas linhas anteriores: velocidadeMaxima: e.velocidade_maxima == null ? null : numero(e.velocidade_maxima, null, 'Velocidade máxima',
        velocidadeMaxima: e.velocidade_maxima == null ? null : numero(e.velocidade_maxima, null, 'Velocidade máxima', 1, 1000),
        // Continua a instrução iniciada nas linhas anteriores: modeloClassificador: e.modeloClassificador ?? null,
        modeloClassificador: e.modeloClassificador ?? null,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function validarConfiguracaoVisao(exercicio) {
export function validarConfiguracaoVisao(exercicio) {
    // Organiza o tratamento de erros neste trecho: try { prepararConfiguracao(exercicio); return { disponivel: true, motivo: '' }; }
    try { prepararConfiguracao(exercicio); return { disponivel: true, motivo: '' }; }
    // Organiza o tratamento de erros neste trecho: catch (erro) { return { disponivel: false, motivo: erro.message }; }
    catch (erro) { return { disponivel: false, motivo: erro.message }; }
// Fecha a estrutura aberta nas linhas anteriores.
}
