import { authenticatedRequest, jsonBody } from '../authenticatedApi';

function toNumber(value, fallback = null) {
    const parsed = Number.parseInt(String(value ?? '').replace(/[^0-9-]/g, ''), 10);
    return Number.isNaN(parsed) ? fallback : parsed;
}

function exercisePayload(exercise, includeId = false) {
    const repetitions = toNumber(exercise.repetitions);
    const payload = {
        nome: exercise.name,
        articulacao: exercise.observationPoint,
        angulo_inicial: toNumber(exercise.initialAngle, 0),
        angulo_final: toNumber(exercise.angle, 0),
        tolerancia: toNumber(exercise.tolerance, 5),
        orientacao: exercise.description,
        series: toNumber(exercise.series, 1),
        repeticoes: repetitions,
        tempo: repetitions === null ? toNumber(exercise.duration) : null,
    };

    if (includeId) {
        payload.id_exercicio = exercise.id;
    }

    return payload;
}

export function listExercises(patientId) {
    const query = patientId ? `?id_paciente=${patientId}` : '';
    return authenticatedRequest(`/listar_exercicio${query}`, { method: 'GET' });
}

export function createExercise(exercise) {
    return authenticatedRequest('/cadastro_exercicio', {
        method: 'POST',
        body: jsonBody(exercisePayload(exercise)),
    });
}

export function updateExercise(exercise) {
    return authenticatedRequest('/editar_exercicio', {
        method: 'PUT',
        body: jsonBody(exercisePayload(exercise, true)),
    });
}

export function deleteExercise(exerciseId) {
    return authenticatedRequest(`/deletar_exercicio?id=${exerciseId}`, {
        method: 'DELETE',
    });
}
