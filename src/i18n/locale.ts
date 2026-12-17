export const locales = ['en', 'zh-HK', 'zh-CN'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const localeNativeName: Record<Locale, string> = {
  en: 'English',
  'zh-HK': '繁體中文',
  'zh-CN': '简体中文'
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.some((locale) => locale === value)
}

// Path prefixes match case-insensitively, and "_" is treated as "-".
// `zh_HK` and `ZH-hk` both resolve to the canonical locale `zh-HK`.
export function matchLocale(value: unknown): Locale | null {
  if (typeof value !== 'string') return null
  const key = value.replace(/_/g, '-').toLowerCase()
  return locales.find((locale) => locale.toLowerCase() === key) ?? null
}

export function resolveLocale(locale?: Locale | null): Locale {
  return locale ?? defaultLocale
}

export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (normalized === '/') return `/${locale}`
  return `/${locale}${normalized}`
}
