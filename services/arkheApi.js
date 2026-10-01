const ARKHE_BASE_URL =
    process.env.EXPO_PUBLIC_ARKHE_BASE_URL ||
    'https://arkhe-backend.zbbquj.easypanel.host';
const ARKHE_CLIENT_ID =
    process.env.EXPO_PUBLIC_ARKHE_CLIENT_ID ||
    '5348dc4257844428884579c153175267';
const ARKHE_CLIENT_SECRET =
    process.env.EXPO_PUBLIC_ARKHE_CLIENT_SECRET ||
    'fdde4ef1bb4741dbaa8c1befdfbfbe0a';

function getArkheHeaders() {
    return {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Client-ID': ARKHE_CLIENT_ID,
        'X-Client-Secret': ARKHE_CLIENT_SECRET,
    };
}

function getDefaultDateRange() {
    const today = new Date();
    const past = new Date(today);
    past.setDate(past.getDate() - 60);

    const pad = (n) => String(n).padStart(2, '0');
    const format = (d) =>
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

    return {
        dataInicio: format(past),
        dataFim: format(today),
    };
}

async function handleResponse(response) {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const errorMsg =
            data?.mensagem?.descricao ||
            data?.mensagem ||
            data?.erro ||
            `Erro na API Arkhé (HTTP ${response.status})`;
        throw new Error(errorMsg);
    }

    return data;
}

/**
 * Consulta os dados da conta bancária vinculada à integração no Arkhé.
 */
export async function getArkheConta() {
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/conta`;
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    return handleResponse(response);
}

/**
 * Consulta o saldo atual da conta bancária no Arkhé.
 */
export async function getArkheSaldo() {
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/saldo`;
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    return handleResponse(response);
}

/**
 * Consulta as movimentações/extrato da conta bancária no Arkhé.
 * Caso as datas não sejam informadas, consulta os últimos 60 dias para garantir histórico recente.
 * @param {string} [dataInicio] Formato YYYY-MM-DD
 * @param {string} [dataFim] Formato YYYY-MM-DD
 */
export async function getArkheMovimentacoes(dataInicio, dataFim) {
    const range = getDefaultDateRange();
    const inicio = dataInicio || range.dataInicio;
    const fim = dataFim || range.dataFim;

    const query = new URLSearchParams({
        data_inicio: inicio,
        data_fim: fim,
    }).toString();

    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/movimentacoes?${query}`;
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    return handleResponse(response);
}

/**
 * Consulta o resumo financeiro (receitas, despesas e saldo do período) no Arkhé.
 * @param {string} [dataInicio] Formato YYYY-MM-DD
 * @param {string} [dataFim] Formato YYYY-MM-DD
 */
export async function getArkheResumoFinanceiro(dataInicio, dataFim) {
    const range = getDefaultDateRange();
    const inicio = dataInicio || range.dataInicio;
    const fim = dataFim || range.dataFim;

    const query = new URLSearchParams({
        data_inicio: inicio,
        data_fim: fim,
    }).toString();

    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/resumo-financeiro?${query}`;
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    return handleResponse(response);
}

/**
 * Cria uma cobrança Pix imediata no banco Arkhé.
 * @param {number} valor Valor da cobrança (ex: 150.0)
 * @returns {Promise<{ codigo_pagamento: string, id_cobranca: number, status: number, valor: string }>}
 */
export async function criarCobrancaPixArkhe(valor) {
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix`;
    const response = await fetch(url, {
        method: 'POST',
        headers: getArkheHeaders(),
        body: JSON.stringify({ valor: Number(valor) }),
    });
    return handleResponse(response);
}

/**
 * Consulta o status de uma cobrança Pix no banco Arkhé (0 = pendente, 1 = pago).
 * @param {string|number} idCobranca ID da cobrança
 */
export async function consultarCobrancaPixArkhe(idCobranca) {
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix/${encodeURIComponent(idCobranca)}`;
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    return handleResponse(response);
}
