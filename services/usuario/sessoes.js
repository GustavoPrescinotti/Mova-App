import { authenticatedRequest } from '../authenticatedApi';

// API session contract:
// GET    /sessoes/ativas          -> { sessoes: [{ id_sessao, dispositivo,
//                                      plataforma, ultimo_acesso, atual }] }
// POST   /sessoes/revogar-outras  -> { revogadas: number }
// DELETE /sessoes/:id             -> revokes exactly one remote device.
// The backend must invalidate the bound session/JWT transactionally. Any
// protected endpoint returning 401 then clears the device credential locally.

export async function listActiveSessions() {
    const response = await authenticatedRequest('/sessoes/ativas', { method: 'GET' });
    const sessions = Array.isArray(response) ? response : response?.sessoes || response?.sessions || [];

    return sessions.map((item) => ({
        id: item.id_sessao || item.session_id || item.id,
        deviceName: item.dispositivo || item.device_name || item.device || 'Dispositivo desconhecido',
        platform: item.plataforma || item.platform || '',
        lastActivity: item.ultimo_acesso || item.last_activity || item.updated_at || null,
        isCurrent: Boolean(item.atual || item.is_current || item.current),
    }));
}

export function revokeOtherSessions() {
    return authenticatedRequest('/sessoes/revogar-outras', { method: 'POST' });
}

export function revokeSession(sessionId) {
    return authenticatedRequest(`/sessoes/${encodeURIComponent(String(sessionId))}`, {
        method: 'DELETE',
    });
}
