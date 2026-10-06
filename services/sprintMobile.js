import { authenticatedRequest, jsonBody } from './authenticatedApi';

export const meusExercicios = () => authenticatedRequest('/mobile/me/exercicios');
export const iniciarAvaliacao = (id, notas) => authenticatedRequest(
    `/mobile/me/exercicios/${id}/avaliacoes`, { method: 'POST', body: jsonBody(notas) },
);
export const finalizarAvaliacao = (id, notas) => authenticatedRequest(
    `/mobile/me/avaliacoes/${id}/finalizar`, { method: 'PUT', body: jsonBody(notas) },
);
export const planoPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/plano`);
export const salvarPlanoPaciente = (id, exercicios) => authenticatedRequest(
    `/mobile/pacientes/${id}/plano`, { method: 'PUT', body: jsonBody({ exercicios }) },
);
export const minhasConsultas = () => authenticatedRequest('/mobile/me/consultas');
export const confirmarConsulta = (id) => authenticatedRequest(
    `/mobile/me/consultas/${id}/confirmar`, { method: 'POST' },
);
export const cancelarConsulta = (id) => authenticatedRequest(
    `/mobile/me/consultas/${id}/cancelar`, { method: 'PUT' },
);
export const reagendarConsulta = (id, data, hora) => authenticatedRequest(
    `/mobile/me/consultas/${id}/reagendar`, { method: 'PUT', body: jsonBody({ data, hora }) },
);
export const minhaFila = () => authenticatedRequest('/mobile/me/fila');
export const entrarNaFila = (id_vinculo) => authenticatedRequest(
    '/mobile/me/fila', { method: 'POST', body: jsonBody({ id_vinculo }) },
);
export const sairDaFila = (id_vinculo) => authenticatedRequest(
    '/mobile/me/fila', { method: 'DELETE', body: jsonBody({ id_vinculo }) },
);
export const aceitarVaga = (id_vinculo) => authenticatedRequest(
    `/mobile/me/fila/${id_vinculo}/aceitar`, { method: 'POST' },
);
