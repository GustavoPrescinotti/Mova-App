// Importa a função de chamada autenticada e o conversor de objetos para string JSON.
import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { File } from 'expo-file-system';
import { numeroAngular } from '../vision/numeros';

// Converte valores textuais ou numéricos em inteiros válidos, com opção de valor de retorno padrão.
function toNumber(value, fallback = null) {
    // Remove qualquer caractere que não seja dígito ou sinal negativo e converte para base 10.
    const parsed = Number.parseInt(String(value ?? '').replace(/[^0-9-]/g, ''), 10);
    // Retorna o valor de contingência (fallback) se o resultado da conversão for NaN.
    return Number.isNaN(parsed) ? fallback : parsed;
}

// Formata os dados de um exercício do formulário para o padrão exato esperado pelo backend.
function exercisePayload(exercise, includeId = false) {
    // Normaliza o campo de repetições para número inteiro.
    const repetitions = toNumber(exercise.repetitions);
    // Constrói o corpo da requisição com os nomes dos campos em português conforme o banco.
    const payload = {
        nome: exercise.name,
        articulacao: exercise.observationPoint,
        angulo_inicial: numeroAngular(exercise.initialAngle, 0),
        angulo_final: numeroAngular(exercise.angle, 0),
        tolerancia: numeroAngular(exercise.tolerance, 15),
        orientacao: exercise.description,
        parametros_visao: exercise.parametrosVisao || exercise.parametros_visao || {},
        series: toNumber(exercise.series, 1),
        repeticoes: repetitions,
        tempo: repetitions === null ? toNumber(exercise.duration) : null,
    };

    // Caso seja uma operação de edição, anexa o identificador do exercício ao payload.
    if (includeId) {
        payload.id_exercicio = exercise.id;
    }

    // Retorna o objeto pronto para envio.
    return payload;
}

// Lista os exercícios cadastrados, podendo filtrar por paciente específico caso o ID seja informado.
export function listExercises(patientId) {
    // Monta o parâmetro de query caso o ID do paciente exista.
    const query = patientId ? `?id_paciente=${patientId}` : '';
    // Executa a requisição GET autenticada para a rota de listagem de exercícios.
    return authenticatedRequest(`/listar_exercicio${query}`, { method: 'GET' });
}

// Busca os pontos cadastrados na tabela PONTOS através da API.
export async function listExercisePoints() {
    const resposta = await authenticatedRequest('/cadastro_exercicio', {
        method: 'GET',
    });

    return Array.isArray(resposta) ? resposta : (resposta.pontos || []);
}

// Cadastra um novo exercício prescrito ou modelo no banco de dados.
export function createExercise(exercise) {
    // Dispara a requisição POST com os dados formatados em JSON.
    return authenticatedRequest('/cadastro_exercicio', {
        method: 'POST',
        body: jsonBody(exercisePayload(exercise)),
    });
}

// Atualiza as propriedades e orientações de um exercício já existente.
export function updateExercise(exercise) {
    // Dispara a requisição PUT enviando o payload com o id_exercicio incluso.
    return authenticatedRequest('/editar_exercicio', {
        method: 'PUT',
        body: jsonBody(exercisePayload(exercise, true)),
    });
}

// Remove definitivamente um exercício do catálogo a partir do seu ID.
export function deleteExercise(exerciseId) {
    // Executa a requisição DELETE passando o ID como query parameter.
    return authenticatedRequest(`/deletar_exercicio?id=${exerciseId}`, {
        method: 'DELETE',
    });
}


export function uploadExerciseTutorial(exerciseId, uri) {
    const video = new File(uri);
    if (!video.exists || video.size === 0) {
        throw new Error('O vídeo selecionado não está disponível. Escolha o arquivo novamente.');
    }
    if (video.size > 100 * 1024 * 1024) {
        throw new Error('O vídeo demonstrativo deve ter no máximo 100 MB.');
    }
    const formData = new FormData();
    formData.append('video', video);
    return authenticatedRequest(`/exercicios/${exerciseId}/video-tutorial`, {
        method: 'POST',
        body: formData,
        timeoutMs: 180000,
    });
}

export function deleteExerciseTutorial(exerciseId) {
    return authenticatedRequest(`/exercicios/${exerciseId}/video-tutorial`, {
        method: 'DELETE',
    });
}
