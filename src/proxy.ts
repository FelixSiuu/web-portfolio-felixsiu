import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { defaultLocale } from '@/i18n/locale'

const isLegacyPublicPath = (pathname: string): boolean => pathname === '/' || pathname === '/projects' || pathname.startsWith('/projects/')

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  // Only the old unprefixed public routes move to /en. An unsupported prefix such as /fr stays unmatched so [lang] can 404 it.
  if (!isLegacyPublicPath(pathname)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/', '/projects', '/projects/:path*']
}
