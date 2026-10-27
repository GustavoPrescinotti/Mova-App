// Importa a função de requisições autenticadas com cabeçalho JWT e a serialização JSON.
// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from '../authenticatedApi';
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Consulta o histórico e a lista de sessões fisioterapêuticas agendadas no sistema.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function listSessions() {
export function listSessions() {
    // Executa chamada GET na rota de listagem de sessões.
    // Devolve o resultado desta função: return authenticatedRequest('/listar_sessoes', { method: 'GET' });
    return authenticatedRequest('/listar_sessoes', { method: 'GET' });
// Fecha a estrutura aberta nas linhas anteriores.
}

export const agendaFisioterapeuta = () =>
    authenticatedRequest('/mobile/fisio/agenda');

export const alterarConsultaFisioterapeuta = (id, acao, dados = {}) =>
    authenticatedRequest(`/mobile/fisio/consultas/${id}/${acao}`, {
        method: 'PUT',
        body: jsonBody(dados),
    });

// Cria um pacote ou agendamento de novas sessões de fisioterapia para um paciente específico.
// Exporta a declaração ou valor indicado para uso em outros módulos: export function createSessions(session) {
export function createSessions(session) {
    // Dispara a requisição POST serializando os parâmetros da sessão.
    // Devolve o resultado desta função: return authenticatedRequest('/cadastrar_sessao', {
    return authenticatedRequest('/cadastrar_sessao', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'POST',
        method: 'POST',
        // Continua a instrução iniciada nas linhas anteriores: body: jsonBody({
        body: jsonBody({
            // CPF do paciente que receberá os atendimentos.
            // Continua a instrução iniciada nas linhas anteriores: cpf: session.patientCpf,
            cpf: session.patientCpf,
            // Quantidade total de sessões do pacote de tratamento.
            // Continua a instrução iniciada nas linhas anteriores: quantidade_sessoes: session.quantity,
            quantidade_sessoes: session.quantity,
            // Horário agendado para o atendimento (ex: "14:00").
            // Continua a instrução iniciada nas linhas anteriores: hora_sessao: session.time,
            hora_sessao: session.time,
            // Data de início do plano de tratamento (ex: "2026-10-05").
            // Continua a instrução iniciada nas linhas anteriores: data_inicio_sessao: session.startDate,
            data_inicio_sessao: session.startDate,
            // Valor cobrado por cada sessão de reabilitação.
            // Continua a instrução iniciada nas linhas anteriores: valor_sessao: session.value,
            valor_sessao: session.value,
            // Tempo de duração previsto para cada sessão em minutos.
            // Continua a instrução iniciada nas linhas anteriores: duracao_sessao: session.duration,
            duracao_sessao: session.duration,
        // Fecha a estrutura aberta nas linhas anteriores.
        }),
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
