export const CAMPOS_AVALIACAO = [
    ['dor', 'Dor'],
    ['desconforto', 'Desconforto'],
    ['dificuldade', 'Dificuldade'],
];

export function compararAvaliacao(antes, depois) {
    return CAMPOS_AVALIACAO.map(([campo, rotulo]) => {
        const valorAntes = Number(antes?.[campo]);
        const valorDepois = Number(depois?.[campo]);
        const diferenca = valorAntes - valorDepois;
        const estado = diferenca > 0 ? 'melhorou' : diferenca < 0 ? 'piorou' : 'igual';

        return {
            campo,
            rotulo,
            antes: valorAntes,
            depois: valorDepois,
            diferenca,
            estado,
        };
    });
}

export function resumirDor(antes, depois) {
    const comparacaoDor = compararAvaliacao(antes, depois)
        .find((comparacao) => comparacao.campo === 'dor');

    if (comparacaoDor.diferenca > 0) {
        return `Sua dor melhorou ${comparacaoDor.diferenca} ponto${comparacaoDor.diferenca === 1 ? '' : 's'}.`;
    }
    if (comparacaoDor.diferenca < 0) {
        const aumento = Math.abs(comparacaoDor.diferenca);
        return `Sua dor aumentou ${aumento} ponto${aumento === 1 ? '' : 's'}.`;
    }
    return 'Sua dor permaneceu igual após o exercício.';
}

export function calcularQualidadeExecucao(corretas, incorretas) {
    const repeticoesCorretas = Number(corretas);
    const repeticoesIncorretas = Number(incorretas);

    if (
        !Number.isFinite(repeticoesCorretas)
        || !Number.isFinite(repeticoesIncorretas)
        || repeticoesCorretas < 0
        || repeticoesIncorretas < 0
    ) {
        return { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' };
    }

    const totalTentativas = repeticoesCorretas + repeticoesIncorretas;
    if (totalTentativas === 0) {
        return { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' };
    }

    const percentual = Math.round((repeticoesCorretas / totalTentativas) * 100);
    if (percentual >= 90) return { percentual, qualidade: 'Excelente', nivel: 'excelente' };
    if (percentual >= 75) return { percentual, qualidade: 'Boa', nivel: 'boa' };
    if (percentual >= 60) return { percentual, qualidade: 'Regular', nivel: 'regular' };
    return { percentual, qualidade: 'Precisa melhorar', nivel: 'precisa_melhorar' };
}
