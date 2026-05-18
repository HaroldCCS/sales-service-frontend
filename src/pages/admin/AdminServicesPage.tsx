import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import * as adminServicesApi from '../../api/adminServicesApi'

export default function AdminServicesPage() {
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const [items, setItems] = useState<adminServicesApi.ServiceItemResponse[]>([])

  const [createOpen, setCreateOpen] = useState(false)
  const [companyId, setCompanyId] = useState('')
  const [name, setName] = useState('')
  const [precio, setPrice] = useState('')
  const [comisionVendedor, setComisionVendedor] = useState('')
  const [feeMensualista, setFeeMensualista] = useState('')

  async function load(nextPage = page, nextSize = size) {
    setLoading(true)
    try {
      const res = await adminServicesApi.listServices({ page: nextPage, size: nextSize })
      setItems(res.content)
      setTotalPages(res.totalPages)
      setPage(res.number)
      setSize(res.size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible cargar servicios')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load(0, size)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size])

  async function onCreate(e: React.FormEvent) {
    e.preventDefault()

    const nextCompanyId = companyId.trim()
    const nextName = name.trim()

    const nextPrice = Number(precio)
    const nextComision = Number(comisionVendedor)
    const nextFee = Number(feeMensualista)

    if (!nextCompanyId || !nextName) return
    if (!Number.isFinite(nextPrice) || !Number.isFinite(nextComision) || !Number.isFinite(nextFee)) {
      toast.error('Valores numéricos inválidos')
      return
    }

    try {
      setLoading(true)
      await adminServicesApi.createService({
        companyId: nextCompanyId,
        descripcion: nextName || null,
        precio: nextPrice,
        comisionVendedor: nextComision,
        feeMensualista: nextFee,
      })
      toast.success('Servicio creado')
      setCreateOpen(false)
      setCompanyId('')
      setName('')
      setPrice('')
      setComisionVendedor('')
      setFeeMensualista('')
      await load(0, size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible crear el servicio')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(id: string) {
    const ok = window.confirm('¿Eliminar servicio?')
    if (!ok) return

    try {
      setLoading(true)
      await adminServicesApi.deleteService(id)
      toast.success('Servicio eliminado')
      await load(page, size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible eliminar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Servicios (Admin)</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Catálogo global por empresa</p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => load(page, size)} disabled={loading}>
            Recargar
          </Button>
          <Button onClick={() => setCreateOpen((v) => !v)} disabled={loading}>
            {createOpen ? 'Cerrar' : 'Crear servicio'}
          </Button>
        </div>
      </div>

      {createOpen && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <form className="grid gap-3 md:grid-cols-2" onSubmit={onCreate}>
            <div>
              <label className="mb-1 block text-sm">Company ID</label>
              <Input value={companyId} onChange={(e) => setCompanyId(e.target.value)} required />
            </div>
            <div>
              <label className="mb-1 block text-sm">Nombre</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="mb-1 block text-sm">Precio</label>
              <Input value={precio} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" required />
            </div>
            <div>
              <label className="mb-1 block text-sm">Comisión vendedor</label>
              <Input
                value={comisionVendedor}
                onChange={(e) => setComisionVendedor(e.target.value)}
                inputMode="decimal"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm">Fee mensualista</label>
              <Input
                value={feeMensualista}
                onChange={(e) => setFeeMensualista(e.target.value)}
                inputMode="decimal"
                required
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" disabled={loading}>
                Crear
              </Button>
            </div>
          </form>
        </div>
      )}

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
            <div className="text-xs font-medium text-(--color-text-muted)">Servicio</div>
            <div className="mt-1 truncate text-lg font-semibold">{s.descripcion ?? 'Sin nombre'}</div>
            <div className="mt-1 text-xs text-(--color-text-muted)">ID: {s.id}</div>
            {s.companyId && (
              <div className="mt-1 text-xs text-(--color-text-muted)">CompanyId: {s.companyId}</div>
            )}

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

            <div className="mt-4 flex flex-wrap gap-2">
              <Link to={`/app/admin/services/${s.id}`}>
                <Button variant="secondary">Detalle</Button>
              </Link>
              <Button variant="danger" onClick={() => onDelete(s.id)} disabled={loading}>
                Eliminar
              </Button>
            </div>
          </div>
        ))}

        {!loading && items.length === 0 && (
          <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
            <div className="text-sm text-(--color-text-muted)">No hay servicios.</div>
          </div>
        )}
      </div>
    </div>
  )
}
