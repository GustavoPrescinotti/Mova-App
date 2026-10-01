// Importa o cliente de requisições autenticadas com cabeçalho JWT.
import { authenticatedRequest } from '../authenticatedApi';

// Consulta o resumo consolidado do dashboard do fisioterapeuta (total de pacientes, sessões do dia e status de adesão).
export async function getTherapistDashboard() {
    // Dispara a requisição GET autenticada para a rota de resumo do profissional.
    return authenticatedRequest('/dashboard/resumo', {
        method: 'GET',
    });
}
