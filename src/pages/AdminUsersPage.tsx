import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'

import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchUsers, setUserEnabled, setUserRoles } from '../features/adminUsers/adminUsersSlice'
import Button from '../components/ui/Button'
import MultiSelect from '../components/ui/MultiSelect'
import Select from '../components/ui/Select'
import Switch from '../components/ui/Switch'

export default function AdminUsersPage() {
  const dispatch = useAppDispatch()
  const { users, loading, page, size, totalPages, rolesByUserId } = useAppSelector(
    (s) => s.adminUsers,
  )

  const [pageSize, setPageSize] = useState(size)
  const [savingRolesById, setSavingRolesById] = useState<Record<string, boolean>>({})

  const myRoles = useAppSelector((s) => s.auth.user?.roles ?? [])

  const roleOptions = useMemo(() => {
    const set = new Set<string>(['USER', 'ADMIN', ...myRoles])
    for (const u of users) {
      const roles = rolesByUserId[u.id]
      if (roles) roles.forEach((r) => set.add(r))
    }
    return Array.from(set)
  }, [myRoles, rolesByUserId, users])

  useEffect(() => {
    dispatch(fetchUsers({ page: 0, size: pageSize }))
  }, [dispatch, pageSize])

  async function onToggleEnabled(id: string, enabled: boolean) {
    try {
      await dispatch(setUserEnabled({ id, enabled })).unwrap()
      toast.success('Estado actualizado')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible actualizar el estado')
    }
  }

  async function onUpdateRoles(id: string, roles: string[]) {
    try {
      setSavingRolesById((prev) => ({ ...prev, [id]: true }))
      await dispatch(setUserRoles({ id, roles })).unwrap()
      toast.success('Roles actualizados')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible actualizar roles')
    } finally {
      setSavingRolesById((prev) => ({ ...prev, [id]: false }))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Administración de usuarios</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Lista paginada con edición rápida de estado y roles
          </p>
        </div>

        <div className="w-44">
          <div className="mb-1 text-xs text-[var(--color-text-muted)]">Tamaño página</div>
          <Select
            value={String(pageSize)}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 50].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-[var(--color-surface)]">
        <div className="overflow-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-[rgba(255,255,255,0.04)] text-xs uppercase text-[var(--color-text-muted)]">
              <tr>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Activo</th>
                <th className="px-4 py-3">Roles</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-[rgba(255,255,255,0.06)]">
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.fullName}</td>
                  <td className="px-4 py-3">
                    <Switch
                      checked={u.enabled}
                      onChange={(next) => onToggleEnabled(u.id, next)}
                      disabled={loading}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-2">
                      <MultiSelect
                        options={roleOptions
                          .slice()
                          .sort()
                          .map((r) => ({ value: r, label: r }))}
                        value={rolesByUserId[u.id] ?? u.roles ?? []}
                        disabled={loading || !!savingRolesById[u.id]}
                        onApply={(next) => onUpdateRoles(u.id, next)}
                      />
                      {savingRolesById[u.id] && (
                        <div className="text-xs text-[var(--color-text-muted)]">Guardando...</div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && users.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-sm text-[var(--color-text-muted)]" colSpan={4}>
                    No hay usuarios
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.06)] p-4">
          <div className="text-sm text-[var(--color-text-muted)]">
            Página {page + 1} de {Math.max(totalPages, 1)}
          </div>

          <div className="flex gap-2">
            <Button
              variant="secondary"
              disabled={loading || page <= 0}
              onClick={() => dispatch(fetchUsers({ page: page - 1, size: pageSize }))}
            >
              Anterior
            </Button>
            <Button
              variant="secondary"
              disabled={loading || totalPages === 0 || page >= totalPages - 1}
              onClick={() => dispatch(fetchUsers({ page: page + 1, size: pageSize }))}
            >
              Siguiente
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
