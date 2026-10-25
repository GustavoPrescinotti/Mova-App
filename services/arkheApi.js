// Define o endereço base do servidor bancário Arkhé, buscando do ambiente ou aplicando o endereço padrão.
// Declara ou atualiza os dados usados por este trecho: const ARKHE_BASE_URL =
const ARKHE_BASE_URL =
    // Continua a instrução iniciada nas linhas anteriores: process.env.EXPO_PUBLIC_ARKHE_BASE_URL ||
    process.env.EXPO_PUBLIC_ARKHE_BASE_URL ||
    // Continua a instrução iniciada nas linhas anteriores: 'https://arkhe-backend.zbbquj.easypanel.host';
    'https://arkhe-backend.zbbquj.easypanel.host';
// Identificador público único da integração autorizada da conta PJ Mova no Arkhé Bank.
// Declara ou atualiza os dados usados por este trecho: const ARKHE_CLIENT_ID =
const ARKHE_CLIENT_ID =
    // Continua a instrução iniciada nas linhas anteriores: process.env.EXPO_PUBLIC_ARKHE_CLIENT_ID ||
    process.env.EXPO_PUBLIC_ARKHE_CLIENT_ID ||
    // Continua a instrução iniciada nas linhas anteriores: '5348dc4257844428884579c153175267';
    '5348dc4257844428884579c153175267';
// Chave secreta de autenticação de servidor para servidor da integração Arkhé.
// Declara ou atualiza os dados usados por este trecho: const ARKHE_CLIENT_SECRET =
const ARKHE_CLIENT_SECRET =
    // Continua a instrução iniciada nas linhas anteriores: process.env.EXPO_PUBLIC_ARKHE_CLIENT_SECRET ||
    process.env.EXPO_PUBLIC_ARKHE_CLIENT_SECRET ||
    // Continua a instrução iniciada nas linhas anteriores: 'fdde4ef1bb4741dbaa8c1befdfbfbe0a';
    'fdde4ef1bb4741dbaa8c1befdfbfbe0a';

// Monta os cabeçalhos HTTP obrigatórios de segurança exigidos pela API do banco Arkhé.
// Define uma função para agrupar este comportamento: function getArkheHeaders() {
function getArkheHeaders() {
    // Retorna os headers com formato JSON e as credenciais nos cabeçalhos X-Client-ID e X-Client-Secret.
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: Accept: 'application/json',
        Accept: 'application/json',
        // Continua a instrução iniciada nas linhas anteriores: 'Content-Type': 'application/json',
        'Content-Type': 'application/json',
        // Continua a instrução iniciada nas linhas anteriores: 'X-Client-ID': ARKHE_CLIENT_ID,
        'X-Client-ID': ARKHE_CLIENT_ID,
        // Continua a instrução iniciada nas linhas anteriores: 'X-Client-Secret': ARKHE_CLIENT_SECRET,
        'X-Client-Secret': ARKHE_CLIENT_SECRET,
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Calcula um intervalo padrão de datas retroativo de 60 dias para alimentar extratos e resumos financeiros.
// Define uma função para agrupar este comportamento: function getDefaultDateRange() {
function getDefaultDateRange() {
    // Obtém a data e hora de hoje.
    // Declara ou atualiza os dados usados por este trecho: const today = new Date();
    const today = new Date();
    // Clona a data de hoje para calcular a data inicial no passado.
    // Declara ou atualiza os dados usados por este trecho: const past = new Date(today);
    const past = new Date(today);
    // Subtrai 60 dias da data atual.
    // Continua a instrução iniciada nas linhas anteriores: past.setDate(past.getDate() - 60);
    past.setDate(past.getDate() - 60);

    // Função utilitária para adicionar zero à esquerda em dias e meses menores que 10.
    // Declara ou atualiza os dados usados por este trecho: const pad = (n) => String(n).padStart(2, '0');
    const pad = (n) => String(n).padStart(2, '0');
    // Formata o objeto Date no padrão aceito pela API: YYYY-MM-DD.
    // Declara ou atualiza os dados usados por este trecho: const format = (d) =>
    const format = (d) =>
        // Continua a instrução iniciada nas linhas anteriores: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

    // Retorna as duas datas formatadas como strings.
    // Devolve o resultado desta função: return {
    return {
        // Continua a instrução iniciada nas linhas anteriores: dataInicio: format(past),
        dataInicio: format(past),
        // Continua a instrução iniciada nas linhas anteriores: dataFim: format(today),
        dataFim: format(today),
    // Fecha a estrutura aberta nas linhas anteriores.
    };
// Fecha a estrutura aberta nas linhas anteriores.
}

// Analisa a resposta HTTP do banco Arkhé, tratando erros amigavelmente ou retornando os dados decodificados.
// Define uma função para agrupar este comportamento: async function handleResponse(response) {
async function handleResponse(response) {
    // Tenta decodificar o corpo JSON da resposta ou retorna objeto vazio caso falhe.
    // Declara ou atualiza os dados usados por este trecho: const data = await response.json().catch(() => ({}));
    const data = await response.json().catch(() => ({}));

    // Se o código de status HTTP indicar erro (não for 2xx), levanta uma exceção com o detalhe.
    // Controla este caminho condicional: if (!response.ok) {
    if (!response.ok) {
        // Busca a descrição do erro em diferentes nós retornados pela API bancária.
        // Declara ou atualiza os dados usados por este trecho: const errorMsg =
        const errorMsg =
            // Continua a instrução iniciada nas linhas anteriores: data?.mensagem?.descricao ||
            data?.mensagem?.descricao ||
            // Continua a instrução iniciada nas linhas anteriores: data?.mensagem ||
            data?.mensagem ||
            // Continua a instrução iniciada nas linhas anteriores: data?.erro ||
            data?.erro ||
            // Continua a instrução iniciada nas linhas anteriores: `Erro na API Arkhé (HTTP ${response.status})`;
            `Erro na API Arkhé (HTTP ${response.status})`;
        // Dispara o erro contendo a mensagem identificada.
        // Sinaliza uma falha lançando este erro: throw new Error(errorMsg);
        throw new Error(errorMsg);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Retorna o objeto de dados já convertido.
    // Devolve o resultado desta função: return data;
    return data;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Consulta os dados cadastrais da conta bancária vinculada à integração (número da conta, agência e banco).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getArkheConta() {
export async function getArkheConta() {
    // Constrói a URL completa para o endpoint de dados da conta.
    // Declara ou atualiza os dados usados por este trecho: const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/conta`;
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/conta`;
    // Dispara a requisição GET com os cabeçalhos de autenticação.
    // Declara ou atualiza os dados usados por este trecho: const response = await fetch(url, {
    const response = await fetch(url, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
        // Continua a instrução iniciada nas linhas anteriores: headers: getArkheHeaders(),
        headers: getArkheHeaders(),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Processa a resposta bancária e retorna os dados.
    // Devolve o resultado desta função: return handleResponse(response);
    return handleResponse(response);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Consulta o saldo disponível atualizado em tempo real na conta bancária Arkhé.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getArkheSaldo() {
export async function getArkheSaldo() {
    // Constrói a URL do endpoint de saldo.
    // Declara ou atualiza os dados usados por este trecho: const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/saldo`;
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/saldo`;
    // Dispara a requisição GET autenticada.
    // Declara ou atualiza os dados usados por este trecho: const response = await fetch(url, {
    const response = await fetch(url, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
        // Continua a instrução iniciada nas linhas anteriores: headers: getArkheHeaders(),
        headers: getArkheHeaders(),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Retorna os dados do saldo formatados.
    // Devolve o resultado desta função: return handleResponse(response);
    return handleResponse(response);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Consulta as movimentações bancárias (extrato de entradas e saídas via Pix e outros canais).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getArkheMovimentacoes(dataInicio, dataFim) {
export async function getArkheMovimentacoes(dataInicio, dataFim) {
    // Obtém o intervalo padrão de 60 dias caso nenhuma data seja explicitada.
    // Declara ou atualiza os dados usados por este trecho: const range = getDefaultDateRange();
    const range = getDefaultDateRange();
    // Aplica a data inicial informada ou a padrão retroativa.
    // Declara ou atualiza os dados usados por este trecho: const inicio = dataInicio || range.dataInicio;
    const inicio = dataInicio || range.dataInicio;
    // Aplica a data final informada ou o dia de hoje.
    // Declara ou atualiza os dados usados por este trecho: const fim = dataFim || range.dataFim;
    const fim = dataFim || range.dataFim;

    // Constrói a query string com os parâmetros de data_inicio e data_fim.
    // Declara ou atualiza os dados usados por este trecho: const query = new URLSearchParams({
    const query = new URLSearchParams({
        // Continua a instrução iniciada nas linhas anteriores: data_inicio: inicio,
        data_inicio: inicio,
        // Continua a instrução iniciada nas linhas anteriores: data_fim: fim,
        data_fim: fim,
    // Continua a instrução iniciada nas linhas anteriores: }).toString();
    }).toString();

    // Concatena a rota com a query string montada.
    // Declara ou atualiza os dados usados por este trecho: const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/movimentacoes?${query}`;
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/movimentacoes?${query}`;
    // Dispara a requisição GET com autenticação do cliente.
    // Declara ou atualiza os dados usados por este trecho: const response = await fetch(url, {
    const response = await fetch(url, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
        // Continua a instrução iniciada nas linhas anteriores: headers: getArkheHeaders(),
        headers: getArkheHeaders(),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Retorna a lista de movimentações bancárias.
    // Devolve o resultado desta função: return handleResponse(response);
    return handleResponse(response);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Consulta o resumo financeiro consolidado do período (total de receitas, despesas e saldo líquido).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getArkheResumoFinanceiro(dataInicio, dataFim) {
export async function getArkheResumoFinanceiro(dataInicio, dataFim) {
    // Obtém o período padrão de análise.
    // Declara ou atualiza os dados usados por este trecho: const range = getDefaultDateRange();
    const range = getDefaultDateRange();
    // Determina a data de início da apuração.
    // Declara ou atualiza os dados usados por este trecho: const inicio = dataInicio || range.dataInicio;
    const inicio = dataInicio || range.dataInicio;
    // Determina a data final da apuração.
    // Declara ou atualiza os dados usados por este trecho: const fim = dataFim || range.dataFim;
    const fim = dataFim || range.dataFim;

    // Serializa os filtros de data na URL.
    // Declara ou atualiza os dados usados por este trecho: const query = new URLSearchParams({
    const query = new URLSearchParams({
        // Continua a instrução iniciada nas linhas anteriores: data_inicio: inicio,
        data_inicio: inicio,
        // Continua a instrução iniciada nas linhas anteriores: data_fim: fim,
        data_fim: fim,
    // Continua a instrução iniciada nas linhas anteriores: }).toString();
    }).toString();

    // Monta o endpoint com os filtros.
    // Declara ou atualiza os dados usados por este trecho: const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/resumo-financeiro?${query}`;
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/resumo-financeiro?${query}`;
    // Executa a chamada GET.
    // Declara ou atualiza os dados usados por este trecho: const response = await fetch(url, {
    const response = await fetch(url, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
        // Continua a instrução iniciada nas linhas anteriores: headers: getArkheHeaders(),
        headers: getArkheHeaders(),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Devolve as métricas consolidadas.
    // Devolve o resultado desta função: return handleResponse(response);
    return handleResponse(response);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cria uma cobrança Pix instantânea com código de pagamento (Copia e Cola) no banco Arkhé.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function criarCobrancaPixArkhe(valor) {
export async function criarCobrancaPixArkhe(valor) {
    // Constrói a rota de criação de cobranças Pix.
    // Declara ou atualiza os dados usados por este trecho: const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix`;
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix`;
    // Dispara a requisição POST enviando o valor em formato JSON.
    // Declara ou atualiza os dados usados por este trecho: const response = await fetch(url, {
    const response = await fetch(url, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: headers: getArkheHeaders(),
        headers: getArkheHeaders(),
        // Continua a instrução iniciada nas linhas anteriores: body: JSON.stringify({ valor: Number(valor) }),
        body: JSON.stringify({ valor: Number(valor) }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Retorna os dados da cobrança criada com o identificador e o código Pix.
    // Devolve o resultado desta função: return handleResponse(response);
    return handleResponse(response);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Consulta o status de liquidação de uma cobrança Pix no banco Arkhé (0 = pendente, 1 = pago).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function consultarCobrancaPixArkhe(idCobranca) {
export async function consultarCobrancaPixArkhe(idCobranca) {
    // Monta a rota incluindo o ID da cobrança escapado na URL.
    // Declara ou atualiza os dados usados por este trecho: const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix/${encodeURIComponent(idCobranca)}
    const url = `${ARKHE_BASE_URL.replace(/\/+$/, '')}/api/v1/cobrancas/pix/${encodeURIComponent(idCobranca)}`;
    // Dispara a requisição GET de verificação.
    // Declara ou atualiza os dados usados por este trecho: const response = await fetch(url, {
    const response = await fetch(url, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
        // Continua a instrução iniciada nas linhas anteriores: headers: getArkheHeaders(),
        headers: getArkheHeaders(),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Retorna o status atualizado do pagamento.
    // Devolve o resultado desta função: return handleResponse(response);
    return handleResponse(response);
// Fecha a estrutura aberta nas linhas anteriores.
}
