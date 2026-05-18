import { apiRequest } from './http'
import type { DashboardSummaryResponse } from './adminDashboardApi'

export async function getCompanyDashboard() {
  return apiRequest<DashboardSummaryResponse>('/api/v1/company/dashboard', {
    method: 'GET',
  })
}
