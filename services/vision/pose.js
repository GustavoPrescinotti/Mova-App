// Exporta a declaração ou valor indicado para uso em outros módulos: export const PONTOS_ANGULO = {
export const PONTOS_ANGULO = {
    // Continua a instrução iniciada nas linhas anteriores: 11: [23, 13],
    11: [23, 13],
    // Continua a instrução iniciada nas linhas anteriores: 12: [24, 14],
    12: [24, 14],
    // Continua a instrução iniciada nas linhas anteriores: 13: [11, 15],
    13: [11, 15],
    // Continua a instrução iniciada nas linhas anteriores: 14: [12, 16],
    14: [12, 16],
    // Continua a instrução iniciada nas linhas anteriores: 23: [11, 25],
    23: [11, 25],
    // Continua a instrução iniciada nas linhas anteriores: 24: [12, 26],
    24: [12, 26],
    // Continua a instrução iniciada nas linhas anteriores: 25: [23, 27],
    25: [23, 27],
    // Continua a instrução iniciada nas linhas anteriores: 26: [24, 28],
    26: [24, 28],
    // Continua a instrução iniciada nas linhas anteriores: 27: [25, 31],
    27: [25, 31],
    // Continua a instrução iniciada nas linhas anteriores: 28: [26, 32],
    28: [26, 32],
// Fecha a estrutura aberta nas linhas anteriores.
};

// Exporta a declaração ou valor indicado para uso em outros módulos: export const NOMES_ARTICULACOES = {
export const NOMES_ARTICULACOES = {
    // Continua a instrução iniciada nas linhas anteriores: 11: 'Ombro esquerdo',
    11: 'Ombro esquerdo',
    // Continua a instrução iniciada nas linhas anteriores: 12: 'Ombro direito',
    12: 'Ombro direito',
    // Continua a instrução iniciada nas linhas anteriores: 13: 'Cotovelo esquerdo',
    13: 'Cotovelo esquerdo',
    // Continua a instrução iniciada nas linhas anteriores: 14: 'Cotovelo direito',
    14: 'Cotovelo direito',
    // Continua a instrução iniciada nas linhas anteriores: 23: 'Quadril esquerdo',
    23: 'Quadril esquerdo',
    // Continua a instrução iniciada nas linhas anteriores: 24: 'Quadril direito',
    24: 'Quadril direito',
    // Continua a instrução iniciada nas linhas anteriores: 25: 'Joelho esquerdo',
    25: 'Joelho esquerdo',
    // Continua a instrução iniciada nas linhas anteriores: 26: 'Joelho direito',
    26: 'Joelho direito',
    // Continua a instrução iniciada nas linhas anteriores: 27: 'Tornozelo esquerdo',
    27: 'Tornozelo esquerdo',
    // Continua a instrução iniciada nas linhas anteriores: 28: 'Tornozelo direito',
    28: 'Tornozelo direito',
// Fecha a estrutura aberta nas linhas anteriores.
};

// Declara ou atualiza os dados usados por este trecho: const ARTICULACOES_POR_NOME = Object.entries(NOMES_ARTICULACOES).reduce(
const ARTICULACOES_POR_NOME = Object.entries(NOMES_ARTICULACOES).reduce(
    // Abre ou continua uma estrutura de dados ou chamada: (resultado, [numero, nome]) => ({
    (resultado, [numero, nome]) => ({
        // Continua a instrução iniciada nas linhas anteriores: ...resultado,
        ...resultado,
        // Abre ou continua uma estrutura de dados ou chamada: [normalizarTexto(nome)]: Number(numero),
        [normalizarTexto(nome)]: Number(numero),
    // Fecha a estrutura aberta nas linhas anteriores.
    }),
    // Abre ou continua uma estrutura de dados ou chamada: {},
    {},
// Fecha a estrutura aberta nas linhas anteriores.
);

// Define uma função para agrupar este comportamento: function normalizarTexto(valor) {
function normalizarTexto(valor) {
    // Devolve o resultado desta função: return String(valor ?? '')
    return String(valor ?? '')
        // Continua a instrução iniciada nas linhas anteriores: .normalize('NFD')
        .normalize('NFD')
        // Continua a instrução iniciada nas linhas anteriores: .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\u0300-\u036f]/g, '')
        // Continua a instrução iniciada nas linhas anteriores: .trim()
        .trim()
        // Continua a instrução iniciada nas linhas anteriores: .toLowerCase();
        .toLowerCase();
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function obterNumeroArticulacao(exercicio) {
export function obterNumeroArticulacao(exercicio) {
    // Declara ou atualiza os dados usados por este trecho: const candidatos = [
    const candidatos = [
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.numero_articulacao,
        exercicio?.numero_articulacao,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.numero_ponto,
        exercicio?.numero_ponto,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.numero,
        exercicio?.numero,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.articulacao_numero,
        exercicio?.articulacao_numero,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.ponto_observacao,
        exercicio?.ponto_observacao,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.ponto?.numero,
        exercicio?.ponto?.numero,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.articulacao?.numero,
        exercicio?.articulacao?.numero,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.articulacao?.numero_articulacao,
        exercicio?.articulacao?.numero_articulacao,
        // Continua a instrução iniciada nas linhas anteriores: exercicio?.articulacao,
        exercicio?.articulacao,
    // Fecha a estrutura aberta nas linhas anteriores.
    ];

    // Repete este bloco conforme a condição indicada: for (const candidato of candidatos) {
    for (const candidato of candidatos) {
        // Declara ou atualiza os dados usados por este trecho: const numero = Number(candidato);
        const numero = Number(candidato);
        // Controla este caminho condicional: if (PONTOS_ANGULO[numero]) return numero;
        if (PONTOS_ANGULO[numero]) return numero;

        // Declara ou atualiza os dados usados por este trecho: const peloNome = ARTICULACOES_POR_NOME[normalizarTexto(candidato)];
        const peloNome = ARTICULACOES_POR_NOME[normalizarTexto(candidato)];
        // Controla este caminho condicional: if (peloNome) return peloNome;
        if (peloNome) return peloNome;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return null;
    return null;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function obterPontosAngulo(numeroArticulacao) {
export function obterPontosAngulo(numeroArticulacao) {
    // Declara ou atualiza os dados usados por este trecho: const numero = Number(numeroArticulacao);
    const numero = Number(numeroArticulacao);
    // Declara ou atualiza os dados usados por este trecho: const pontos = PONTOS_ANGULO[numero];
    const pontos = PONTOS_ANGULO[numero];

    // Controla este caminho condicional: if (!pontos) return null;
    if (!pontos) return null;

    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: pontoA: pontos[0],
        pontoA: pontos[0],
        // Continua a instrução iniciada nas linhas anteriores: pontoB: numero,
        pontoB: numero,
        // Continua a instrução iniciada nas linhas anteriores: pontoC: pontos[1],
        pontoC: pontos[1],
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}
