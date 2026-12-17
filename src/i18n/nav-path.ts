import { matchLocale, type Locale } from './locale'

export function currentLocalePrefix(pathname: string): string | null {
  const segment = pathname.split('/')[1] ?? ''
  if (!segment || !matchLocale(segment)) return null
  return segment
}

export function pathAfterLocale(pathname: string): string {
  const prefix = currentLocalePrefix(pathname)
  if (!prefix) {
    if (!pathname || pathname === '/') return '/'
    return pathname.startsWith('/') ? pathname : `/${pathname}`
  }

  const rest = pathname.slice(prefix.length + 1)
  if (rest === '' || rest === '/') return '/'
  return rest.startsWith('/') ? rest : `/${rest}`
}

export function hrefWithPrefix(prefix: string, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (normalized === '/') return `/${prefix}`
  return `/${prefix}${normalized}`
}

export function localizedHref(pathname: string | null, path: string, fallbackLocale: Locale): string {
  const prefix = (pathname && currentLocalePrefix(pathname)) || fallbackLocale
  return hrefWithPrefix(prefix, path)
}

export function switchLocalePath(pathname: string, nextLocale: Locale, search = '', hash = ''): string {
  const path = hrefWithPrefix(nextLocale, pathAfterLocale(pathname))
  const query = search && search !== '?' ? (search.startsWith('?') ? search : `?${search}`) : ''
  const fragment = hash && hash !== '#' ? (hash.startsWith('#') ? hash : `#${hash}`) : ''
  return `${path}${query}${fragment}`
}

export function isOverviewPath(pathname: string): boolean {
  const rest = pathAfterLocale(pathname)
  return rest === '/'
}

export function isProjectsPath(pathname: string): boolean {
  const rest = pathAfterLocale(pathname).replace(/\/+$/, '') || '/'
  return rest === '/projects' || rest.startsWith('/projects/')
}
