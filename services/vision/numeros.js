// Accept the angle formatting shown by the exercise form without discarding
// decimal separators, signs or a valid zero. An optional tolerance suffix is
// presentation only; the first value remains the configured angle.
export function numeroAngular(valor, padrao = null) {
    if (typeof valor === 'number') return Number.isFinite(valor) ? valor : padrao;
    if (valor == null) return padrao;
    const texto = String(valor).trim().replace(/^±\s*/, '').replace(/−/g, '-');
    const partes = texto.match(/^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*°?(?:\s*±\s*\d+(?:[.,]\d+)?\s*°?)?$/);
    if (!partes) return padrao;
    const numero = Number(partes[1].replace(',', '.'));
    return Number.isFinite(numero) ? numero : padrao;
}
