// Importa a função de chamada autenticada e o conversor de objetos para string JSON.
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';
// Importa os módulos ou valores indicados: import { File } from 'expo-file-system';
import { File } from 'expo-file-system';
// Importa os módulos ou valores indicados: import { numeroAngular } from '../vision/numeros';
import { numeroAngular } from '../vision/numeros';

// Converte valores textuais ou numéricos em inteiros válidos, com opção de valor de retorno padrão.
// Define uma função para agrupar este comportamento: function toNumber(value, fallback = null) {
function toNumber(value, fallback = null) {
    // Remove qualquer caractere que não seja dígito ou sinal negativo e converte para base 10.
    // Declara ou atualiza os dados usados por este trecho: const parsed = Number.parseInt(String(value ?? '').replace(/[^0-9-]/g, ''), 10);
    const parsed = Number.parseInt(String(value ?? '').replace(/[^0-9-]/g, ''), 10);
    // Retorna o valor de contingência (fallback) se o resultado da conversão for NaN.
    // Devolve o resultado desta função: return Number.isNaN(parsed) ? fallback : parsed;
    return Number.isNaN(parsed) ? fallback : parsed;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Formata os dados de um exercício do formulário para o padrão exato esperado pelo backend.
// Define uma função para agrupar este comportamento: function exercisePayload(exercise, includeId = false) {
function exercisePayload(exercise, includeId = false) {
    // Normaliza o campo de repetições para número inteiro.
    // Declara ou atualiza os dados usados por este trecho: const repetitions = toNumber(exercise.repetitions);
    const repetitions = toNumber(exercise.repetitions);
    // Constrói o corpo da requisição com os nomes dos campos em português conforme o banco.
    // Declara ou atualiza os dados usados por este trecho: const payload = {
    const payload = {
        // Continua a instrução iniciada nas linhas anteriores: nome: exercise.name,
        nome: exercise.name,
        // Continua a instrução iniciada nas linhas anteriores: articulacao: exercise.observationPoint,
        articulacao: exercise.observationPoint,
        // Continua a instrução iniciada nas linhas anteriores: angulo_inicial: numeroAngular(exercise.initialAngle, 0),
        angulo_inicial: numeroAngular(exercise.initialAngle, 0),
        // Continua a instrução iniciada nas linhas anteriores: angulo_final: numeroAngular(exercise.angle, 0),
        angulo_final: numeroAngular(exercise.angle, 0),
        // Continua a instrução iniciada nas linhas anteriores: tolerancia: numeroAngular(exercise.tolerance, 15),
        tolerancia: numeroAngular(exercise.tolerance, 15),
        // Continua a instrução iniciada nas linhas anteriores: orientacao: exercise.description,
        orientacao: exercise.description,
        // Continua a instrução iniciada nas linhas anteriores: parametros_visao: exercise.parametrosVisao || exercise.parametros_visao || {},
        parametros_visao: exercise.parametrosVisao || exercise.parametros_visao || {},
        // Continua a instrução iniciada nas linhas anteriores: series: toNumber(exercise.series, 1),
        series: toNumber(exercise.series, 1),
        // Continua a instrução iniciada nas linhas anteriores: repeticoes: repetitions,
        repeticoes: repetitions,
        // Continua a instrução iniciada nas linhas anteriores: tempo: repetitions === null ? toNumber(exercise.duration) : null,
        tempo: repetitions === null ? toNumber(exercise.duration) : null,
    // Fecha a estrutura aberta nas linhas anteriores.
    };

    // Caso seja uma operação de edição, anexa o identificador do exercício ao payload.
    // Controla este caminho condicional: if (includeId) {
    if (includeId) {
        // Atribui o valor calculado a partir desta expressão: payload.id_exercicio = exercise.id;
        payload.id_exercicio = exercise.id;
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Retorna o objeto pronto para envio.
    // Devolve o resultado desta função: return payload;
    return payload;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Lista os exercícios cadastrados, podendo filtrar por paciente específico caso o ID seja informado.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function listExercises(patientId) {
export function listExercises(patientId) {
    // Monta o parâmetro de query caso o ID do paciente exista.
    // Declara ou atualiza os dados usados por este trecho: const query = patientId ? `?id_paciente=${patientId}` : '';
    const query = patientId ? `?id_paciente=${patientId}` : '';
    // Executa a requisição GET autenticada para a rota de listagem de exercícios.
    // Devolve o resultado desta função: return authenticatedRequest(`/listar_exercicio${query}`, { method: 'GET' });
    return authenticatedRequest(`/listar_exercicio${query}`, { method: 'GET' });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Busca os pontos cadastrados na tabela PONTOS através da API.
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function listExercisePoints() {
export async function listExercisePoints() {
    // Declara ou atualiza os dados usados por este trecho: const resposta = await authenticatedRequest('/cadastro_exercicio', {
    const resposta = await authenticatedRequest('/cadastro_exercicio', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Devolve o resultado desta função: return Array.isArray(resposta) ? resposta : (resposta.pontos || []);
    return Array.isArray(resposta) ? resposta : (resposta.pontos || []);
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cadastra um novo exercício prescrito ou modelo no banco de dados.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function createExercise(exercise) {
export function createExercise(exercise) {
    // Dispara a requisição POST com os dados formatados em JSON.
    // Devolve o resultado desta função: return authenticatedRequest('/cadastro_exercicio', {
    return authenticatedRequest('/cadastro_exercicio', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody(exercisePayload(exercise)),
        body: jsonBody(exercisePayload(exercise)),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Atualiza as propriedades e orientações de um exercício já existente.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updateExercise(exercise) {
export function updateExercise(exercise) {
    // Dispara a requisição PUT enviando o payload com o id_exercicio incluso.
    // Devolve o resultado desta função: return authenticatedRequest('/editar_exercicio', {
    return authenticatedRequest('/editar_exercicio', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody(exercisePayload(exercise, true)),
        body: jsonBody(exercisePayload(exercise, true)),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Remove definitivamente um exercício do catálogo a partir do seu ID.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function deleteExercise(exerciseId) {
export function deleteExercise(exerciseId) {
    // Executa a requisição DELETE passando o ID como query parameter.
    // Devolve o resultado desta função: return authenticatedRequest(`/deletar_exercicio?id=${exerciseId}`, {
    return authenticatedRequest(`/deletar_exercicio?id=${exerciseId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'DELETE',
        method: 'DELETE',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}


// Exporta a declaração ou valor indicado para uso em outros módulos: export function uploadExerciseTutorial(exerciseId, uri) {
export function uploadExerciseTutorial(exerciseId, uri) {
    // Declara ou atualiza os dados usados por este trecho: const video = new File(uri);
    const video = new File(uri);
    // Controla este caminho condicional: if (!video.exists || video.size === 0) {
    if (!video.exists || video.size === 0) {
        // Sinaliza uma falha lançando este erro: throw new Error('O vídeo selecionado não está disponível. Escolha o arquivo novamente.');
        throw new Error('O vídeo selecionado não está disponível. Escolha o arquivo novamente.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Controla este caminho condicional: if (video.size > 100 * 1024 * 1024) {
    if (video.size > 100 * 1024 * 1024) {
        // Sinaliza uma falha lançando este erro: throw new Error('O vídeo demonstrativo deve ter no máximo 100 MB.');
        throw new Error('O vídeo demonstrativo deve ter no máximo 100 MB.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const formData = new FormData();
    const formData = new FormData();
    // Continua a instrução iniciada nas linhas anteriores: formData.append('video', video);
    formData.append('video', video);
    // Devolve o resultado desta função: return authenticatedRequest(`/exercicios/${exerciseId}/video-tutorial`, {
    return authenticatedRequest(`/exercicios/${exerciseId}/video-tutorial`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: formData,
        body: formData,
        // Continua a instrução iniciada nas linhas anteriores: timeoutMs: 180000,
        timeoutMs: 180000,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function deleteExerciseTutorial(exerciseId) {
export function deleteExerciseTutorial(exerciseId) {
    // Devolve o resultado desta função: return authenticatedRequest(`/exercicios/${exerciseId}/video-tutorial`, {
    return authenticatedRequest(`/exercicios/${exerciseId}/video-tutorial`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'DELETE',
        method: 'DELETE',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
