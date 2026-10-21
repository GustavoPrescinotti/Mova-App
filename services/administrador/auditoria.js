import { authenticatedRequest } from '../authenticatedApi';

function queryString(filters = {}) {
    const params = [];

    Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && String(value).trim() !== '') {
            params.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
        }
    });

    return params.length ? `?${params.join('&')}` : '';
}

export function listAuditEvents(filters = {}) {
    return authenticatedRequest(`/auditoria${queryString(filters)}`, {
        method: 'GET',
    });
}
