import { apiRequest } from './http'

export type AssignMeToCompanyRequest = {
  companyId: string
}

export type CompanyResponse = {
  id: string
  name: string
  createdAt?: string | null
  updatedAt?: string | null
}

export type CompanyUserResponse = {
  id: string
  email: string
  fullName: string | null
  roles: string[]
}

export type CompanyDetailResponse = {
  id: string
  name: string
  usuariosRolEmpresa: CompanyUserResponse[]
  usuariosRolVendedor: CompanyUserResponse[]
  createdAt?: string | null
  updatedAt?: string | null
}

export type UserCompanyAssignmentResponse = {
  userId: string
  companyId: string
}

export async function assignMe(req: AssignMeToCompanyRequest) {
  return apiRequest<UserCompanyAssignmentResponse>('/api/v1/companies/assign-me', {
    method: 'POST',
    body: JSON.stringify(req),
  })
}

export async function myCompany() {
  return apiRequest<CompanyDetailResponse>('/api/v1/companies/my-company', {
    method: 'GET',
  })
}
