// Define o endereço base do servidor bancário Arkhé, buscando do ambiente ou aplicando o endereço padrão.
const ARKHE_BASE_URL =
    process.env.EXPO_PUBLIC_ARKHE_BASE_URL ||
    'https://arkhe-backend.zbbquj.easypanel.host';
// Identificador público único da integração autorizada da conta PJ Mova no Arkhé Bank.
const ARKHE_CLIENT_ID =
    process.env.EXPO_PUBLIC_ARKHE_CLIENT_ID ||
    '5348dc4257844428884579c153175267';
// Chave secreta de autenticação de servidor para servidor da integração Arkhé.
const ARKHE_CLIENT_SECRET =
    process.env.EXPO_PUBLIC_ARKHE_CLIENT_SECRET ||
    'fdde4ef1bb4741dbaa8c1befdfbfbe0a';

// Monta os cabeçalhos HTTP obrigatórios de segurança exigidos pela API do banco Arkhé.
function getArkheHeaders() {
    // Retorna os headers com formato JSON e as credenciais nos cabeçalhos X-Client-ID e X-Client-Secret.
    return {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Client-ID': ARKHE_CLIENT_ID,
        'X-Client-Secret': ARKHE_CLIENT_SECRET,
    };
}

// Calcula um intervalo padrão de datas retroativo de 60 dias para alimentar extratos e resumos financeiros.
function getDefaultDateRange() {
    // Obtém a data e hora de hoje.
    const today = new Date();
    // Clona a data de hoje para calcular a data inicial no passado.
    const past = new Date(today);
    // Subtrai 60 dias da data atual.
    past.setDate(past.getDate() - 60);

    // Função utilitária para adicionar zero à esquerda em dias e meses menores que 10.
    const pad = (n) => String(n).padStart(2, '0');
    // Formata o objeto Date no padrão aceito pela API: YYYY-MM-DD.
    const format = (d) =>
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

    // Retorna as duas datas formatadas como strings.
    return {
        dataInicio: format(past),
        dataFim: format(today),
    };
}

// Analisa a resposta HTTP do banco Arkhé, tratando erros amigavelmente ou retornando os dados decodificados.
async function handleResponse(response) {
    // Tenta decodificar o corpo JSON da resposta ou retorna objeto vazio caso falhe.
    const data = await response.json().catch(() => ({}));

    // Se o código de status HTTP indicar erro (não for 2xx), levanta uma exceção com o detalhe.
    if (!response.ok) {
        // Busca a descrição do erro em diferentes nós retornados pela API bancária.
        const errorMsg =
            data?.mensagem?.descricao ||
            data?.mensagem ||
            data?.erro ||
            `Erro na API Arkhé (HTTP ${response.status})`;
        // Dispara o erro contendo a mensagem identificada.
        throw new Error(errorMsg);
    }

    // Retorna o objeto de dados já convertido.
    return data;
}

// Consulta os dados cadastrais da conta bancária vinculada à integração (número da conta, agência e banco).
export async function getArkheConta() {
    // Constrói a URL completa para o endpoint de dados da conta.
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/conta`;
    // Dispara a requisição GET com os cabeçalhos de autenticação.
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    // Processa a resposta bancária e retorna os dados.
    return handleResponse(response);
}

// Consulta o saldo disponível atualizado em tempo real na conta bancária Arkhé.
export async function getArkheSaldo() {
    // Constrói a URL do endpoint de saldo.
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/saldo`;
    // Dispara a requisição GET autenticada.
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    // Retorna os dados do saldo formatados.
    return handleResponse(response);
}

// Consulta as movimentações bancárias (extrato de entradas e saídas via Pix e outros canais).
export async function getArkheMovimentacoes(dataInicio, dataFim) {
    // Obtém o intervalo padrão de 60 dias caso nenhuma data seja explicitada.
    const range = getDefaultDateRange();
    // Aplica a data inicial informada ou a padrão retroativa.
    const inicio = dataInicio || range.dataInicio;
    // Aplica a data final informada ou o dia de hoje.
    const fim = dataFim || range.dataFim;

    // Constrói a query string com os parâmetros de data_inicio e data_fim.
    const query = new URLSearchParams({
        data_inicio: inicio,
        data_fim: fim,
    }).toString();

    // Concatena a rota com a query string montada.
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/movimentacoes?${query}`;
    // Dispara a requisição GET com autenticação do cliente.
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    // Retorna a lista de movimentações bancárias.
    return handleResponse(response);
}

// Consulta o resumo financeiro consolidado do período (total de receitas, despesas e saldo líquido).
export async function getArkheResumoFinanceiro(dataInicio, dataFim) {
    // Obtém o período padrão de análise.
    const range = getDefaultDateRange();
    // Determina a data de início da apuração.
    const inicio = dataInicio || range.dataInicio;
    // Determina a data final da apuração.
    const fim = dataFim || range.dataFim;

    // Serializa os filtros de data na URL.
    const query = new URLSearchParams({
        data_inicio: inicio,
        data_fim: fim,
    }).toString();

    // Monta o endpoint com os filtros.
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/resumo-financeiro?${query}`;
    // Executa a chamada GET.
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    // Devolve as métricas consolidadas.
    return handleResponse(response);
}

// Cria uma cobrança Pix instantânea com código de pagamento (Copia e Cola) no banco Arkhé.
export async function criarCobrancaPixArkhe(valor) {
    // Constrói a rota de criação de cobranças Pix.
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix`;
    // Dispara a requisição POST enviando o valor em formato JSON.
    const response = await fetch(url, {
        method: 'POST',
        headers: getArkheHeaders(),
        body: JSON.stringify({ valor: Number(valor) }),
    });
    // Retorna os dados da cobrança criada com o identificador e o código Pix.
    return handleResponse(response);
}

// Consulta o status de liquidação de uma cobrança Pix no banco Arkhé (0 = pendente, 1 = pago).
export async function consultarCobrancaPixArkhe(idCobranca) {
    // Monta a rota incluindo o ID da cobrança escapado na URL.
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix/${encodeURIComponent(idCobranca)}`;
    // Dispara a requisição GET de verificação.
    const response = await fetch(url, {
        method: 'GET',
        headers: getArkheHeaders(),
    });
    // Retorna o status atualizado do pagamento.
    return handleResponse(response);
}
