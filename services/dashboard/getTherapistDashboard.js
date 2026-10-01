import { authenticatedRequest } from '../authenticatedApi';

export async function getTherapistDashboard() {
    return authenticatedRequest('/dashboard/resumo', {
        method: 'GET',
    });
}
