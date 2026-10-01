import { authenticatedRequest, jsonBody } from '../authenticatedApi';

export function listSessions() {
    return authenticatedRequest('/listar_sessoes', { method: 'GET' });
}

export function createSessions(session) {
    return authenticatedRequest('/cadastrar_sessao', {
        method: 'POST',
        body: jsonBody({
            cpf: session.patientCpf,
            quantidade_sessoes: session.quantity,
            hora_sessao: session.time,
            data_inicio_sessao: session.startDate,
            valor_sessao: session.value,
            duracao_sessao: session.duration,
        }),
    });
}
