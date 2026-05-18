import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import * as vendorSalesApi from '../../api/vendorSalesApi'

export default function VendorSaleDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const id = params.id

  const [loading, setLoading] = useState(false)
  const [sale, setSale] = useState<vendorSalesApi.SaleResponse | null>(null)

  async function load() {
    if (!id) return
    setLoading(true)
    try {
      const res = await vendorSalesApi.getMySale(id)
      setSale(res)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible cargar la venta')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Detalle de mi venta</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Vendedor</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/app/vendor/sales')}>
            Volver
          </Button>
          <Button variant="secondary" onClick={load} disabled={loading}>
            Recargar
          </Button>
        </div>
      </div>

      {loading && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-sm text-(--color-text-muted)">Cargando...</div>
        </div>
      )}

      {!loading && sale && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-xs font-medium text-(--color-text-muted)">ID</div>
              <div className="mt-1 text-sm">{sale.id}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-(--color-text-muted)">Estado</div>
              <div className="mt-1 text-sm font-semibold">{(sale.estado ?? '-').toUpperCase()}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-(--color-text-muted)">Cliente</div>
              <div className="mt-1 text-sm font-semibold">{sale.nombreCliente ?? '-'}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-(--color-text-muted)">Servicio</div>
              <div className="mt-1 text-sm">{sale.servicioNombre ?? sale.servicioId ?? '-'}</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <div>
              <div className="text-xs text-(--color-text-muted)">Precio</div>
              <div className="font-semibold">{sale.precio ?? '-'}</div>
            </div>
            <div>
              <div className="text-xs text-(--color-text-muted)">Comisión</div>
              <div className="font-semibold">{sale.comisionVendedor ?? '-'}</div>
            </div>
            <div>
              <div className="text-xs text-(--color-text-muted)">Fee</div>
              <div className="font-semibold">{sale.feeMensualista ?? '-'}</div>
            </div>
          </div>
        </div>
      )}

      {!loading && !sale && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-sm text-(--color-text-muted)">No encontrado.</div>
        </div>
      )}
    </div>
  )
}
