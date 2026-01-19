import { useState, type SVGProps } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import { useAppDispatch, useAppSelector } from '../app/hooks'
import { registerUser } from '../features/auth/authSlice'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import AuthLayout from '../components/auth/Auth.layout'

export default function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector((s) => s.auth.loading)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  // const [accountType, setAccountType] = useState<'SELLER' | 'COMPANY'>('SELLER')


  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!acceptedTerms) {
      toast.error('Debes aceptar los términos para continuar')
      return
    }

    try {
      await dispatch(
        registerUser({
          email,
          password,
          phoneCountryCode: '57',
          phoneNumber: phone,
          fullName: fullName ? fullName : undefined,
        }),
      ).unwrap()

      toast.success('Registro exitoso. Ahora puedes iniciar sesión.')
      navigate('/login', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No fue posible registrarse')
    }
  }

  return (
    <AuthLayout>
      <div className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white font-semibold">
              H
            </div>
            <div className="text-lg font-semibold">Harold Software</div>
          </div>

          <div className="mt-10">
            <h1 className="text-4xl font-semibold">Crea tu cuenta</h1>
            <p className="mt-3 text-base text-[var(--color-text-muted)]">
              Empieza a vender y ganar comisiones
            </p>
          </div>

          <div className="mt-6 text-sm text-[var(--color-text-muted)]">
            ¿Ya tienes cuenta?{' '}
            <Link className="font-medium text-[var(--color-primary)]" to="/login">
              Inicia sesión
            </Link>
          </div>

          {/* <div className="mt-8 rounded-xl bg-[rgba(17,24,39,0.04)] p-1">
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setAccountType('SELLER')}
                className={
                  accountType === 'SELLER'
                    ? 'flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-[var(--color-text)] shadow-sm'
                    : 'flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text-muted)]'
                }
              >
                <UserIcon className="h-4 w-4" />
                Vendedor
              </button>

              <button
                type="button"
                onClick={() => setAccountType('COMPANY')}
                className={
                  accountType === 'COMPANY'
                    ? 'flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-[var(--color-text)] shadow-sm'
                    : 'flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text-muted)]'
                }
              >
                <BuildingIcon className="h-4 w-4" />
                Empresa
              </button>
            </div>
          </div> */}

          <form className="mt-8 space-y-6" onSubmit={onSubmit}>
            <div>
              <label className="mb-1 block text-sm font-medium">Nombre completo</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)]">
                  <UserIcon className="h-4 w-4" />
                </div>
                <Input
                  className="pl-8"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Juan Pérez"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Teléfono</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)]">
                  <PhoneIcon className="h-4 w-4" />
                </div>
                <Input
                  className="pl-8"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="300 123 4567"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Correo electrónico</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)]">
                  <MailIcon className="h-4 w-4" />
                </div>
                <Input
                  className="pl-8"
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
              <label className="mb-1 block text-sm font-medium">Contraseña</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)]">
                  <LockIcon className="h-4 w-4" />
                </div>
                <Input
                  className="pl-8 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-3 flex items-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <EyeIcon className={"h-4 w-4" + (showPassword ? ' text-red-500' : '')} />
                </button>
              </div>
            </div>

            <label className="flex items-start gap-3 text-sm text-[var(--color-text-muted)]">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-[var(--input-border)]"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <span>
                Acepto los{' '}
                <button
                  type="button"
                  className="text-[var(--color-primary)] hover:underline"
                  onClick={() => toast.info('Funcionalidad pendiente')}
                >
                  términos de servicio
                </button>{' '}
                y la{' '}
                <button
                  type="button"
                  className="text-[var(--color-primary)] hover:underline"
                  onClick={() => toast.info('Funcionalidad pendiente')}
                >
                  política de privacidad
                </button>
              </span>
            </label>

            <Button
              type="submit"
              className="w-full rounded-xl py-3"
              disabled={loading || !acceptedTerms}
            >
              Crear cuenta
            </Button>
          </form>
        </div>
      </div>
    </AuthLayout>
  )
}


function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M16 10a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 21a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}



function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M8.5 3.5 6.2 4.2c-.8.2-1.4.9-1.5 1.7-.4 3.1.7 6.8 3.3 9.4 2.6 2.6 6.3 3.7 9.4 3.3.8-.1 1.5-.7 1.7-1.5l.7-2.3a1.8 1.8 0 0 0-1.1-2.2l-2.1-.8a1.8 1.8 0 0 0-2.1.6l-.6.9c-1.3-.6-2.7-1.6-3.8-2.7-1.1-1.1-2.1-2.5-2.7-3.8l.9-.6c.7-.5.9-1.4.6-2.1l-.8-2.1A1.8 1.8 0 0 0 8.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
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
