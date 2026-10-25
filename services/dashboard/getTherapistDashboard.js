// Importa o cliente de requisições autenticadas com cabeçalho JWT.
// Importa os módulos ou valores indicados: import { authenticatedRequest } from '../authenticatedApi';
import { authenticatedRequest } from '../authenticatedApi';

// Consulta o resumo consolidado do dashboard do fisioterapeuta (total de pacientes, sessões do dia e status de adesão).
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function getTherapistDashboard() {
export async function getTherapistDashboard() {
    // Dispara a requisição GET autenticada para a rota de resumo do profissional.
    // Devolve o resultado desta função: return authenticatedRequest('/dashboard/resumo', {
    return authenticatedRequest('/dashboard/resumo', {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
