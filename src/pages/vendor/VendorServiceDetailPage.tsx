import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import * as vendorServicesApi from '../../api/vendorServicesApi'

export default function VendorServiceDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const id = params.id

  const [loading, setLoading] = useState(false)
  const [item, setItem] = useState<vendorServicesApi.ServiceItemResponse | null>(null)

  async function load() {
    if (!id) return
    setLoading(true)
    try {
      const res = await vendorServicesApi.getVendorService(id)
      setItem(res)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible cargar el servicio')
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
          <h1 className="text-2xl font-semibold">Detalle de servicio</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Vendedor (solo lectura)</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/app/vendor/services')}>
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

      {!loading && item && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-xs font-medium text-(--color-text-muted)">Nombre</div>
          <div className="mt-1 text-xl font-semibold">{item.descripcion ?? '-'}</div>
          <div className="mt-1 text-xs text-(--color-text-muted)">ID: {item.id}</div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <div>
              <div className="text-xs text-(--color-text-muted)">Precio</div>
              <div className="font-semibold">{item.precio ?? '-'}</div>
            </div>
            <div>
              <div className="text-xs text-(--color-text-muted)">Comisión</div>
              <div className="font-semibold">{item.comisionVendedor ?? '-'}</div>
            </div>
            <div>
              <div className="text-xs text-(--color-text-muted)">Fee</div>
              <div className="font-semibold">{item.feeMensualista ?? '-'}</div>
            </div>
          </div>

          <div className="mt-4">
            <Button onClick={() => navigate(`/app/vendor/sales/new?serviceId=${encodeURIComponent(item.id)}`)}>
              Vender este servicio
            </Button>
          </div>
        </div>
      )}

      {!loading && !item && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-sm text-(--color-text-muted)">No encontrado.</div>
        </div>
      )}
    </div>
  )
}
