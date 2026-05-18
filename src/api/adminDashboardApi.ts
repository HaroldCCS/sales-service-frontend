import { apiRequest } from './http'

export type DashboardSummaryResponse = {
  totalVentas?: number
  aprobadas?: number
  pendientes?: number
  negadas?: number
  totalAprobado?: number
  totalComisionVendedorAprobada?: number
  totalFeeMensualistaAprobado?: number
}

export async function getAdminDashboard() {
  return apiRequest<DashboardSummaryResponse>('/api/v1/admin/dashboard', {
    method: 'GET',
  })
}
