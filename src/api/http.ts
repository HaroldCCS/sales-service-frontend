type AuthHandlers = {
  getAccessToken: () => string | null
  getRefreshToken: () => string | null
  setTokens: (args: {
    accessToken: string
    refreshToken: string | null
    activeRole: string | null
  }) => void
  logout: () => void
}

 export class ApiError extends Error {
   status: number

   constructor(message: string, status: number) {
     super(message)
     this.name = 'ApiError'
     this.status = status
   }
 }

let authHandlers: AuthHandlers | null = null

export function initAuthHandlers(handlers: AuthHandlers) {
  authHandlers = handlers
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  ''

function normalizeUrl(path: string) {
  if (API_BASE_URL.endsWith('/') && path.startsWith('/')) {
    return `${API_BASE_URL.slice(0, -1)}${path}`
  }
  return `${API_BASE_URL}${path}`
}

async function readErrorMessage(res: Response) {
  const contentType = res.headers.get('content-type') ?? ''

  if (contentType.includes('application/json')) {
    const data = (await res.json().catch(() => null)) as unknown
    if (
      data &&
      typeof data === 'object' &&
      'message' in data &&
      typeof (data as { message?: unknown }).message === 'string'
    ) {
      return (data as { message: string }).message
    }
  }

  const text = await res.text().catch(() => '')
  if (text) return text
  return res.statusText || 'Request failed'
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit & { auth?: boolean; retry?: boolean } = {},
): Promise<T> {
  const { auth = true, retry = false, headers, ...rest } = init

  const nextHeaders = new Headers(headers)
  if (!nextHeaders.has('content-type') && rest.body) {
    nextHeaders.set('content-type', 'application/json')
  }

  if (auth && authHandlers) {
    const accessToken = authHandlers.getAccessToken()
    if (accessToken) {
      nextHeaders.set('authorization', `Bearer ${accessToken}`)
    }
  }

  const res = await fetch(normalizeUrl(path), {
    ...rest,
    headers: nextHeaders,
  })

  if (res.status === 401 && auth && !retry && authHandlers) {
    const refreshToken = authHandlers.getRefreshToken()
    if (refreshToken) {
      const refreshRes = await fetch(normalizeUrl('/api/v1/auth/refresh-token'), {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      })

      if (refreshRes.ok) {
        const refreshed = (await refreshRes.json()) as {
          accessToken: string
          refreshToken: string
          activeRole: string | null
        }

        authHandlers.setTokens({
          accessToken: refreshed.accessToken,
          refreshToken: refreshed.refreshToken,
          activeRole: refreshed.activeRole,
        })

        return apiRequest<T>(path, {
          ...init,
          retry: true,
        })
      }

      authHandlers.logout()
    }
  }

  if (!res.ok) {
    const message = await readErrorMessage(res)
    throw new ApiError(message, res.status)
  }

  const contentType = res.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return (await res.json()) as T
  }

  return (await res.text()) as unknown as T
}
