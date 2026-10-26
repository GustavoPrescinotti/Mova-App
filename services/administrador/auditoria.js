// Importa os módulos ou valores indicados: import { authenticatedRequest } from '../authenticatedApi';
import { authenticatedRequest } from '../authenticatedApi';
import { Directory, File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { API_URL } from '../api';
import { getSession } from '../usuario/usuarioStorage';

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

export async function exportAuditEvents(filters = {}) {
    const session = await getSession();
    if (!session?.accessToken) throw new Error('Sessão expirada. Entre novamente.');
    if (!(await Sharing.isAvailableAsync())) {
        throw new Error('Não foi possível abrir as opções para salvar o arquivo neste aparelho.');
    }

    const directory = new Directory(Paths.cache, 'mova-auditoria');
    if (!directory.exists) directory.create({ idempotent: true, intermediates: true });
    const date = filters.data_inicio || new Date().toISOString().slice(0, 10);
    const destination = new File(directory, `auditoria_${date}.csv`);
    const file = await File.downloadFileAsync(
        `${API_URL}/auditoria/exportar${queryString(filters)}`,
        destination,
        {
            idempotent: true,
            headers: { Authorization: `Bearer ${session.accessToken}` },
        },
    );

    await Sharing.shareAsync(file.uri, {
        mimeType: 'text/csv',
        dialogTitle: 'Salvar log de auditoria',
        UTI: 'public.comma-separated-values-text',
    });
}
