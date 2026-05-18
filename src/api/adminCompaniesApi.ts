import { apiRequest } from './http'
import type { MessageResponse } from './authApi'
import type { SpringPage } from './page'
import type { CompanyDetailResponse, CompanyResponse } from './companiesApi'

export type { CompanyDetailResponse, CompanyResponse } from './companiesApi'

export type CompanyCreateRequest = {
  name: string
}

export type CompanyUpdateRequest = {
  name: string
}

export async function listCompanies(params: { page: number; size: number }) {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })

  return apiRequest<SpringPage<CompanyResponse>>(`/api/v1/admin/companies?${qs.toString()}`, {
    method: 'GET',
  })
}

export async function createCompany(req: CompanyCreateRequest) {
  return apiRequest<CompanyResponse>('/api/v1/admin/companies', {
    method: 'POST',
    body: JSON.stringify(req),
  })
}

export async function getCompany(id: string) {
  return apiRequest<CompanyResponse>(`/api/v1/admin/companies/${id}`, {
    method: 'GET',
  })
}

export async function getCompanyDetail(id: string) {
  return apiRequest<CompanyDetailResponse>(`/api/v1/admin/companies/${id}/detail`, {
    method: 'GET',
  })
}

export async function updateCompany(id: string, req: CompanyUpdateRequest) {
  return apiRequest<MessageResponse>(`/api/v1/admin/companies/${id}`, {
    method: 'PUT',
    body: JSON.stringify(req),
  })
}

export async function deleteCompany(id: string) {
  return apiRequest<MessageResponse>(`/api/v1/admin/companies/${id}`, {
    method: 'DELETE',
  })
}
