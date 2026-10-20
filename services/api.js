// Obtém a URL base da API a partir das variáveis de ambiente e remove qualquer barra final para padronização.
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');

// Converte caminhos de arquivos retornados pelo backend em URLs que o componente
// Image do React Native consegue abrir. O backend pode retornar tanto uma URL
// absoluta quanto algo como /uploads/perfil.jpg.
export function resolveApiAssetUrl(value) {
    if (!value || typeof value !== 'string') {
        return value || null;
    }

    if (/^(data:|https?:|file:|content:)/i.test(value)) {
        return value;
    }

    return `${API_URL}/${value.replace(/^\/+/, '')}`;
}
// Define o tempo limite máximo de espera para qualquer requisição HTTP (15 segundos).
const REQUEST_TIMEOUT_MS = 15000;

// Classe personalizada de erro para padronizar as falhas da API com mensagem, status HTTP e corpo da resposta.
export class ApiError extends Error {
    // Construtor que recebe a mensagem de erro amigável, o código de status HTTP e os dados retornados.
    constructor(message, status = 0, data = null) {
        // Invoca o construtor base da classe Error do JavaScript.
        super(message);
        // Define o nome da classe de erro para facilitar a identificação em blocos catch.
        this.name = 'ApiError';
        // Guarda o código numérico de status HTTP (ex: 400, 401, 404, 500).
        this.status = status;
        // Armazena os detalhes adicionais ou objeto JSON retornado pelo backend.
        this.data = data;
    }
}

// Extrai de forma inteligente a mensagem de erro retornada pelo backend em diferentes formatos possíveis.
function getErrorMessage(data, fallbackMessage) {
    // Verifica se a resposta contém o campo direto 'mensagem' como string.
    if (typeof data?.mensagem === 'string') {
        return data.mensagem;
    }

    // Verifica se a mensagem está aninhada dentro de um objeto (ex: { mensagem: { descricao: '...' } }).
    if (typeof data?.mensagem?.descricao === 'string') {
        return data.mensagem.descricao;
    }

    // Verifica se a mensagem de erro veio no campo alternativo 'erro'.
    if (typeof data?.erro === 'string') {
        return data.erro;
    }

    // Caso nenhum formato seja reconhecido, utiliza a mensagem padrão de contingência.
    return fallbackMessage;
}

// Função utilitária central para executar requisições HTTP seguras contra o backend do Mova.
export async function apiRequest(path, options = {}) {
    // Garante que a variável de ambiente com o endereço do servidor está configurada.
    if (!API_URL) {
        throw new ApiError('A URL da API não foi configurada.');
    }

    // Cria um controlador de cancelamento para implementar timeout automático nas requisições.
    const controller = new AbortController();
    // Identifica com segurança se o corpo da requisição é FormData em qualquer ambiente (Web ou React Native).
    const isFormData =
        (typeof FormData !== 'undefined' && options.body instanceof FormData) ||
        Boolean(options.body?._parts) ||
        options.body?.constructor?.name === 'FormData' ||
        Boolean(options.body && typeof options.body.append === 'function');

    // Permite timeout específico para arquivos grandes; uploads comuns continuam com 45s.
    const { timeoutMs, ...requestOptions } = options;
    const effectiveTimeoutMs = timeoutMs || (isFormData ? 45000 : REQUEST_TIMEOUT_MS);
    // Agenda o cancelamento da requisição após o tempo limite estipulado.
    const timeout = setTimeout(() => controller.abort(), effectiveTimeoutMs);

    try {
        // Executa a chamada HTTP utilizando o fetch nativo.
        const response = await fetch(`${API_URL}${path}`, {
            // Propaga as opções customizadas (method, body, etc.).
            ...requestOptions,
            // Configura os cabeçalhos HTTP necessários.
            headers: {
                // Solicita retorno em formato JSON.
                Accept: 'application/json',
                // Define o Content-Type como JSON apenas se não for envio de arquivo multipart/form-data.
                ...(!isFormData && { 'Content-Type': 'application/json' }),
                // Mescla com cabeçalhos adicionais passados pelo chamador (ex: Authorization).
                ...options.headers,
            },
            // Vincula o sinal de cancelamento por timeout.
            signal: controller.signal,
        });

        // Tenta interpretar o corpo da resposta como JSON de forma segura.
        const data = await response.json().catch(() => null);

        // Se o status HTTP não for de sucesso (status fora da faixa 200-299), dispara um ApiError.
        if (!response.ok) {
            throw new ApiError(
                getErrorMessage(data, `Não foi possível concluir a solicitação (${response.status}).`),
                response.status,
                data,
            );
        }

        // Retorna os dados processados com sucesso.
        return data;
    } catch (error) {
        // Se já for uma instância de ApiError, apenas repassa o erro para a camada superior.
        if (error instanceof ApiError) {
            throw error;
        }

        // Se o erro foi causado pelo estouro do tempo limite (timeout).
        if (error.name === 'AbortError') {
            throw new ApiError('A API demorou muito para responder. Tente novamente.');
        }

        // Registra o erro no console para diagnóstico e repassa mensagem amigável com detalhe.
        console.error('[API Error]', path, error);

        // Trata falhas gerais de conectividade ou rede indisponível.
        throw new ApiError(
            error?.message
                ? `Erro de conexão com o servidor: ${error.message}`
                : 'Não foi possível conectar ao servidor. Verifique a rede e se o backend está em execução.',
        );
    } finally {
        // Limpa o temporizador agendado para liberar recursos de memória.
        clearTimeout(timeout);
    }
}
