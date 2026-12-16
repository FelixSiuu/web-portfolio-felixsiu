import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'
import { matchLocale, type Locale } from '@/i18n/locale'

export async function getPathLocale(): Promise<Locale> {
  const locale = matchLocale(await lang())
  if (!locale) notFound()
  return locale
}
