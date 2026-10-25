// A native picker/share sheet can temporarily move Android to the background.
// This guard only recognizes an operation explicitly started by the current login.
// Declara ou atualiza os dados usados por este trecho: const LIMITE_MS = 60_000;
const LIMITE_MS = 60_000;
// Declara ou atualiza os dados usados por este trecho: const RETORNO_MS = 1500;
const RETORNO_MS = 1500;
// Declara ou atualiza os dados usados por este trecho: let atividade = null;
let atividade = null;

// Exporta a declaração ou valor indicado para uso em outros módulos: export async function executarAtividadeNativa(tokenAtual, operacao) {
export async function executarAtividadeNativa(tokenAtual, operacao) {
    // Controla este caminho condicional: if (!tokenAtual) return operacao();
    if (!tokenAtual) return operacao();
    // Declara ou atualiza os dados usados por este trecho: const marcador = {};
    const marcador = {};
    // Atribui o valor calculado a partir desta expressão: atividade = { marcador, token: tokenAtual, expiraEm: Date.now() + LIMITE_MS, finalizadaEm: null };
    atividade = { marcador, token: tokenAtual, expiraEm: Date.now() + LIMITE_MS, finalizadaEm: null };
    // Organiza o tratamento de erros neste trecho: try { return await operacao(); }
    try { return await operacao(); }
    // Organiza o tratamento de erros neste trecho: finally {
    finally {
        // Controla este caminho condicional: if (atividade?.marcador === marcador) atividade.finalizadaEm = Date.now();
        if (atividade?.marcador === marcador) atividade.finalizadaEm = Date.now();
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function atividadeNativaAutorizada(tokenAtual, agora = Date.now()) {
export function atividadeNativaAutorizada(tokenAtual, agora = Date.now()) {
    // Controla este caminho condicional: if (!atividade || !tokenAtual || tokenAtual !== atividade.token || agora > atividade.expiraEm
    if (!atividade || !tokenAtual || tokenAtual !== atividade.token || agora > atividade.expiraEm
        // Continua a instrução iniciada nas linhas anteriores: || (atividade.finalizadaEm !== null && agora - atividade.finalizadaEm > RETORNO_MS)) {
        || (atividade.finalizadaEm !== null && agora - atividade.finalizadaEm > RETORNO_MS)) {
        // Controla este caminho condicional: if (atividade && agora > atividade.expiraEm) atividade = null;
        if (atividade && agora > atividade.expiraEm) atividade = null;
        // Devolve o resultado desta função: return false;
        return false;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Devolve o resultado desta função: return true;
    return true;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function limparAtividadeNativa() {
export function limparAtividadeNativa() {
    // Atribui o valor calculado a partir desta expressão: atividade = null;
    atividade = null;
// Fecha a estrutura aberta nas linhas anteriores.
}
