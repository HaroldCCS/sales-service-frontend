import { useState, type SVGProps } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import { useAppDispatch, useAppSelector } from '../app/hooks'
import { loginUser } from '../features/auth/authSlice'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import AuthLayout from '../components/auth/Auth.layout'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector((s) => s.auth.loading)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)


  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    try {
      await dispatch(loginUser({ email, password })).unwrap()
      toast.success('Bienvenido')
      navigate('/app/dashboard', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible iniciar sesión')
    }
  }

  return (
    <AuthLayout>
      <div className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          {/* <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              <span className="text-lg">←</span>
              Volver al inicio
            </Link> */}

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white font-semibold">
              H
            </div>
            <div className="text-lg font-semibold">Harold Software</div>
          </div>

          <div className="mt-8">
            <h1 className="text-3xl font-semibold">Inicia sesión</h1>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              Accede a tu panel de control
            </p>
          </div>

          <div className="mt-3 text-sm text-[var(--color-text-muted)]">
            ¿No tienes cuenta?{' '}
            <Link className="font-medium text-[var(--color-primary)]" to="/register">
              Regístrate
            </Link>
          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium">Correo electrónico</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)]">
                  <MailIcon className="h-4 w-4" />
                </div>
                <Input
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Contraseña</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)]">
                  <LockIcon className="h-4 w-4" />
                </div>
                <Input
                  className="pl-10 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-3 flex items-center text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <EyeIcon className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 text-right">
                <button
                  type="button"
                  className="text-sm text-[var(--color-primary)] hover:underline"
                  onClick={() => toast.info('Funcionalidad pendiente')}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full rounded-lg py-3"
              disabled={loading}
            >
              Iniciar sesión
            </Button>
          </form>
        </div>
      </div>
    </AuthLayout>
  )
}

function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 6h16v12H4V6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6.5 11h11v10h-11V11Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function EyeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}
