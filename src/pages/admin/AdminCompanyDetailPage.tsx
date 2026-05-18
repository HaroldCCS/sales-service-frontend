import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import * as adminCompaniesApi from '../../api/adminCompaniesApi'

type CompanyUser = NonNullable<adminCompaniesApi.CompanyDetailResponse['users']>[number]

export default function AdminCompanyDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const id = params.id

  const [loading, setLoading] = useState(false)
  const [detail, setDetail] = useState<adminCompaniesApi.CompanyDetailResponse | null>(null)

  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  async function load() {
    if (!id) return
    setLoading(true)
    try {
      const res = await adminCompaniesApi.getCompanyDetail(id)
      setDetail(res)
      setName(res.name)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible cargar la empresa')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const users = useMemo(() => detail?.users ?? [], [detail?.users])

  async function onSave(e: React.FormEvent) {
    e.preventDefault()
    if (!id) return

    const nextName = name.trim()
    if (!nextName) return

    try {
      setSaving(true)
      await adminCompaniesApi.updateCompany(id, { name: nextName })
      toast.success('Empresa actualizada')
      await load()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible actualizar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Detalle de empresa</h1>
          <p className="mt-1 text-sm text-(--color-text-muted)">Incluye usuarios por rol</p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/app/admin/companies')}>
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

      {!loading && detail && (
        <>
          <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
            <div className="text-xs font-medium text-(--color-text-muted)">Empresa</div>
            <div className="mt-2 text-2xl font-semibold">{detail.name}</div>
            <div className="mt-1 text-sm text-(--color-text-muted)">ID: {detail.id}</div>

            <form className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={onSave}>
              <div className="flex-1">
                <label className="mb-1 block text-sm">Nombre</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <Button type="submit" disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar'}
              </Button>
            </form>
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold">Usuarios ({users.length})</div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {users.map((u: CompanyUser) => (
                <div
                  key={u.id}
                  className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-5 shadow-sm"
                >
                  <div className="truncate font-semibold">{u.fullName || u.email}</div>
                  <div className="mt-1 truncate text-xs text-(--color-text-muted)">{u.email}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(u.roles ?? []).map((r: string) => (
                      <span
                        key={r}
                        className="inline-flex items-center rounded-full bg-[rgba(17,24,39,0.06)] px-3 py-1 text-xs font-medium"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {users.length === 0 && (
                <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
                  <div className="text-sm text-(--color-text-muted)">No hay usuarios.</div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {!loading && !detail && (
        <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
          <div className="text-sm text-(--color-text-muted)">No encontrado.</div>
        </div>
      )}
    </div>
  )
}
