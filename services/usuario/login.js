// Importa o cliente de requisições base e a classe de erro customizada.
import { apiRequest, ApiError } from '../api';
// Importa o utilitário que armazena a sessão e tokens no AsyncStorage do dispositivo.
import { getDeviceMetadata, saveSession } from './usuarioStorage';

// Realiza a autenticação de usuário através de CPF e senha no backend do Mova.
export async function login(cpf, password) {
    const device = await getDeviceMetadata();
    // Executa a requisição POST na rota de login enviando CPF limpo e senha.
    const response = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({
            // Remove pontuações e traços do CPF, enviando apenas os 11 dígitos numéricos.
            cpf: cpf.replace(/\D/g, ''),
            // Senha informada pelo usuário.
            senha: password,
        }),
        headers: {
            'X-Device-Id': device.deviceId,
            'X-Device-Name': device.deviceName,
            'X-Device-Platform': device.platform,
        },
    });

    // Valida se a resposta retornada pela API contém o token de acesso JWT.
    if (!response?.access_token) {
        throw new ApiError('O servidor não retornou uma sessão válida.');
    }

    // Persiste os dados de sessão no armazenamento local para manter o usuário conectado.
    await saveSession(response, device);
    // Retorna a resposta completa contendo token, perfil e dados básicos.
    return response;
}
