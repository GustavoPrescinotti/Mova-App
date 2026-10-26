// Obtém a URL base da API a partir das variáveis de ambiente e remove qualquer barra final para padronização.
// Exporta a declaração ou valor indicado para uso em outros módulos: export const API_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');

// Converte caminhos de arquivos retornados pelo backend em URLs que o componente
// Image do React Native consegue abrir. O backend pode retornar tanto uma URL
// absoluta quanto algo como /uploads/perfil.jpg.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function resolveApiAssetUrl(value) {
export function resolveApiAssetUrl(value) {
    // Controla este caminho condicional: if (!value || typeof value !== 'string') {
    if (!value || typeof value !== 'string') {
        // Devolve o resultado desta função: return value || null;
        return value || null;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Controla este caminho condicional: if (/^(data:|https?:|file:|content:)/i.test(value)) {
    if (/^(data:|https?:|file:|content:)/i.test(value)) {
        // Devolve o resultado desta função: return value;
        return value;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return `${API_URL}/${value.replace(/^\/+/, '')}`;
    return `${API_URL}/${value.replace(/^\/+/, '')}`;
// Fecha a estrutura aberta nas linhas anteriores.
}
// Define o tempo limite máximo de espera para qualquer requisição HTTP (15 segundos).
// Declara ou atualiza os dados usados por este trecho: const REQUEST_TIMEOUT_MS = 15000;
const REQUEST_TIMEOUT_MS = 15000;

// Classe personalizada de erro para padronizar as falhas da API com mensagem, status HTTP e corpo da resposta.
// Exporta a declaração ou valor indicado para uso em outros módulos: export class ApiError extends Error {
export class ApiError extends Error {
    // Construtor que recebe a mensagem de erro amigável, o código de status HTTP e os dados retornados.
    // Continua a instrução iniciada nas linhas anteriores: constructor(message, status = 0, data = null) {
    constructor(message, status = 0, data = null) {
        // Invoca o construtor base da classe Error do JavaScript.
        // Continua a instrução iniciada nas linhas anteriores: super(message);
        super(message);
        // Define o nome da classe de erro para facilitar a identificação em blocos catch.
        // Atribui o valor calculado a partir desta expressão: this.name = 'ApiError';
        this.name = 'ApiError';
        // Guarda o código numérico de status HTTP (ex: 400, 401, 404, 500).
        // Atribui o valor calculado a partir desta expressão: this.status = status;
        this.status = status;
        // Armazena os detalhes adicionais ou objeto JSON retornado pelo backend.
        // Atribui o valor calculado a partir desta expressão: this.data = data;
        this.data = data;
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}

// Extrai de forma inteligente a mensagem de erro retornada pelo backend em diferentes formatos possíveis.
// Define uma função para agrupar este comportamento: function getErrorMessage(data, fallbackMessage) {
function getErrorMessage(data, fallbackMessage) {
    // As rotas novas do backend adotam `message`/`error`, enquanto as mais
    // antigas usam `mensagem`/`erro`. Aceitar os dois formatos faz a API
    // informar a causa real em vez de ocultá-la atrás do status HTTP.
    if (typeof data?.message === 'string') {
        return data.message;
    }

    if (typeof data?.message?.description === 'string') {
        return data.message.description;
    }

    if (typeof data?.error === 'string') {
        return data.error;
    }

    if (typeof data?.error?.message === 'string') {
        return data.error.message;
    }

    // Verifica se a resposta contém o campo direto 'mensagem' como string.
    // Controla este caminho condicional: if (typeof data?.mensagem === 'string') {
    if (typeof data?.mensagem === 'string') {
        // Devolve o resultado desta função: return data.mensagem;
        return data.mensagem;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Verifica se a mensagem está aninhada dentro de um objeto (ex: { mensagem: { descricao: '...' } }).
    // Controla este caminho condicional: if (typeof data?.mensagem?.descricao === 'string') {
    if (typeof data?.mensagem?.descricao === 'string') {
        // Devolve o resultado desta função: return data.mensagem.descricao;
        return data.mensagem.descricao;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Verifica se a mensagem de erro veio no campo alternativo 'erro'.
    // Controla este caminho condicional: if (typeof data?.erro === 'string') {
    if (typeof data?.erro === 'string') {
        // Devolve o resultado desta função: return data.erro;
        return data.erro;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Caso nenhum formato seja reconhecido, utiliza a mensagem padrão de contingência.
    // Devolve o resultado desta função: return fallbackMessage;
    return fallbackMessage;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Função utilitária central para executar requisições HTTP seguras contra o backend do Mova.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function apiRequest(path, options = {}) {
export async function apiRequest(path, options = {}) {
    // Garante que a variável de ambiente com o endereço do servidor está configurada.
    // Controla este caminho condicional: if (!API_URL) {
    if (!API_URL) {
        // Sinaliza uma falha lançando este erro: throw new ApiError('A URL da API não foi configurada.');
        throw new ApiError('A URL da API não foi configurada.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Cria um controlador de cancelamento para implementar timeout automático nas requisições.
    // Declara ou atualiza os dados usados por este trecho: const controller = new AbortController();
    const controller = new AbortController();
    // Identifica com segurança se o corpo da requisição é FormData em qualquer ambiente (Web ou React Native).
    // Declara ou atualiza os dados usados por este trecho: const isFormData =
    const isFormData =
        // Abre ou continua uma estrutura de dados ou chamada: (typeof FormData !== 'undefined' && options.body instanceof FormData) ||
        (typeof FormData !== 'undefined' && options.body instanceof FormData) ||
        // Continua a instrução iniciada nas linhas anteriores: Boolean(options.body?._parts) ||
        Boolean(options.body?._parts) ||
        // Continua a instrução iniciada nas linhas anteriores: options.body?.constructor?.name === 'FormData' ||
        options.body?.constructor?.name === 'FormData' ||
        // Continua a instrução iniciada nas linhas anteriores: Boolean(options.body && typeof options.body.append === 'function');
        Boolean(options.body && typeof options.body.append === 'function');

    // Permite timeout específico para arquivos grandes; uploads comuns continuam com 45s.
    // Declara ou atualiza os dados usados por este trecho: const { timeoutMs, ...requestOptions } = options;
    const { timeoutMs, ...requestOptions } = options;
    // Declara ou atualiza os dados usados por este trecho: const effectiveTimeoutMs = timeoutMs || (isFormData ? 45000 : REQUEST_TIMEOUT_MS);
    const effectiveTimeoutMs = timeoutMs || (isFormData ? 45000 : REQUEST_TIMEOUT_MS);
    // Agenda o cancelamento da requisição após o tempo limite estipulado.
    // Declara ou atualiza os dados usados por este trecho: const timeout = setTimeout(() => controller.abort(), effectiveTimeoutMs);
    const timeout = setTimeout(() => controller.abort(), effectiveTimeoutMs);

    // Organiza o tratamento de erros neste trecho: try {
    try {
        // Executa a chamada HTTP utilizando o fetch nativo.
        // Declara ou atualiza os dados usados por este trecho: const response = await fetch(`${API_URL}${path}`, {
        const response = await fetch(`${API_URL}${path}`, {
            // Propaga as opções customizadas (method, body, etc.).
            // Continua a instrução iniciada nas linhas anteriores: ...requestOptions,
            ...requestOptions,
            // Configura os cabeçalhos HTTP necessários.
            // Continua a instrução iniciada nas linhas anteriores: headers: {
            headers: {
                // Solicita retorno em formato JSON.
                // Continua a instrução iniciada nas linhas anteriores: Accept: 'application/json',
                Accept: 'application/json',
                // Define o Content-Type como JSON apenas se não for envio de arquivo multipart/form-data.
                // Continua a instrução iniciada nas linhas anteriores: ...(!isFormData && { 'Content-Type': 'application/json' }),
                ...(!isFormData && { 'Content-Type': 'application/json' }),
                // Mescla com cabeçalhos adicionais passados pelo chamador (ex: Authorization).
                // Continua a instrução iniciada nas linhas anteriores: ...options.headers,
                ...options.headers,
            // Fecha a estrutura aberta nas linhas anteriores.
            },
            // Vincula o sinal de cancelamento por timeout.
            // Continua a instrução iniciada nas linhas anteriores: signal: controller.signal,
            signal: controller.signal,
        // Fecha a estrutura aberta nas linhas anteriores.
        });

        // Tenta interpretar o corpo da resposta como JSON de forma segura.
        // Declara ou atualiza os dados usados por este trecho: const data = await response.json().catch(() => null);
        const data = await response.json().catch(() => null);

        // Se o status HTTP não for de sucesso (status fora da faixa 200-299), dispara um ApiError.
        // Controla este caminho condicional: if (!response.ok) {
        if (!response.ok) {
            // Sinaliza uma falha lançando este erro: throw new ApiError(
            throw new ApiError(
                // Continua a instrução iniciada nas linhas anteriores: getErrorMessage(data, `Não foi possível concluir a solicitação (${response.status}).`),
                getErrorMessage(data, `Não foi possível concluir a solicitação (${response.status}).`),
                // Continua a instrução iniciada nas linhas anteriores: response.status,
                response.status,
                // Continua a instrução iniciada nas linhas anteriores: data,
                data,
            // Fecha a estrutura aberta nas linhas anteriores.
            );
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Retorna os dados processados com sucesso.
        // Devolve o resultado desta função: return data;
        return data;
    // Continua a instrução iniciada nas linhas anteriores: } catch (error) {
    } catch (error) {
        // Se já for uma instância de ApiError, apenas repassa o erro para a camada superior.
        // Controla este caminho condicional: if (error instanceof ApiError) {
        if (error instanceof ApiError) {
            // Sinaliza uma falha lançando este erro: throw error;
            throw error;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Se o erro foi causado pelo estouro do tempo limite (timeout).
        // Controla este caminho condicional: if (error.name === 'AbortError') {
        if (error.name === 'AbortError') {
            // Sinaliza uma falha lançando este erro: throw new ApiError('A API demorou muito para responder. Tente novamente.');
            throw new ApiError('A API demorou muito para responder. Tente novamente.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Registra o erro no console para diagnóstico e repassa mensagem amigável com detalhe.
        // Continua a instrução iniciada nas linhas anteriores: console.error('[API Error]', path, error);
        console.error('[API Error]', path, error);

        // Trata falhas gerais de conectividade ou rede indisponível.
        // Sinaliza uma falha lançando este erro: throw new ApiError(
        throw new ApiError(
            // Continua a instrução iniciada nas linhas anteriores: error?.message
            error?.message
                // Continua a instrução iniciada nas linhas anteriores: ? `Erro de conexão com o servidor: ${error.message}`
                ? `Erro de conexão com o servidor: ${error.message}`
                // Continua a instrução iniciada nas linhas anteriores: : 'Não foi possível conectar ao servidor. Verifique a rede e se o backend está em execução.',
                : 'Não foi possível conectar ao servidor. Verifique a rede e se o backend está em execução.',
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Continua a instrução iniciada nas linhas anteriores: } finally {
    } finally {
        // Limpa o temporizador agendado para liberar recursos de memória.
        // Continua a instrução iniciada nas linhas anteriores: clearTimeout(timeout);
        clearTimeout(timeout);
    // Fecha a estrutura aberta nas linhas anteriores.
    }
// Fecha a estrutura aberta nas linhas anteriores.
}
