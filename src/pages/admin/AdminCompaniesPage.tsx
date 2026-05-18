import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import * as adminCompaniesApi from '../../api/adminCompaniesApi'

export default function AdminCompaniesPage() {
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const [companies, setCompanies] = useState<adminCompaniesApi.CompanyResponse[]>([])

  const [createOpen, setCreateOpen] = useState(false)
  const [createName, setCreateName] = useState('')

  async function load(nextPage = page, nextSize = size) {
    setLoading(true)
    try {
      const res = await adminCompaniesApi.listCompanies({ page: nextPage, size: nextSize })
      setCompanies(res.content)
      setTotalPages(res.totalPages)
      setPage(res.number)
      setSize(res.size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible cargar empresas')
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
    const name = createName.trim()
    if (!name) return

    try {
      setLoading(true)
      await adminCompaniesApi.createCompany({ name })
      toast.success('Empresa creada')
      setCreateName('')
      setCreateOpen(false)
      await load(0, size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible crear la empresa')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(id: string) {
    const ok = window.confirm('¿Eliminar empresa?')
    if (!ok) return

    try {
      setLoading(true)
      await adminCompaniesApi.deleteCompany(id)
      toast.success('Empresa eliminada')
      await load(page, size)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible eliminar la empresa')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Empresas</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">CRUD de empresas</p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => load(page, size)} disabled={loading}>
            Recargar
          </Button>
          <Button onClick={() => setCreateOpen((v) => !v)} disabled={loading}>
            {createOpen ? 'Cerrar' : 'Crear empresa'}
          </Button>
        </div>
      </div>

      {createOpen && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <form className="flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={onCreate}>
            <div className="flex-1">
              <label className="mb-1 block text-sm">Nombre</label>
              <Input value={createName} onChange={(e) => setCreateName(e.target.value)} required />
            </div>
            <Button type="submit" disabled={loading}>
              Crear
            </Button>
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
        {companies.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-5 shadow-sm"
          >
            <div className="text-xs font-medium text-(--color-text-muted)">Empresa</div>
            <div className="mt-1 truncate text-lg font-semibold">{c.name}</div>
            <div className="mt-1 text-xs text-(--color-text-muted)">ID: {c.id}</div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link to={`/app/admin/companies/${c.id}`}>
                <Button variant="secondary">Detalle</Button>
              </Link>
              <Button variant="danger" onClick={() => onDelete(c.id)} disabled={loading}>
                Eliminar
              </Button>
            </div>
          </div>
        ))}

        {!loading && companies.length === 0 && (
          <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
            <div className="text-sm text-(--color-text-muted)">No hay empresas.</div>
          </div>
        )}
      </div>
    </div>
  )
}
