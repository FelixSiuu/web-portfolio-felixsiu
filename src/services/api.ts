import { unstable_rethrow } from 'next/navigation'
import { connection } from 'next/server'
import { getPathLocale } from '@/i18n/path-locale'

const PUBLIC_API_PREFIX = '/api/v1/public'
const REQUEST_TIMEOUT_MS = 10_000
const MAX_RETRIES = 2
const RETRY_BASE_DELAY_MS = 200

type QueryValue = string | number | boolean

export class PublicApiError extends Error {
  readonly status: number | null

  constructor(message: string, status: number | null) {
    super(message)
    this.name = 'PublicApiError'
    this.status = status
  }
}

const resolveApiOrigin = (): string => {
  const configured = process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL
  if (!configured) {
    throw new PublicApiError('Missing API_BASE_URL', null)
  }

  return configured.replace(/\/+$/, '')
}

const buildUrl = (path: string, query?: Record<string, QueryValue>): string => {
  const url = new URL(`${resolveApiOrigin()}${PUBLIC_API_PREFIX}/${path.replace(/^\/+/, '')}`)

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      url.searchParams.set(key, String(value))
    }
  }

  return url.toString()
}

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const isRetryable = (error: unknown): boolean => {
  if (!(error instanceof PublicApiError) || error.status === null) return true
  return error.status === 408 || error.status === 429 || error.status >= 500
}

const requestOnce = async <T>(url: string): Promise<BaseVo<T>> => {
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  })

  if (!response.ok) {
    if (response.status === 500) {
      console.error(`Public API returned HTTP 500 for ${url}`)
    }
    throw new PublicApiError(`Public API request failed with status ${response.status}`, response.status)
  }

  return (await response.json()) as BaseVo<T>
}

export async function apiGet<T>(path: string, query?: Record<string, QueryValue>): Promise<BaseVo<T>> {
  // Postpone before any network I/O so a build-time prerender cannot bake a failed response.
  await connection()

  const locale = await getPathLocale()
  const url = buildUrl(path, { ...query, lang: locale })
  let lastError: unknown

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      return await requestOnce<T>(url)
    } catch (error) {
      unstable_rethrow(error)
      lastError = error
      if (attempt === MAX_RETRIES || !isRetryable(error)) break
      await delay(RETRY_BASE_DELAY_MS * (attempt + 1))
    }
  }

  throw lastError instanceof Error ? lastError : new PublicApiError('Public API request failed', null)
}
