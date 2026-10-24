// Importa a classe de erro customizada e o utilitário de requisições base.
import { ApiError, apiRequest, resolveApiAssetUrl } from '../api';
import { authenticatedRequest } from '../authenticatedApi';
// Importa utilitários para leitura, atualização e persistência de sessão do usuário.
import { getDeviceMetadata, getSession, saveSession, updateSessionUser } from './usuarioStorage';

// Garante que o usuário possua uma sessão válida e ativa antes de executar operações de perfil.
async function requireSession() {
    // Busca a sessão persistida no aparelho.
    const session = await getSession();

    // Se o identificador de usuário ou o token JWT estiverem ausentes, rejeita com 401.
    if (!session?.user?.id || !session?.accessToken) {
        throw new ApiError('Sua sessão expirou. Entre novamente para continuar.', 401);
    }

    // Retorna a sessão válida.
    return session;
}

// Consulta os dados completos do perfil do usuário autenticado no backend.
export async function getUserProfile() {
    // Valida a sessão ativa.
    const session = await requireSession();

    // Dispara requisição GET na rota de edição com o ID do usuário.
    const profile = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
        method: 'GET',
    });

    if (profile?.foto_perfil) {
        return { ...profile, foto_perfil: resolveApiAssetUrl(profile.foto_perfil) };
    }

    return profile;
}

// Atualiza informações de cadastro do usuário, incluindo dados textuais e upload da foto de perfil.
export async function updateUserProfile({ name, email, cpf, crefito, photo }) {
    // Valida a sessão ativa.
    const session = await requireSession();
    // Instancia um objeto FormData para permitir upload de arquivos multipart e campos de texto.
    const formData = new FormData();

    // Anexa o nome sem espaços extras nas pontas.
    formData.append('nome', name.trim());
    // Anexa o e-mail em minúsculas e sem espaços.
    formData.append('email', email.trim().toLowerCase());
    // Anexa o CPF apenas com dígitos numéricos.
    formData.append('cpf', cpf.replace(/\D/g, ''));

    // Caso o usuário seja fisioterapeuta e tenha informado o CREFITO, adiciona ao formulário.
    if (crefito) {
        formData.append('crefito', crefito.trim());
    }

    // Caso uma nova foto de perfil tenha sido selecionada, anexa os dados de forma segura.
    if (photo) {
        // O backend possui suporte nativo ao campo foto_base64. No celular,
        // esse caminho evita converter a URI local para Blob e elimina a cópia
        // extra alertada pelo React Native.
        if (photo.base64) {
            formData.append('foto_base64', photo.base64);
        } else if (typeof File !== 'undefined' && photo.file instanceof File) {
            // Fallback para Web, onde o seletor pode fornecer um File real.
            formData.append('foto_perfil', photo.file, photo.name || 'perfil.jpg');
        } else if (typeof Blob !== 'undefined' && photo.blob instanceof Blob) {
            // Fallback multipart caso o ImagePicker não forneça Base64.
            formData.append('foto_perfil', photo.blob, photo.name || 'perfil.jpg');
        } else if (typeof Blob !== 'undefined' && photo instanceof Blob) {
            formData.append('foto_perfil', photo, photo.name || 'perfil.jpg');
        } else if (photo.uri) {
            // Formato nativo aceito pelo FormData do React Native. Esse caminho cobre
            // Android e iOS quando o ImagePicker não devolve a representação Base64.
            formData.append('foto_perfil', {
                uri: photo.uri,
                name: photo.name || 'perfil.jpg',
                type: photo.type || 'image/jpeg',
            });
        } else {
            throw new ApiError('Não foi possível preparar a foto para envio. Escolha outra imagem e tente novamente.');
        }
    }

    // Dispara a requisição POST para atualizar os dados no backend.
    const response = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
        method: 'POST',
        body: formData,
    });

    // Atualiza os dados locais de sessão com os novos valores para refletir imediatamente na UI.
    const photoUrl = response?.foto_perfil
        ? resolveApiAssetUrl(response.foto_perfil)
        : undefined;

    await updateSessionUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        ...(photoUrl ? { photo: photoUrl } : {}),
    });

    // Retorna a resposta do backend.
    return response;
}

// Altera a senha do usuário, validando primeiramente a senha atual através do endpoint de login.
export async function changeUserPassword(currentPassword, newPassword) {
    // Valida a sessão ativa.
    const session = await requireSession();
    // Busca os dados do perfil para obter o CPF cadastrado.
    const profile = await getUserProfile();
    const device = await getDeviceMetadata();
    // Realiza tentativa de login para autenticar que a senha atual fornecida é verdadeira.
    const loginResponse = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({
            cpf: String(profile.cpf || '').replace(/\D/g, ''),
            senha: currentPassword,
        }),
        headers: {
            'X-Device-Id': device.deviceId,
            'X-Device-Name': device.deviceName,
            'X-Device-Platform': device.platform,
        },
    });

    // Se o login falhar ou não retornar token, interrompe o fluxo.
    if (!loginResponse?.access_token) {
        throw new ApiError('O servidor não retornou uma sessão válida.');
    }

    // Cria o formulário para transmissão da nova senha.
    const formData = new FormData();
    formData.append('senha', newPassword);

    // O novo login substitui a sessão anterior deste aparelho. Persiste o novo
    // token antes da próxima chamada para o cliente autenticado já utilizá-lo.
    await saveSession(loginResponse, device);

    // Dispara a requisição POST de atualização de senha com o novo token validado.
    const response = await authenticatedRequest(`/editar_usuario/${session.user.id}`, {
        method: 'POST',
        body: formData,
    });

    // Retorna o resultado.
    return response;
}
