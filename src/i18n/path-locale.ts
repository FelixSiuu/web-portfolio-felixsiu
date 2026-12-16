import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/locale'

export async function getPathLocale(): Promise<Locale> {
  const value = await lang()
  if (!isLocale(value)) notFound()
  return value
}
