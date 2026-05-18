import { useEffect, useMemo, useState } from 'react'

import { useAppSelector } from '../app/hooks'
import * as adminDashboardApi from '../api/adminDashboardApi'
import * as companyDashboardApi from '../api/companyDashboardApi'
import * as vendorDashboardApi from '../api/vendorDashboardApi'

type Summary = adminDashboardApi.DashboardSummaryResponse

export default function DashboardPage() {
  const activeRole = useAppSelector((s) => s.auth.activeRole)

  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState<Summary | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!activeRole) return

    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        let res: Summary
        if (activeRole === 'ADMIN') {
          res = await adminDashboardApi.getAdminDashboard()
        } else if (activeRole === 'EMPRESA') {
          res = await companyDashboardApi.getCompanyDashboard()
        } else {
          res = await vendorDashboardApi.getVendorDashboard()
        }

        if (cancelled) return
        setSummary(res)
      } catch (err) {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'No fue posible cargar el dashboard')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [activeRole])

  const title =
    activeRole === 'ADMIN'
      ? 'Dashboard Admin'
      : activeRole === 'EMPRESA'
        ? 'Dashboard Empresa'
        : 'Dashboard Vendedor'

  const subtitle =
    activeRole === 'ADMIN'
      ? 'Métricas globales'
      : activeRole === 'EMPRESA'
        ? 'Métricas de tu empresa'
        : 'Métricas de tus ventas'

  const cards = useMemo(() => {
    const s = summary ?? {}

    const totalVentas = s.totalVentas ?? 0
    const aprobadas = s.aprobadas ?? 0
    const pendientes = s.pendientes ?? 0
    const negadas = s.negadas ?? 0
    const totalAprobado = s.totalAprobado ?? 0
    const totalComision = s.totalComisionVendedorAprobada ?? 0
    const totalFee = s.totalFeeMensualistaAprobado ?? 0

    return [
      { t: 'Total ventas', v: String(totalVentas), s: 'Todas (cualquier estado)' },
      { t: 'Aprobadas', v: String(aprobadas), s: 'Cuenta para totales aprobados' },
      { t: 'Pendientes', v: String(pendientes), s: 'En espera de decisión' },
      { t: 'Negadas', v: String(negadas), s: 'No cuenta para totales aprobados' },
      { t: 'Total $ aprobado', v: String(totalAprobado), s: 'Suma de precio aprobado' },
      { t: 'Comisión vendedor aprobada', v: String(totalComision), s: 'Suma comisiones aprobadas' },
      { t: 'Fee mensualista aprobado', v: String(totalFee), s: 'Suma fees aprobados' },
    ]
  }, [summary])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">{subtitle}</p>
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

      {!loading && !error && (
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.t}
              className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-4 shadow-sm"
            >
              <div className="text-xs font-medium text-(--color-text-muted)">{c.t}</div>
              <div className="mt-2 text-2xl font-semibold">{c.v}</div>
              <div className="mt-1 text-xs text-(--color-text-muted)">{c.s}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
