import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import * as vendorSalesApi from '../../api/vendorSalesApi'
import * as vendorServicesApi from '../../api/vendorServicesApi'

export default function VendorSaleCreatePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const preselectedServiceId = params.get('serviceId')

  const [loading, setLoading] = useState(false)
  const [services, setServices] = useState<vendorServicesApi.ServiceItemResponse[]>([])

  const [nombreCliente, setNombreCliente] = useState('')
  const [servicioId, setServicioId] = useState(preselectedServiceId ?? '')

  useEffect(() => {
    let cancelled = false

    async function loadServices() {
      setLoading(true)
      try {
        const res = await vendorServicesApi.listVendorServices({ page: 0, size: 50 })
        if (cancelled) return
        setServices(res.content)
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'No fue posible cargar servicios')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadServices()

    return () => {
      cancelled = true
    }
  }, [])

  const canSubmit = useMemo(() => {
    return nombreCliente.trim().length > 0 && servicioId.trim().length > 0
  }, [nombreCliente, servicioId])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return

    try {
      setLoading(true)
      await vendorSalesApi.createSale({ nombreCliente: nombreCliente.trim(), servicioId: servicioId.trim() })
      toast.success('Venta creada (PENDIENTE)')
      navigate('/app/vendor/sales', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible crear la venta')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Crear venta</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Vendedor</p>
        </div>
        <Button variant="secondary" onClick={() => navigate('/app/vendor/sales')}>
          Volver
        </Button>
      </div>

      <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-1 block text-sm">Nombre del cliente</label>
            <Input value={nombreCliente} onChange={(e) => setNombreCliente(e.target.value)} required />
          </div>

          <div>
            <label className="mb-1 block text-sm">Servicio</label>
            <Select value={servicioId} onChange={(e) => setServicioId(e.target.value)} className="h-10 rounded-xl" required>
              <option value="">Selecciona un servicio</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.descripcion ?? s.id}
                </option>
              ))}
            </Select>
          </div>

          <Button type="submit" disabled={!canSubmit || loading}>
            {loading ? 'Guardando...' : 'Crear venta'}
          </Button>
        </form>
      </div>
    </div>
  )
}
