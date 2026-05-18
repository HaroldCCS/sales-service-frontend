import { apiRequest } from './http'
import type { SpringPage } from './page'
import type { ServiceItemResponse } from './adminServicesApi'

export type { ServiceItemResponse } from './adminServicesApi'

export async function listVendorServices(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<ServiceItemResponse>>(`/api/v1/vendor/services?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function getVendorService(id: string) {
  return apiRequest<ServiceItemResponse>(`/api/v1/vendor/services/${id}`, {
    method: 'GET',
  })
}
