// A native picker/share sheet can temporarily move Android to the background.
// This guard only recognizes an operation explicitly started by the current login.
const LIMITE_MS = 60_000;
const RETORNO_MS = 1500;
let atividade = null;

export async function executarAtividadeNativa(tokenAtual, operacao) {
    if (!tokenAtual) return operacao();
    const marcador = {};
    atividade = { marcador, token: tokenAtual, expiraEm: Date.now() + LIMITE_MS, finalizadaEm: null };
    try { return await operacao(); }
    finally {
        if (atividade?.marcador === marcador) atividade.finalizadaEm = Date.now();
    }
}

export function atividadeNativaAutorizada(tokenAtual, agora = Date.now()) {
    if (!atividade || !tokenAtual || tokenAtual !== atividade.token || agora > atividade.expiraEm
        || (atividade.finalizadaEm !== null && agora - atividade.finalizadaEm > RETORNO_MS)) {
        if (atividade && agora > atividade.expiraEm) atividade = null;
        return false;
    }
    return true;
}

export function limparAtividadeNativa() {
    atividade = null;
}
