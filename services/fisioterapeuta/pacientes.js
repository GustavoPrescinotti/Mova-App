import { authenticatedRequest, jsonBody } from '../authenticatedApi';

export function listPatients(page = 1) {
    return authenticatedRequest(`/listar_pacientes?pagina=${page}`, {
        method: 'GET',
    });
}

export function listActivePatients(page = 1) {
    return authenticatedRequest(`/listar_pacientes_ativos?pagina=${page}`, {
        method: 'GET',
    });
}

export function createPatient(patient) {
    return authenticatedRequest('/cadastrar_paciente', {
        method: 'POST',
        body: jsonBody({
            nome: patient.name,
            email: patient.email,
            cpf: patient.cpf,
            data_nascimento: patient.birthDate,
        }),
    });
}

export function updatePatient(patientId, patient) {
    return authenticatedRequest(`/editar_paciente/${patientId}`, {
        method: 'PUT',
        body: jsonBody({
            nome: patient.name,
            email: patient.email,
            cpf: patient.cpf,
            data_nascimento: patient.birthDate,
        }),
    });
}

export function updatePatientStatus(patientId, status) {
    return authenticatedRequest(`/alterar_status_paciente/${patientId}`, {
        method: 'PUT',
        body: jsonBody({ status }),
    });
}
