// Importa a classe de erro customizada e o utilitário de requisições base.
// Importa os módulos ou valores indicados: import { ApiError, apiRequest, resolveApiAssetUrl } from '../api';
import { ApiError, apiRequest, resolveApiAssetUrl } from '../api';
// Importa os módulos ou valores indicados: import { authenticatedRequest } from '../authenticatedApi';
import { authenticatedRequest } from '../authenticatedApi';
// Importa utilitários para leitura, atualização e persistência de sessão do usuário.
// Importa os módulos ou valores indicados: import { getDeviceMetadata, getSession, saveSession, updateSessionUser } from './usuarioStorage';
import { getDeviceMetadata, getSession, saveSession, updateSessionUser } from './usuarioStorage';

// Garante que o usuário possua uma sessão válida e ativa antes de executar operações de perfil.
// Define uma função para agrupar este comportamento: async function requireSession() {
async function requireSession() {
    // Busca a sessão persistida no aparelho.
    // Declara ou atualiza os dados usados por este trecho: const session = await getSession();
    const session = await getSession();

    // Se o identificador de usuário ou o token JWT estiverem ausentes, rejeita com 401.
    // Controla este caminho condicional: if (!session?.user?.id || !session?.accessToken) {
    if (!session?.user?.id || !session?.accessToken) {
        // Sinaliza uma falha lançando este erro: throw new ApiError('Sua sessão expirou. Entre novamente para continuar.', 401);
        throw new ApiError('Sua sessão expirou. Entre novamente para continuar.', 401);
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Retorna a sessão válida.
    // Devolve o resultado desta função: return session;
    return session;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Consulta os dados completos do perfil do usuário autenticado no backend.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getUserProfile() {
export async function getUserProfile() {
    // Valida a sessão ativa.
    // Declara ou atualiza os dados usados por este trecho: const session = await requireSession();
    const session = await requireSession();

    // Dispara requisição GET na rota de edição com o ID do usuário.
    // Declara ou atualiza os dados usados por este trecho: const profile = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
    const profile = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Controla este caminho condicional: if (profile?.foto_perfil) {
    if (profile?.foto_perfil) {
        // Devolve o resultado desta função: return { ...profile, foto_perfil: resolveApiAssetUrl(profile.foto_perfil) };
        return { ...profile, foto_perfil: resolveApiAssetUrl(profile.foto_perfil) };
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return profile;
    return profile;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Atualiza informações de cadastro do usuário, incluindo dados textuais e upload da foto de perfil.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function updateUserProfile({ name, email, cpf, crefito, photo }) {
export async function updateUserProfile({ name, email, cpf, crefito, photo }) {
    // Valida a sessão ativa.
    // Declara ou atualiza os dados usados por este trecho: const session = await requireSession();
    const session = await requireSession();
    // Instancia um objeto FormData para permitir upload de arquivos multipart e campos de texto.
    // Declara ou atualiza os dados usados por este trecho: const formData = new FormData();
    const formData = new FormData();

    // Anexa o nome sem espaços extras nas pontas.
    // Continua a instrução iniciada nas linhas anteriores: formData.append('nome', name.trim());
    formData.append('nome', name.trim());
    // Anexa o e-mail em minúsculas e sem espaços.
    // Continua a instrução iniciada nas linhas anteriores: formData.append('email', email.trim().toLowerCase());
    formData.append('email', email.trim().toLowerCase());
    // Anexa o CPF apenas com dígitos numéricos.
    // Continua a instrução iniciada nas linhas anteriores: formData.append('cpf', cpf.replace(/\D/g, ''));
    formData.append('cpf', cpf.replace(/\D/g, ''));

    // Caso o usuário seja fisioterapeuta e tenha informado o CREFITO, adiciona ao formulário.
    // Controla este caminho condicional: if (crefito) {
    if (crefito) {
        // Continua a instrução iniciada nas linhas anteriores: formData.append('crefito', crefito.trim());
        formData.append('crefito', crefito.trim());
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Caso uma nova foto de perfil tenha sido selecionada, anexa os dados de forma segura.
    // Controla este caminho condicional: if (photo) {
    if (photo) {
        // O backend possui suporte nativo ao campo foto_base64. No celular,
        // esse caminho evita converter a URI local para Blob e elimina a cópia
        // extra alertada pelo React Native.
        // Controla este caminho condicional: if (photo.base64) {
        if (photo.base64) {
            // Continua a instrução iniciada nas linhas anteriores: formData.append('foto_base64', photo.base64);
            formData.append('foto_base64', photo.base64);
        // Continua a instrução iniciada nas linhas anteriores: } else if (typeof File !== 'undefined' && photo.file instanceof File) {
        } else if (typeof File !== 'undefined' && photo.file instanceof File) {
            // Fallback para Web, onde o seletor pode fornecer um File real.
            // Continua a instrução iniciada nas linhas anteriores: formData.append('foto_perfil', photo.file, photo.name || 'perfil.jpg');
            formData.append('foto_perfil', photo.file, photo.name || 'perfil.jpg');
        // Continua a instrução iniciada nas linhas anteriores: } else if (typeof Blob !== 'undefined' && photo.blob instanceof Blob) {
        } else if (typeof Blob !== 'undefined' && photo.blob instanceof Blob) {
            // Fallback multipart caso o ImagePicker não forneça Base64.
            // Continua a instrução iniciada nas linhas anteriores: formData.append('foto_perfil', photo.blob, photo.name || 'perfil.jpg');
            formData.append('foto_perfil', photo.blob, photo.name || 'perfil.jpg');
        // Continua a instrução iniciada nas linhas anteriores: } else if (typeof Blob !== 'undefined' && photo instanceof Blob) {
        } else if (typeof Blob !== 'undefined' && photo instanceof Blob) {
            // Continua a instrução iniciada nas linhas anteriores: formData.append('foto_perfil', photo, photo.name || 'perfil.jpg');
            formData.append('foto_perfil', photo, photo.name || 'perfil.jpg');
        // Continua a instrução iniciada nas linhas anteriores: } else if (photo.uri) {
        } else if (photo.uri) {
            // Formato nativo aceito pelo FormData do React Native. Esse caminho cobre
            // Android e iOS quando o ImagePicker não devolve a representação Base64.
            // Continua a instrução iniciada nas linhas anteriores: formData.append('foto_perfil', {
            formData.append('foto_perfil', {
                // Continua a instrução iniciada nas linhas anteriores: uri: photo.uri,
                uri: photo.uri,
                // Continua a instrução iniciada nas linhas anteriores: name: photo.name || 'perfil.jpg',
                name: photo.name || 'perfil.jpg',
                // Continua a instrução iniciada nas linhas anteriores: type: photo.type || 'image/jpeg',
                type: photo.type || 'image/jpeg',
            // Fecha a estrutura aberta nas linhas anteriores.
            });
        // Continua a instrução iniciada nas linhas anteriores: } else {
        } else {
            // Sinaliza uma falha lançando este erro: throw new ApiError('Não foi possível preparar a foto para envio. Escolha outra imagem e tente novame
            throw new ApiError('Não foi possível preparar a foto para envio. Escolha outra imagem e tente novamente.');
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Dispara a requisição POST para atualizar os dados no backend.
    // Declara ou atualiza os dados usados por este trecho: const response = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
    const response = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: formData,
        body: formData,
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Atualiza os dados locais de sessão com os novos valores para refletir imediatamente na UI.
    // Declara ou atualiza os dados usados por este trecho: const photoUrl = response?.foto_perfil
    const photoUrl = response?.foto_perfil
        // Continua a instrução iniciada nas linhas anteriores: ? resolveApiAssetUrl(response.foto_perfil)
        ? resolveApiAssetUrl(response.foto_perfil)
        // Continua a instrução iniciada nas linhas anteriores: : undefined;
        : undefined;

    // Aguarda a conclusão da operação assíncrona: await updateSessionUser({
    await updateSessionUser({
        // Continua a instrução iniciada nas linhas anteriores: name: name.trim(),
        name: name.trim(),
        // Continua a instrução iniciada nas linhas anteriores: email: email.trim().toLowerCase(),
        email: email.trim().toLowerCase(),
        // Continua a instrução iniciada nas linhas anteriores: ...(photoUrl ? { photo: photoUrl } : {}),
        ...(photoUrl ? { photo: photoUrl } : {}),
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Retorna a resposta do backend.
    // Devolve o resultado desta função: return response;
    return response;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Altera a senha do usuário, validando primeiramente a senha atual através do endpoint de login.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function changeUserPassword(currentPassword, newPassword) {
export async function changeUserPassword(currentPassword, newPassword) {
    // Valida a sessão ativa.
    // Declara ou atualiza os dados usados por este trecho: const session = await requireSession();
    const session = await requireSession();
    // Busca os dados do perfil para obter o CPF cadastrado.
    // Declara ou atualiza os dados usados por este trecho: const profile = await getUserProfile();
    const profile = await getUserProfile();
    // Declara ou atualiza os dados usados por este trecho: const device = await getDeviceMetadata();
    const device = await getDeviceMetadata();
    // Realiza tentativa de login para autenticar que a senha atual fornecida é verdadeira.
    // Declara ou atualiza os dados usados por este trecho: const loginResponse = await apiRequest('/login', {
    const loginResponse = await apiRequest('/login', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: JSON.stringify({
        body: JSON.stringify({
            // Continua a instrução iniciada nas linhas anteriores: cpf: String(profile.cpf || '').replace(/\D/g, ''),
            cpf: String(profile.cpf || '').replace(/\D/g, ''),
            // Continua a instrução iniciada nas linhas anteriores: senha: currentPassword,
            senha: currentPassword,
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

    // Se o login falhar ou não retornar token, interrompe o fluxo.
    // Controla este caminho condicional: if (!loginResponse?.access_token) {
    if (!loginResponse?.access_token) {
        // Sinaliza uma falha lançando este erro: throw new ApiError('O servidor não retornou uma sessão válida.');
        throw new ApiError('O servidor não retornou uma sessão válida.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Cria o formulário para transmissão da nova senha.
    // Declara ou atualiza os dados usados por este trecho: const formData = new FormData();
    const formData = new FormData();
    // Continua a instrução iniciada nas linhas anteriores: formData.append('senha', newPassword);
    formData.append('senha', newPassword);

    // O novo login substitui a sessão anterior deste aparelho. Persiste o novo
    // token antes da próxima chamada para o cliente autenticado já utilizá-lo.
    // Aguarda a conclusão da operação assíncrona: await saveSession(loginResponse, device);
    await saveSession(loginResponse, device);

    // Dispara a requisição POST de atualização de senha com o novo token validado.
    // Declara ou atualiza os dados usados por este trecho: const response = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
    const response = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: formData,
        body: formData,
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Retorna o resultado.
    // Devolve o resultado desta função: return response;
    return response;
// Fecha a estrutura aberta nas linhas anteriores.
}
