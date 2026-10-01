// Importa a função de envio autenticado com JWT e o serializador de JSON.
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Lista todos os pacientes vinculados ao fisioterapeuta de forma paginada.
export function listPatients(page = 1) {
    // Dispara requisição GET passando o número da página desejada na URL.
    return authenticatedRequest(`/listar_pacientes?pagina=${page}`, {
        method: 'GET',
    });
}

// Lista somente os pacientes que estão com o status ativo no sistema.
export function listActivePatients(page = 1) {
    // Dispara requisição GET na rota de pacientes ativos com suporte a paginação.
    return authenticatedRequest(`/listar_pacientes_ativos?pagina=${page}`, {
        method: 'GET',
    });
}

// Cadastra um novo paciente vinculado à conta do fisioterapeuta logado.
export function createPatient(patient) {
    // Executa chamada POST serializando nome, e-mail, CPF e data de nascimento em JSON.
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

// Atualiza as informações cadastrais de um paciente existente pelo seu ID.
export function updatePatient(patientId, patient) {
    // Executa chamada PUT direcionada ao ID do paciente no caminho da rota.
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

// Modifica o status de ativação do paciente (ativo/inativo) no sistema.
export function updatePatientStatus(patientId, status) {
    // Dispara requisição PUT informando o novo estado booleano ou numérico.
    return authenticatedRequest(`/alterar_status_paciente/${patientId}`, {
        method: 'PUT',
        body: jsonBody({ status }),
    });
}
