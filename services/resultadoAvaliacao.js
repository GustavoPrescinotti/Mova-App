// Exporta a declaração ou valor indicado para uso em outros módulos: export const CAMPOS_AVALIACAO = [
export const CAMPOS_AVALIACAO = [
    // Abre ou continua uma estrutura de dados ou chamada: ['dor', 'Dor'],
    ['dor', 'Dor'],
    // Abre ou continua uma estrutura de dados ou chamada: ['desconforto', 'Desconforto'],
    ['desconforto', 'Desconforto'],
    // Abre ou continua uma estrutura de dados ou chamada: ['dificuldade', 'Dificuldade'],
    ['dificuldade', 'Dificuldade'],
// Fecha a estrutura aberta nas linhas anteriores.
];

// Exporta a declaração ou valor indicado para uso em outros módulos: export function compararAvaliacao(antes, depois) {
export function compararAvaliacao(antes, depois) {
    // Devolve o resultado desta função: return CAMPOS_AVALIACAO.map(([campo, rotulo]) => {
    return CAMPOS_AVALIACAO.map(([campo, rotulo]) => {
        // Declara ou atualiza os dados usados por este trecho: const valorAntes = Number(antes?.[campo]);
        const valorAntes = Number(antes?.[campo]);
        // Declara ou atualiza os dados usados por este trecho: const valorDepois = Number(depois?.[campo]);
        const valorDepois = Number(depois?.[campo]);
        // Declara ou atualiza os dados usados por este trecho: const diferenca = valorAntes - valorDepois;
        const diferenca = valorAntes - valorDepois;
        // Declara ou atualiza os dados usados por este trecho: const estado = diferenca > 0 ? 'melhorou' : diferenca < 0 ? 'piorou' : 'igual';
        const estado = diferenca > 0 ? 'melhorou' : diferenca < 0 ? 'piorou' : 'igual';

        // Devolve o resultado desta função: return {
        return {
            // Continua a instrução iniciada nas linhas anteriores: campo,
            campo,
            // Continua a instrução iniciada nas linhas anteriores: rotulo,
            rotulo,
            // Continua a instrução iniciada nas linhas anteriores: antes: valorAntes,
            antes: valorAntes,
            // Continua a instrução iniciada nas linhas anteriores: depois: valorDepois,
            depois: valorDepois,
            // Continua a instrução iniciada nas linhas anteriores: diferenca,
            diferenca,
            // Continua a instrução iniciada nas linhas anteriores: estado,
            estado,
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function resumirDor(antes, depois) {
export function resumirDor(antes, depois) {
    // Declara ou atualiza os dados usados por este trecho: const comparacaoDor = compararAvaliacao(antes, depois)
    const comparacaoDor = compararAvaliacao(antes, depois)
        // Continua a instrução iniciada nas linhas anteriores: .find((comparacao) => comparacao.campo === 'dor');
        .find((comparacao) => comparacao.campo === 'dor');

    // Controla este caminho condicional: if (comparacaoDor.diferenca > 0) {
    if (comparacaoDor.diferenca > 0) {
        // Devolve o resultado desta função: return `Sua dor melhorou ${comparacaoDor.diferenca} ponto${comparacaoDor.diferenca === 1 ? '' : 's'}.`;
        return `Sua dor melhorou ${comparacaoDor.diferenca} ponto${comparacaoDor.diferenca === 1 ? '' : 's'}.`;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (comparacaoDor.diferenca < 0) {
    if (comparacaoDor.diferenca < 0) {
        // Declara ou atualiza os dados usados por este trecho: const aumento = Math.abs(comparacaoDor.diferenca);
        const aumento = Math.abs(comparacaoDor.diferenca);
        // Devolve o resultado desta função: return `Sua dor aumentou ${aumento} ponto${aumento === 1 ? '' : 's'}.`;
        return `Sua dor aumentou ${aumento} ponto${aumento === 1 ? '' : 's'}.`;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return 'Sua dor permaneceu igual após o exercício.';
    return 'Sua dor permaneceu igual após o exercício.';
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function calcularQualidadeExecucao(corretas, incorretas) {
export function calcularQualidadeExecucao(corretas, incorretas) {
    // Declara ou atualiza os dados usados por este trecho: const repeticoesCorretas = Number(corretas);
    const repeticoesCorretas = Number(corretas);
    // Declara ou atualiza os dados usados por este trecho: const repeticoesIncorretas = Number(incorretas);
    const repeticoesIncorretas = Number(incorretas);

    // Controla este caminho condicional: if (
    if (
        // Continua a instrução iniciada nas linhas anteriores: !Number.isFinite(repeticoesCorretas)
        !Number.isFinite(repeticoesCorretas)
        // Continua a instrução iniciada nas linhas anteriores: || !Number.isFinite(repeticoesIncorretas)
        || !Number.isFinite(repeticoesIncorretas)
        // Continua a instrução iniciada nas linhas anteriores: || repeticoesCorretas < 0
        || repeticoesCorretas < 0
        // Continua a instrução iniciada nas linhas anteriores: || repeticoesIncorretas < 0
        || repeticoesIncorretas < 0
    // Continua a instrução iniciada nas linhas anteriores: ) {
    ) {
        // Devolve o resultado desta função: return { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' };
        return { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const totalTentativas = repeticoesCorretas + repeticoesIncorretas;
    const totalTentativas = repeticoesCorretas + repeticoesIncorretas;
    // Controla este caminho condicional: if (totalTentativas === 0) {
    if (totalTentativas === 0) {
        // Devolve o resultado desta função: return { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' };
        return { percentual: null, qualidade: 'Não avaliada', nivel: 'nao_avaliada' };
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Declara ou atualiza os dados usados por este trecho: const percentual = Math.round((repeticoesCorretas / totalTentativas) * 100);
    const percentual = Math.round((repeticoesCorretas / totalTentativas) * 100);
    // Controla este caminho condicional: if (percentual >= 90) return { percentual, qualidade: 'Excelente', nivel: 'excelente' };
    if (percentual >= 90) return { percentual, qualidade: 'Excelente', nivel: 'excelente' };
    // Controla este caminho condicional: if (percentual >= 75) return { percentual, qualidade: 'Boa', nivel: 'boa' };
    if (percentual >= 75) return { percentual, qualidade: 'Boa', nivel: 'boa' };
    // Controla este caminho condicional: if (percentual >= 60) return { percentual, qualidade: 'Regular', nivel: 'regular' };
    if (percentual >= 60) return { percentual, qualidade: 'Regular', nivel: 'regular' };
    // Devolve o resultado desta função: return { percentual, qualidade: 'Precisa melhorar', nivel: 'precisa_melhorar' };
    return { percentual, qualidade: 'Precisa melhorar', nivel: 'precisa_melhorar' };
// Fecha a estrutura aberta nas linhas anteriores.
}
