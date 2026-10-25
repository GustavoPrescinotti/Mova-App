// Importa a função de envio autenticado com JWT e o serializador de JSON.
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Lista todos os pacientes vinculados ao fisioterapeuta de forma paginada.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function listPatients(page = 1) {
export function listPatients(page = 1) {
    // Dispara requisição GET passando o número da página desejada na URL.
    // Devolve o resultado desta função: return authenticatedRequest(`/listar_pacientes?pagina=${page}`, {
    return authenticatedRequest(`/listar_pacientes?pagina=${page}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Lista somente os pacientes que estão com o status ativo no sistema.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function listActivePatients(page = 1) {
export function listActivePatients(page = 1) {
    // Dispara requisição GET na rota de pacientes ativos com suporte a paginação.
    // Devolve o resultado desta função: return authenticatedRequest(`/listar_pacientes_ativos?pagina=${page}`, {
    return authenticatedRequest(`/listar_pacientes_ativos?pagina=${page}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Cadastra um novo paciente vinculado à conta do fisioterapeuta logado.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function createPatient(patient) {
export function createPatient(patient) {
    // Executa chamada POST serializando nome, e-mail, CPF e data de nascimento em JSON.
    // Devolve o resultado desta função: return authenticatedRequest('/cadastrar_paciente', {
    return authenticatedRequest('/cadastrar_paciente', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({
        body: jsonBody({
            // Continua a instrução iniciada nas linhas anteriores: nome: patient.name,
            nome: patient.name,
            // Continua a instrução iniciada nas linhas anteriores: email: patient.email,
            email: patient.email,
            // Continua a instrução iniciada nas linhas anteriores: cpf: patient.cpf,
            cpf: patient.cpf,
            // Continua a instrução iniciada nas linhas anteriores: data_nascimento: patient.birthDate,
            data_nascimento: patient.birthDate,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Atualiza as informações cadastrais de um paciente existente pelo seu ID.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updatePatient(patientId, patient) {
export function updatePatient(patientId, patient) {
    // Executa chamada PUT direcionada ao ID do paciente no caminho da rota.
    // Devolve o resultado desta função: return authenticatedRequest(`/editar_paciente/${patientId}`, {
    return authenticatedRequest(`/editar_paciente/${patientId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({
        body: jsonBody({
            // Continua a instrução iniciada nas linhas anteriores: nome: patient.name,
            nome: patient.name,
            // Continua a instrução iniciada nas linhas anteriores: email: patient.email,
            email: patient.email,
            // Continua a instrução iniciada nas linhas anteriores: cpf: patient.cpf,
            cpf: patient.cpf,
            // Continua a instrução iniciada nas linhas anteriores: data_nascimento: patient.birthDate,
            data_nascimento: patient.birthDate,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Modifica o status de ativação do paciente (ativo/inativo) no sistema.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function updatePatientStatus(patientId, status) {
export function updatePatientStatus(patientId, status) {
    // Dispara requisição PUT informando o novo estado booleano ou numérico.
    // Devolve o resultado desta função: return authenticatedRequest(`/alterar_status_paciente/${patientId}`, {
    return authenticatedRequest(`/alterar_status_paciente/${patientId}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'PUT',
        method: 'PUT',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({ status }),
        body: jsonBody({ status }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
