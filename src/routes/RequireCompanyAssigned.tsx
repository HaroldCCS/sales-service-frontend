import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

import { useAppSelector } from '../app/hooks'
import * as companiesApi from '../api/companiesApi'
import { ApiError } from '../api/http'

export default function RequireCompanyAssigned() {
  const location = useLocation()
  const activeRole = useAppSelector((s) => s.auth.activeRole)
  const authLoading = useAppSelector((s) => s.auth.loading)

  const [loading, setLoading] = useState(false)
  const [assigned, setAssigned] = useState<boolean | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (authLoading) return
    if (!activeRole) return

    if (activeRole === 'ADMIN') {
      setAssigned(true)
      setError(null)
      setLoading(false)
      return
    }

    let cancelled = false

    async function run() {
      setLoading(true)
      setError(null)
      try {
        await companiesApi.myCompany()
        if (cancelled) return
        setAssigned(true)
      } catch (err) {
        if (cancelled) return
        if (err instanceof ApiError && err.status === 404) {
          setAssigned(false)
          return
        }
        setError(err instanceof Error ? err.message : 'No fue posible validar tu empresa')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()

    return () => {
      cancelled = true
    }
  }, [activeRole, authLoading])

  if (authLoading || !activeRole || loading) {
    return (
      <div className="rounded-xl bg-(--color-surface) p-6">
        <div className="text-sm text-(--color-text-muted)">Cargando...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl bg-(--color-surface) p-6">
        <div className="text-sm text-(--color-danger)">{error}</div>
      </div>
    )
  }

  if (assigned === false) {
    return <Navigate to="/app/onboarding/assign-company" replace state={{ from: location }} />
  }

  return <Outlet />
}
