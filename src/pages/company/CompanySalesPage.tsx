import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import * as companySalesApi from '../../api/companySalesApi'

type Filter = 'all' | 'PENDIENTE' | 'APROBADA' | 'NEGADA'

export default function CompanySalesPage() {
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const [items, setItems] = useState<companySalesApi.SaleResponse[]>([])

  const [filter, setFilter] = useState<Filter>('all')

  async function load(nextPage = page, nextSize = size) {
    setLoading(true)
    try {
      const res = await companySalesApi.listMyCompanySales({ page: nextPage, size: nextSize })
      setItems(res.content)
      setTotalPages(res.totalPages)
      setPage(res.number)
      setSize(res.size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible cargar ventas')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load(0, size)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size])

  const filtered = useMemo(() => {
    if (filter === 'all') return items
    return items.filter((x) => (x.estado ?? '').toUpperCase() === filter)
  }, [filter, items])

  async function onApprove(id: string) {
    try {
      setLoading(true)
      await companySalesApi.approveSale(id)
      toast.success('Venta aprobada')
      await load(page, size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible aprobar')
    } finally {
      setLoading(false)
    }
  }

  async function onDeny(id: string) {
    try {
      setLoading(true)
      await companySalesApi.denySale(id)
      toast.success('Venta negada')
      await load(page, size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible negar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Ventas</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Aprobar / negar ventas</p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => load(page, size)} disabled={loading}>
            Recargar
          </Button>
          <Select value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className="h-10 rounded-xl">
            <option value="all">Todas</option>
            <option value="PENDIENTE">Pendientes</option>
            <option value="APROBADA">Aprobadas</option>
            <option value="NEGADA">Negadas</option>
          </Select>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-(--color-text-muted)">
          Página {page + 1} de {Math.max(totalPages, 1)}
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={String(size)}
            onChange={(e) => setSize(Number(e.target.value))}
            className="h-10 rounded-xl max-w-[90px]"
          >
            {[5, 10, 20, 50].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
          <Button
            variant="secondary"
            disabled={loading || page <= 0}
            onClick={() => load(page - 1, size)}
          >
            Anterior
          </Button>
          <Button
            variant="secondary"
            disabled={loading || totalPages === 0 || page >= totalPages - 1}
            onClick={() => load(page + 1, size)}
          >
            Siguiente
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => {
          const estado = (s.estado ?? '').toUpperCase()
          const isPending = estado === 'PENDIENTE'

          return (
            <div
              key={s.id}
              className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-5 shadow-sm"
            >
              <div className="text-xs font-medium text-(--color-text-muted)">Venta</div>
              <div className="mt-1 truncate text-lg font-semibold">{s.nombreCliente ?? 'Sin cliente'}</div>
              <div className="mt-1 text-xs text-(--color-text-muted)">ID: {s.id}</div>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-[rgba(17,24,39,0.06)] px-3 py-1 text-xs font-medium">
                  {estado || 'N/A'}
                </span>
                {s.servicioNombre && (
                  <span className="inline-flex items-center rounded-full bg-[rgba(17,24,39,0.06)] px-3 py-1 text-xs font-medium">
                    {s.servicioNombre}
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/app/company/sales/${s.id}`}>
                  <Button variant="secondary">Detalle</Button>
                </Link>

                {isPending && (
                  <>
                    <Button onClick={() => onApprove(s.id)} disabled={loading}>
                      Aprobar
                    </Button>
                    <Button variant="danger" onClick={() => onDeny(s.id)} disabled={loading}>
                      Negar
                    </Button>
                  </>
                )}
              </div>
            </div>
          )
        })}

        {!loading && filtered.length === 0 && (
          <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
            <div className="text-sm text-(--color-text-muted)">No hay ventas.</div>
          </div>
        )}
      </div>
    </div>
  )
}
