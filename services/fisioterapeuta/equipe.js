// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Exporta a declaração ou valor indicado para uso em outros módulos: export const listarFisioterapeutas = () =>
export const listarFisioterapeutas = () =>
    // Continua a instrução iniciada nas linhas anteriores: authenticatedRequest('/fisioterapeutas/disponiveis', { method: 'GET' });
    authenticatedRequest('/fisioterapeutas/disponiveis', { method: 'GET' });

// Exporta a declaração ou valor indicado para uso em outros módulos: export const consultarEquipe = (idPaciente) =>
export const consultarEquipe = (idPaciente) =>
    // Continua a instrução iniciada nas linhas anteriores: authenticatedRequest(`/pacientes/${idPaciente}/equipe`, { method: 'GET' });
    authenticatedRequest(`/pacientes/${idPaciente}/equipe`, { method: 'GET' });

// Exporta a declaração ou valor indicado para uso em outros módulos: export const adicionarColaborador = (idPaciente, idVinculo, idFisioterapeuta) =>
export const adicionarColaborador = (idPaciente, idVinculo, idFisioterapeuta) =>
    // Continua a instrução iniciada nas linhas anteriores: authenticatedRequest(`/pacientes/${idPaciente}/equipe/${idVinculo}`, {
    authenticatedRequest(`/pacientes/${idPaciente}/equipe/${idVinculo}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({ id_fisioterapeuta: idFisioterapeuta }),
        body: jsonBody({ id_fisioterapeuta: idFisioterapeuta }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });

// Exporta a declaração ou valor indicado para uso em outros módulos: export const removerColaborador = (idPaciente, idVinculo, idFisioterapeuta) =>
export const removerColaborador = (idPaciente, idVinculo, idFisioterapeuta) =>
    // Continua a instrução iniciada nas linhas anteriores: authenticatedRequest(`/pacientes/${idPaciente}/equipe/${idVinculo}/${idFisioterapeuta}`, {
    authenticatedRequest(`/pacientes/${idPaciente}/equipe/${idVinculo}/${idFisioterapeuta}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'DELETE',
        method: 'DELETE',
    // Fecha a estrutura aberta nas linhas anteriores.
    });

// Exporta a declaração ou valor indicado para uso em outros módulos: export const transferirTratamento = (idPaciente, idVinculo, idFisioterapeuta, manterAnterior) =
export const transferirTratamento = (idPaciente, idVinculo, idFisioterapeuta, manterAnterior) =>
    // Continua a instrução iniciada nas linhas anteriores: authenticatedRequest(`/pacientes/${idPaciente}/transferir/${idVinculo}`, {
    authenticatedRequest(`/pacientes/${idPaciente}/transferir/${idVinculo}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({ id_fisioterapeuta: idFisioterapeuta, manter_anterior: manterAnterior }),
        body: jsonBody({ id_fisioterapeuta: idFisioterapeuta, manter_anterior: manterAnterior }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
