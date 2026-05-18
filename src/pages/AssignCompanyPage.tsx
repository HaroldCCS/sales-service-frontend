import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import * as companiesApi from '../api/companiesApi'
import { ApiError } from '../api/http'

export default function AssignCompanyPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const fromPath = useMemo(() => {
    const st = location.state as { from?: Location } | null
    const maybe = st?.from && typeof st.from === 'object' ? (st.from as unknown as { pathname?: string }).pathname : undefined
    return maybe || '/app/dashboard'
  }, [location.state])

  const [companyId, setCompanyId] = useState('')
  const [saving, setSaving] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    const id = companyId.trim()
    if (!id) return

    try {
      setSaving(true)
      await companiesApi.assignMe({ companyId: id })
      toast.success('Asignación realizada')
      navigate(fromPath, { replace: true })
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.error('Ya estás asignado a una empresa')
        return
      }
      toast.error(err instanceof Error ? err.message : 'No fue posible asignarte a la empresa')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Vincularme a una empresa</h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">
          Necesitas estar asignado a una empresa para operar.
        </p>
      </div>

      <div className="rounded-2xl border border-[rgba(17,24,39,0.08)] bg-(--color-surface) p-6 shadow-sm">
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-1 block text-sm">Company ID</label>
            <Input
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              placeholder="Ej: 5f9c..."
              required
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="submit" disabled={saving}>
              {saving ? 'Guardando...' : 'Vincularme'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={saving}
              onClick={() => navigate('/app/company/my')}
            >
              Ver mi empresa
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
