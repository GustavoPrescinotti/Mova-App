// Importa o cliente de requisições base e a classe de erro customizada.
// Importa os módulos ou valores indicados: import { apiRequest, ApiError } from '../api';
import { apiRequest, ApiError } from '../api';
// Importa o utilitário que armazena a sessão e tokens no AsyncStorage do dispositivo.
// Importa os módulos ou valores indicados: import { getDeviceMetadata, saveSession } from './usuarioStorage';
import { getDeviceMetadata, saveSession } from './usuarioStorage';
import { sincronizarOfertasDeVaga } from '../ofertasDeVaga';

// Realiza a autenticação de usuário através de CPF e senha no backend do Mova.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function login(cpf, password) {
export async function login(cpf, password) {
    // Declara ou atualiza os dados usados por este trecho: const device = await getDeviceMetadata();
    const device = await getDeviceMetadata();
    // Executa a requisição POST na rota de login enviando CPF limpo e senha.
    // Declara ou atualiza os dados usados por este trecho: const response = await apiRequest('/login', {
    const response = await apiRequest('/login', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: JSON.stringify({
        body: JSON.stringify({
            // Remove pontuações e traços do CPF, enviando apenas os 11 dígitos numéricos.
            // Continua a instrução iniciada nas linhas anteriores: cpf: cpf.replace(/\D/g, ''),
            cpf: cpf.replace(/\D/g, ''),
            // Senha informada pelo usuário.
            // Continua a instrução iniciada nas linhas anteriores: senha: password,
            senha: password,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
        // Continua a instrução iniciada nas linhas anteriores: headers: {
        headers: {
            // Continua a instrução iniciada nas linhas anteriores: 'X-Device-Id': device.deviceId,
            'X-Device-Id': device.deviceId,
            // Continua a instrução iniciada nas linhas anteriores: 'X-Device-Name': device.deviceName,
            'X-Device-Name': device.deviceName,
            // Continua a instrução iniciada nas linhas anteriores: 'X-Device-Platform': device.platform,
            'X-Device-Platform': device.platform,
        // Fecha a estrutura aberta nas linhas anteriores.
        },
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Valida se a resposta retornada pela API contém o token de acesso JWT.
    // Controla este caminho condicional: if (!response?.access_token) {
    if (!response?.access_token) {
        // Sinaliza uma falha lançando este erro: throw new ApiError('O servidor não retornou uma sessão válida.');
        throw new ApiError('O servidor não retornou uma sessão válida.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Persiste os dados de sessão no armazenamento local para manter o usuário conectado.
    // Aguarda a conclusão da operação assíncrona: await saveSession(response, device);
    await saveSession(response, device);
    if (Number(response.tipo_perfil) === 0) {
        sincronizarOfertasDeVaga().catch((erro) =>
            console.warn('[Lista de espera] Falha ao consultar ofertas:', erro.message));
    }
    // Retorna a resposta completa contendo token, perfil e dados básicos.
    // Devolve o resultado desta função: return response;
    return response;
// Fecha a estrutura aberta nas linhas anteriores.
}
