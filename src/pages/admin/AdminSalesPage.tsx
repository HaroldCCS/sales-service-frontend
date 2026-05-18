import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import * as adminSalesApi from '../../api/adminSalesApi'

export default function AdminSalesPage() {
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const [items, setItems] = useState<adminSalesApi.SaleResponse[]>([])

  async function load(nextPage = page, nextSize = size) {
    setLoading(true)
    try {
      const res = await adminSalesApi.listSales({ page: nextPage, size: nextSize })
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

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Ventas (Admin)</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Auditoría (solo lectura)</p>
        </div>

        <Button variant="secondary" onClick={() => load(page, size)} disabled={loading}>
          Recargar
        </Button>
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
        {items.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-5 shadow-sm"
          >
            <div className="text-xs font-medium text-(--color-text-muted)">Venta</div>
            <div className="mt-1 truncate text-lg font-semibold">{s.nombreCliente ?? 'Sin cliente'}</div>
            <div className="mt-1 text-xs text-(--color-text-muted)">ID: {s.id}</div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-[rgba(17,24,39,0.06)] px-3 py-1 text-xs font-medium">
                {s.estado ?? 'N/A'}
              </span>
              {s.servicioNombre && (
                <span className="inline-flex items-center rounded-full bg-[rgba(17,24,39,0.06)] px-3 py-1 text-xs font-medium">
                  {s.servicioNombre}
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
              <div>
                <div className="text-xs text-(--color-text-muted)">Precio</div>
                <div className="font-semibold">{s.precio ?? '-'}</div>
              </div>
              <div>
                <div className="text-xs text-(--color-text-muted)">Comisión</div>
                <div className="font-semibold">{s.comisionVendedor ?? '-'}</div>
              </div>
              <div>
                <div className="text-xs text-(--color-text-muted)">Fee</div>
                <div className="font-semibold">{s.feeMensualista ?? '-'}</div>
              </div>
            </div>

            <div className="mt-4">
              <Link to={`/app/admin/sales/${s.id}`}>
                <Button variant="secondary">Detalle</Button>
              </Link>
            </div>
          </div>
        ))}

        {!loading && items.length === 0 && (
          <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
            <div className="text-sm text-(--color-text-muted)">No hay ventas.</div>
          </div>
        )}
      </div>
    </div>
  )
}
