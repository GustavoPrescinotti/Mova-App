import { authenticatedRequest } from '../authenticatedApi';

export async function getPatientDashboard() {
    return authenticatedRequest('/dashboard/paciente/resumo', {
        method: 'GET',
    });
}
