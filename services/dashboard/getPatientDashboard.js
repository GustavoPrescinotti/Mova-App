// Importa o cliente de requisições autenticadas com cabeçalho JWT.
// Importa os módulos ou valores indicados: import { authenticatedRequest } from '../authenticatedApi';
import { authenticatedRequest } from '../authenticatedApi';

// Consulta o resumo de métricas do dashboard do paciente (progresso semanal, sessões e próximos exercícios).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getPatientDashboard() {
export async function getPatientDashboard() {
    // Dispara a requisição GET autenticada para a rota do paciente.
    // Devolve o resultado desta função: return authenticatedRequest('/dashboard/paciente/resumo', {
    return authenticatedRequest('/dashboard/paciente/resumo', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
