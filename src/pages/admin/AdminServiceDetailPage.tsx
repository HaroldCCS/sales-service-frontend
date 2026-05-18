import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import * as adminServicesApi from '../../api/adminServicesApi'

export default function AdminServiceDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const id = params.id

  const [loading, setLoading] = useState(false)
  const [item, setItem] = useState<adminServicesApi.ServiceItemResponse | null>(null)

  const [name, setName] = useState('')
  const [precio, setPrice] = useState('')
  const [comisionVendedor, setComisionVendedor] = useState('')
  const [feeMensualista, setFeeMensualista] = useState('')
  const [saving, setSaving] = useState(false)

  async function load() {
    if (!id) return
    setLoading(true)
    try {
      const res = await adminServicesApi.getService(id)
      setItem(res)
      setName(res.descripcion ?? '')
      setPrice(res.precio != null ? String(res.precio) : '')
      setComisionVendedor(res.comisionVendedor != null ? String(res.comisionVendedor) : '')
      setFeeMensualista(res.feeMensualista != null ? String(res.feeMensualista) : '')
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

  async function onSave(e: React.FormEvent) {
    e.preventDefault()
    if (!id) return

    const nextName = name.trim()
    const nextPrice = precio.trim() ? Number(precio) : undefined
    const nextComision = comisionVendedor.trim() ? Number(comisionVendedor) : undefined
    const nextFee = feeMensualista.trim() ? Number(feeMensualista) : undefined

    if (precio.trim() && !Number.isFinite(nextPrice)) {
      toast.error('Precio inválido')
      return
    }
    if (comisionVendedor.trim() && !Number.isFinite(nextComision)) {
      toast.error('Comisión inválida')
      return
    }
    if (feeMensualista.trim() && !Number.isFinite(nextFee)) {
      toast.error('Fee inválido')
      return
    }

    try {
      setSaving(true)
      await adminServicesApi.updateService(id, {
        descripcion: nextName || null,
        precio: nextPrice,
        comisionVendedor: nextComision,
        feeMensualista: nextFee,
      })
      toast.success('Servicio actualizado')
      await load()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible guardar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Detalle de servicio</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Admin</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/app/admin/services')}>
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
          <div className="text-xs font-medium text-(--color-text-muted)">ID</div>
          <div className="mt-1 text-sm">{item.id}</div>

          <form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={onSave}>
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm">Nombre</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm">Precio</label>
              <Input value={precio} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Comisión vendedor</label>
              <Input
                value={comisionVendedor}
                onChange={(e) => setComisionVendedor(e.target.value)}
                inputMode="decimal"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm">Fee mensualista</label>
              <Input
                value={feeMensualista}
                onChange={(e) => setFeeMensualista(e.target.value)}
                inputMode="decimal"
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar'}
              </Button>
            </div>
          </form>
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
