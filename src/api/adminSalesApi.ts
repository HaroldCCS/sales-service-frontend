import { apiRequest } from './http'
import type { SpringPage } from './page'

export type SaleResponse = {
  id: string
  estado?: string
  nombreCliente?: string
  servicioId?: string
  servicioNombre?: string
  precio?: number
  comisionVendedor?: number
  feeMensualista?: number
  createdAt?: string
}

export async function listSales(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<SaleResponse>>(`/api/v1/admin/sales?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function getSale(id: string) {
  return apiRequest<SaleResponse>(`/api/v1/admin/sales/${id}`, {
    method: 'GET',
  })
}
