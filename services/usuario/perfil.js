// Importa a classe de erro customizada e o utilitário de requisições base.
import { ApiError, apiRequest } from '../api';
// Importa utilitários para leitura, atualização e persistência de sessão do usuário.
import { getSession, saveSession, updateSessionUser } from './usuarioStorage';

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

// Cria o objeto de cabeçalho HTTP com a autorização Bearer Token.
function authorizationHeader(accessToken) {
    return { Authorization: `Bearer ${accessToken}` };
}

// Consulta os dados completos do perfil do usuário autenticado no backend.
export async function getUserProfile() {
    // Valida a sessão ativa.
    const session = await requireSession();

    // Dispara requisição GET na rota de edição com o ID do usuário.
    return apiRequest(`/editar_usuario/${session.user.id}`, {
        method: 'GET',
        headers: authorizationHeader(session.accessToken),
    });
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

    // Caso uma nova foto de perfil tenha sido selecionada, anexa a imagem ao formulário.
    if (photo) {
        formData.append('foto_perfil', photo);
    }

    // Dispara a requisição POST para atualizar os dados no backend.
    const response = await apiRequest(`/editar_usuario/${session.user.id}`, {
        method: 'POST',
        headers: authorizationHeader(session.accessToken),
        body: formData,
    });

    // Atualiza os dados locais de sessão com os novos valores para refletir imediatamente na UI.
    await updateSessionUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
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
    // Realiza tentativa de login para autenticar que a senha atual fornecida é verdadeira.
    const loginResponse = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({
            cpf: String(profile.cpf || '').replace(/\D/g, ''),
            senha: currentPassword,
        }),
    });

    // Se o login falhar ou não retornar token, interrompe o fluxo.
    if (!loginResponse?.access_token) {
        throw new ApiError('O servidor não retornou uma sessão válida.');
    }

    // Cria o formulário para transmissão da nova senha.
    const formData = new FormData();
    formData.append('senha', newPassword);

    // Dispara a requisição POST de atualização de senha com o novo token validado.
    const response = await apiRequest(`/editar_usuario/${session.user.id}`, {
        method: 'POST',
        headers: authorizationHeader(loginResponse.access_token),
        body: formData,
    });

    // Salva a nova sessão gerada.
    await saveSession(loginResponse);
    // Retorna o resultado.
    return response;
}
