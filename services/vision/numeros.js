// Accept the angle formatting shown by the exercise form without discarding
// decimal separators, signs or a valid zero. An optional tolerance suffix is
// presentation only; the first value remains the configured angle.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function numeroAngular(valor, padrao = null) {
export function numeroAngular(valor, padrao = null) {
    // Controla este caminho condicional: if (typeof valor === 'number') return Number.isFinite(valor) ? valor : padrao;
    if (typeof valor === 'number') return Number.isFinite(valor) ? valor : padrao;
    // Controla este caminho condicional: if (valor == null) return padrao;
    if (valor == null) return padrao;
    // Declara ou atualiza os dados usados por este trecho: const texto = String(valor).trim().replace(/^±\s* /, '').replace(/−/g, '-');
    const texto = String(valor).trim().replace(/^±\s*/, '').replace(/−/g, '-');
    // Declara ou atualiza os dados usados por este trecho: const partes = texto.match(/^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*°?(?:\s*±\s*\d+(?:[.,]\d+)?\s*°?)?$/);
    const partes = texto.match(/^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*°?(?:\s*±\s*\d+(?:[.,]\d+)?\s*°?)?$/);
    // Controla este caminho condicional: if (!partes) return padrao;
    if (!partes) return padrao;
    // Declara ou atualiza os dados usados por este trecho: const numero = Number(partes[1].replace(',', '.'));
    const numero = Number(partes[1].replace(',', '.'));
    // Devolve o resultado desta função: return Number.isFinite(numero) ? numero : padrao;
    return Number.isFinite(numero) ? numero : padrao;
// Fecha a estrutura aberta nas linhas anteriores.
}
