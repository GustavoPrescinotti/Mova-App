// Importa os módulos ou valores indicados: import { authenticatedRequest } from '../authenticatedApi';
import { authenticatedRequest } from '../authenticatedApi';

// Define uma função para agrupar este comportamento: function queryString(filters = {}) {
function queryString(filters = {}) {
    // Declara ou atualiza os dados usados por este trecho: const params = [];
    const params = [];

    // Continua a instrução iniciada nas linhas anteriores: Object.entries(filters).forEach(([key, value]) => {
    Object.entries(filters).forEach(([key, value]) => {
        // Controla este caminho condicional: if (value !== undefined && value !== null && String(value).trim() !== '') {
        if (value !== undefined && value !== null && String(value).trim() !== '') {
            // Continua a instrução iniciada nas linhas anteriores: params.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
            params.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
        // Fecha a estrutura aberta nas linhas anteriores.
        }
    // Fecha a estrutura aberta nas linhas anteriores.
    });

    // Devolve o resultado desta função: return params.length ? `?${params.join('&')}` : '';
    return params.length ? `?${params.join('&')}` : '';
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export function listAuditEvents(filters = {}) {
export function listAuditEvents(filters = {}) {
    // Devolve o resultado desta função: return authenticatedRequest(`/auditoria${queryString(filters)}`, {
    return authenticatedRequest(`/auditoria${queryString(filters)}`, {
        // Continua a instrução iniciada nas linhas anteriores: method: 'GET',
        method: 'GET',
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}
