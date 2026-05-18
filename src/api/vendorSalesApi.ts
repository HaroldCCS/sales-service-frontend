import { apiRequest } from './http'
import type { SpringPage } from './page'
import type { SaleResponse } from './adminSalesApi'

export type { SaleResponse } from './adminSalesApi'

export type SaleCreateRequest = {
  nombreCliente: string
  servicioId: string
}

export async function listMySales(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<SaleResponse>>(`/api/v1/vendor/sales?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function getMySale(id: string) {
  return apiRequest<SaleResponse>(`/api/v1/vendor/sales/${id}`, {
    method: 'GET',
  })
}

export async function createSale(req: SaleCreateRequest) {
  return apiRequest<SaleResponse>('/api/v1/vendor/sales', {
    method: 'POST',
    body: JSON.stringify(req),
  })
}
