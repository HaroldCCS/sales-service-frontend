import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '../components/ui/Button'
import * as companiesApi from '../api/companiesApi'
import { ApiError } from '../api/http'

export default function MyCompanyPage() {
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [company, setCompany] = useState<companiesApi.CompanyDetailResponse | null>(null)
  const [notAssigned, setNotAssigned] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function run() {
      setLoading(true)
      setError(null)
      setNotAssigned(false)

      try {
        const res = await companiesApi.myCompany()
        if (cancelled) return
        setCompany(res)
      } catch (err) {
        if (cancelled) return
        if (err instanceof ApiError && err.status === 404) {
          setCompany(null)
          setNotAssigned(true)
          return
        }
        setError(err instanceof Error ? err.message : 'No fue posible cargar tu empresa')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()

    return () => {
      cancelled = true
    }
  }, [])

  console.log(company)
  const users = [...(company?.usuariosRolEmpresa || []), ...(company?.usuariosRolVendedor || [])]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Mi empresa</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">
            Detalle de tu empresa y usuarios asociados.
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/app/dashboard')}>
            Ir al dashboard
          </Button>
          <Button onClick={() => navigate('/app/onboarding/assign-company')}>
            Vincularme
          </Button>
        </div>
      </div>

      {loading && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-sm text-(--color-text-muted)">Cargando...</div>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-sm text-(--color-danger)">{error}</div>
        </div>
      )}

      {!loading && notAssigned && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-base font-semibold">No estás asignado a una empresa</div>
          <div className="mt-1 text-sm text-(--color-text-muted)">
            Para operar con servicios/ventas/dashboard, primero debes vincularte.
          </div>
          <div className="mt-4">
            <Button onClick={() => navigate('/app/onboarding/assign-company')}>Vincularme</Button>
          </div>
        </div>
      )}

      {!loading && !error && company && (
        <>
          <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
            <div className="text-xs font-medium text-(--color-text-muted)">Empresa</div>
            <div className="mt-2 text-2xl font-semibold">{company.name}</div>
            <div className="mt-2 text-sm text-(--color-text-muted)">ID: {company.id}</div>
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold">Usuarios ({users.length})</div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-5 shadow-sm"
                >
                  <div className="truncate font-semibold">{u.fullName || u.email}</div>
                  <div className="mt-1 truncate text-xs text-(--color-text-muted)">{u.email}</div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {(u.roles ?? []).map((r) => (
                      <span
                        key={r}
                        className="inline-flex items-center rounded-full bg-[rgba(17,24,39,0.06)] px-3 py-1 text-xs font-medium"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {users.length === 0 && (
                <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
                  <div className="text-sm text-(--color-text-muted)">No hay usuarios.</div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
