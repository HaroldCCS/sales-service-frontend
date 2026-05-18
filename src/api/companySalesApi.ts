import { apiRequest } from './http'
import type { MessageResponse } from './authApi'
import type { SpringPage } from './page'
import type { SaleResponse } from './adminSalesApi'

export type { SaleResponse } from './adminSalesApi'

export async function listMyCompanySales(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<SaleResponse>>(`/api/v1/company/sales?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function getMyCompanySale(id: string) {
  return apiRequest<SaleResponse>(`/api/v1/company/sales/${id}`, {
    method: 'GET',
  })
}

export async function approveSale(id: string) {
  return apiRequest<MessageResponse>(`/api/v1/company/sales/${id}/approve`, {
    method: 'POST',
  })
}

export async function denySale(id: string) {
  return apiRequest<MessageResponse>(`/api/v1/company/sales/${id}/deny`, {
    method: 'POST',
  })
}
