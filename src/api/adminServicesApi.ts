import { apiRequest } from './http'
import type { MessageResponse } from './authApi'
import type { SpringPage } from './page'

export type ServiceItemResponse = {
  id: string
  companyId?: string
  descripcion?: string | null
  precio?: number
  comisionVendedor?: number
  feeMensualista?: number
  status?: string
  createdAt?: string
  updatedAt?: string
}

export type ServiceItemCreateRequest = {
  companyId: string
  descripcion?: string | null
  precio: number
  comisionVendedor: number
  feeMensualista: number
  status?: string
}

export type ServiceItemUpdateRequest = {
  descripcion?: string | null
  precio?: number
  comisionVendedor?: number
  feeMensualista?: number
  status?: string
}

export async function listServices(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<ServiceItemResponse>>(`/api/v1/admin/services?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function createService(req: ServiceItemCreateRequest) {
  return apiRequest<ServiceItemResponse>('/api/v1/admin/services', {
    method: 'POST',
    body: JSON.stringify(req),
  })
}

export async function getService(id: string) {
  return apiRequest<ServiceItemResponse>(`/api/v1/admin/services/${id}`, {
    method: 'GET',
  })
}

export async function updateService(id: string, req: ServiceItemUpdateRequest) {
  return apiRequest<MessageResponse>(`/api/v1/admin/services/${id}`, {
    method: 'PUT',
    body: JSON.stringify(req),
  })
}

export async function deleteService(id: string) {
  return apiRequest<MessageResponse>(`/api/v1/admin/services/${id}`, {
    method: 'DELETE',
  })
}
