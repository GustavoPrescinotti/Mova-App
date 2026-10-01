// Importa a função de requisições autenticadas com cabeçalho JWT e a serialização JSON.
import { authenticatedRequest, jsonBody } from '../authenticatedApi';

// Consulta o histórico e a lista de sessões fisioterapêuticas agendadas no sistema.
export function listSessions() {
    // Executa chamada GET na rota de listagem de sessões.
    return authenticatedRequest('/listar_sessoes', { method: 'GET' });
}

// Cria um pacote ou agendamento de novas sessões de fisioterapia para um paciente específico.
export function createSessions(session) {
    // Dispara a requisição POST serializando os parâmetros da sessão.
    return authenticatedRequest('/cadastrar_sessao', {
        method: 'POST',
        body: jsonBody({
            // CPF do paciente que receberá os atendimentos.
            cpf: session.patientCpf,
            // Quantidade total de sessões do pacote de tratamento.
            quantidade_sessoes: session.quantity,
            // Horário agendado para o atendimento (ex: "14:00").
            hora_sessao: session.time,
            // Data de início do plano de tratamento (ex: "2026-10-05").
            data_inicio_sessao: session.startDate,
            // Valor cobrado por cada sessão de reabilitação.
            valor_sessao: session.value,
            // Tempo de duração previsto para cada sessão em minutos.
            duracao_sessao: session.duration,
        }),
    });
}
