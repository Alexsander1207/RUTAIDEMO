const DEFAULT_API_BASE_URL = 'http://127.0.0.1:8001'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL

export class ApiError extends Error {
  status: number
  details: unknown

  constructor(message: string, status: number, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

interface RequestOptions<TBody> {
  method: 'GET' | 'POST'
  body?: TBody
}

async function readResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type')

  if (contentType?.includes('application/json')) {
    return response.json()
  }

  const text = await response.text()
  return text || null
}

async function request<TResponse, TBody = never>(
  path: string,
  options: RequestOptions<TBody>,
): Promise<TResponse> {
  const url = `${API_BASE_URL}${path}`

  try {
    const response = await fetch(url, {
      method: options.method,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    })

    if (!response.ok) {
      const details = await readResponseBody(response)
      throw new ApiError(
        `El backend respondió con estado ${response.status}.`,
        response.status,
        details,
      )
    }

    if (response.status === 204) {
      return undefined as TResponse
    }

    return (await readResponseBody(response)) as TResponse
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }

    throw new ApiError(
      'No se pudo conectar con el backend de RUTAIDEMO.',
      0,
      error,
    )
  }
}

export const apiClient = {
  get<TResponse>(path: string): Promise<TResponse> {
    return request<TResponse>(path, { method: 'GET' })
  },
  post<TResponse, TBody extends object>(
    path: string,
    body: TBody,
  ): Promise<TResponse> {
    return request<TResponse, TBody>(path, { method: 'POST', body })
  },
}
