const API_URL = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');
const REQUEST_TIMEOUT_MS = 15000;

export class ApiError extends Error {
    constructor(message, status = 0, data = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
    }
}

function getErrorMessage(data, fallbackMessage) {
    if (typeof data?.mensagem === 'string') {
        return data.mensagem;
    }

    if (typeof data?.mensagem?.descricao === 'string') {
        return data.mensagem.descricao;
    }

    if (typeof data?.erro === 'string') {
        return data.erro;
    }

    return fallbackMessage;
}

export async function apiRequest(path, options = {}) {
    if (!API_URL) {
        throw new ApiError('A URL da API não foi configurada.');
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

    try {
        const response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: {
                Accept: 'application/json',
                ...(!isFormData && { 'Content-Type': 'application/json' }),
                ...options.headers,
            },
            signal: controller.signal,
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            throw new ApiError(
                getErrorMessage(data, `Não foi possível concluir a solicitação (${response.status}).`),
                response.status,
                data,
            );
        }

        return data;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        if (error.name === 'AbortError') {
            throw new ApiError('A API demorou muito para responder. Tente novamente.');
        }

        throw new ApiError(
            'Não foi possível conectar ao servidor. Verifique a rede e se o backend está em execução.',
        );
    } finally {
        clearTimeout(timeout);
    }
}
