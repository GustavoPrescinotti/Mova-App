// Importa o cliente de requisições autenticadas com cabeçalho JWT.
import { authenticatedRequest } from '../authenticatedApi';

// Consulta o resumo de métricas do dashboard do paciente (progresso semanal, sessões e próximos exercícios).
export async function getPatientDashboard() {
    // Dispara a requisição GET autenticada para a rota do paciente.
    return authenticatedRequest('/dashboard/paciente/resumo', {
        method: 'GET',
    });
}
