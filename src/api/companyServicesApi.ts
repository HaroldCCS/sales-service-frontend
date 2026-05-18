import { apiRequest } from './http'
import type { MessageResponse } from './authApi'
import type { SpringPage } from './page'
import type { ServiceItemResponse, ServiceItemUpdateRequest } from './adminServicesApi'

export type { ServiceItemResponse } from './adminServicesApi'

export type ServiceItemCreateForMyCompanyRequest = {
  descripcion?: string | null
  precio: number
  comisionVendedor: number
  feeMensualista: number
  estado: 'ACTIVO' | 'INACTIVO'
}

export async function listMyCompanyServices(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<ServiceItemResponse>>(`/api/v1/company/services?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function createMyCompanyService(req: ServiceItemCreateForMyCompanyRequest) {
  return apiRequest<ServiceItemResponse>('/api/v1/company/services', {
    method: 'POST',
    body: JSON.stringify(req),
  })
}

export async function updateMyCompanyService(id: string, req: ServiceItemUpdateRequest) {
  return apiRequest<MessageResponse>(`/api/v1/company/services/${id}`, {
    method: 'PUT',
    body: JSON.stringify(req),
  })
}

export async function deleteMyCompanyService(id: string) {
  return apiRequest<MessageResponse>(`/api/v1/company/services/${id}`, {
    method: 'DELETE',
  })
}
