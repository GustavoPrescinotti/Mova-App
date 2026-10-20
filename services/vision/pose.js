export const PONTOS_ANGULO = {
    11: [23, 13],
    12: [24, 14],
    13: [11, 15],
    14: [12, 16],
    23: [11, 25],
    24: [12, 26],
    25: [23, 27],
    26: [24, 28],
    27: [25, 31],
    28: [26, 32],
};

export const NOMES_ARTICULACOES = {
    11: 'Ombro esquerdo',
    12: 'Ombro direito',
    13: 'Cotovelo esquerdo',
    14: 'Cotovelo direito',
    23: 'Quadril esquerdo',
    24: 'Quadril direito',
    25: 'Joelho esquerdo',
    26: 'Joelho direito',
    27: 'Tornozelo esquerdo',
    28: 'Tornozelo direito',
};

const ARTICULACOES_POR_NOME = Object.entries(NOMES_ARTICULACOES).reduce(
    (resultado, [numero, nome]) => ({
        ...resultado,
        [normalizarTexto(nome)]: Number(numero),
    }),
    {},
);

function normalizarTexto(valor) {
    return String(valor ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();
}

export function obterNumeroArticulacao(exercicio) {
    const candidatos = [
        exercicio?.numero_articulacao,
        exercicio?.numero_ponto,
        exercicio?.numero,
        exercicio?.articulacao_numero,
        exercicio?.ponto_observacao,
        exercicio?.ponto?.numero,
        exercicio?.articulacao?.numero,
        exercicio?.articulacao?.numero_articulacao,
        exercicio?.articulacao,
    ];

    for (const candidato of candidatos) {
        const numero = Number(candidato);
        if (PONTOS_ANGULO[numero]) return numero;

        const peloNome = ARTICULACOES_POR_NOME[normalizarTexto(candidato)];
        if (peloNome) return peloNome;
    }

    return null;
}

export function obterPontosAngulo(numeroArticulacao) {
    const numero = Number(numeroArticulacao);
    const pontos = PONTOS_ANGULO[numero];

    if (!pontos) return null;

    return {
        pontoA: pontos[0],
        pontoB: numero,
        pontoC: pontos[1],
    };
}
