import { Navigate, Outlet } from 'react-router-dom'

import { useAppSelector } from '../app/hooks'

export default function RequireRole(props: { allowed: string[]; redirectTo?: string }) {
  const activeRole = useAppSelector((s) => s.auth.activeRole)

  if (!activeRole) {
    return <Navigate to={props.redirectTo ?? '/app/dashboard'} replace />
  }

  if (!props.allowed.includes(activeRole)) {
    return <Navigate to={props.redirectTo ?? '/app/dashboard'} replace />
  }

  return <Outlet />
}
