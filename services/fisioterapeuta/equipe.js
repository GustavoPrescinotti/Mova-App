import { authenticatedRequest, jsonBody } from '../authenticatedApi';

export const listarFisioterapeutas = () =>
    authenticatedRequest('/fisioterapeutas/disponiveis', { method: 'GET' });

export const consultarEquipe = (idPaciente) =>
    authenticatedRequest(`/pacientes/${idPaciente}/equipe`, { method: 'GET' });

export const adicionarColaborador = (idPaciente, idVinculo, idFisioterapeuta) =>
    authenticatedRequest(`/pacientes/${idPaciente}/equipe/${idVinculo}`, {
        method: 'POST',
        body: jsonBody({ id_fisioterapeuta: idFisioterapeuta }),
    });

export const removerColaborador = (idPaciente, idVinculo, idFisioterapeuta) =>
    authenticatedRequest(`/pacientes/${idPaciente}/equipe/${idVinculo}/${idFisioterapeuta}`, {
        method: 'DELETE',
    });

export const transferirTratamento = (idPaciente, idVinculo, idFisioterapeuta, manterAnterior) =>
    authenticatedRequest(`/pacientes/${idPaciente}/transferir/${idVinculo}`, {
        method: 'POST',
        body: jsonBody({ id_fisioterapeuta: idFisioterapeuta, manter_anterior: manterAnterior }),
    });
