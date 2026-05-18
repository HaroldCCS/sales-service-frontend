import { apiRequest } from './http'
import type { DashboardSummaryResponse } from './adminDashboardApi'

export async function getVendorDashboard() {
  return apiRequest<DashboardSummaryResponse>('/api/v1/vendor/dashboard', {
    method: 'GET',
  })
}
