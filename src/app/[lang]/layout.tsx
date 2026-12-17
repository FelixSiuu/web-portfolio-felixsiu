import type { Metadata } from 'next'
import { Geist, Geist_Mono, Noto_Sans, Noto_Sans_SC, Playfair_Display } from 'next/font/google'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import '../globals.css'
import ContactMessageForm from '@/components/contactMessageForm'
import SiteFooter from '@/components/siteFooter'
import { SiteNavFallback } from '@/components/siteNav'
import SiteNavWithContact from '@/components/siteNavWithContact'
import { getDictionary } from '@/i18n/dictionary'
import { locales, matchLocale, type Locale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

const playfairDisplayHeading = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' })

const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans' })

// Google Fonts only exposes a Latin slice for preload. The Chinese glyphs are in
// the same family, split by unicode-range, and cover both Traditional and Simplified.
// Preload stays off so English pages do not download this face up front.
const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  preload: false,
  variable: '--font-noto-sans-sc'
})

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

type LocaleLayoutProps = {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

async function localeFromParams(params: LocaleLayoutProps['params']): Promise<Locale> {
  const { lang } = await params
  const locale = matchLocale(lang)
  if (!locale) notFound()
  return locale
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const locale = await localeFromParams(params)
  const dictionary = getDictionary(locale)

  return {
    title: dictionary.metadata.siteTitle,
    description: dictionary.metadata.siteDescription
  }
}

export default async function RootLayout({ children, params }: LocaleLayoutProps) {
  const locale = await localeFromParams(params)

  return (
    <html lang={locale} className={cn('h-full scroll-pt-16', 'antialiased', geistSans.variable, geistMono.variable, 'font-sans', notoSans.variable, notoSansSC.variable, playfairDisplayHeading.variable)}>
      <body className="flex min-h-full flex-col">
        <div className="portfolio-page-bg flex min-h-full flex-1 flex-col pt-16">
          <Suspense fallback={<SiteNavFallback locale={locale} />}>
            <SiteNavWithContact locale={locale} />
          </Suspense>
          {children}
          <SiteFooter messageForm={<ContactMessageForm locale={locale} />} />
        </div>
      </body>
    </html>
  )
}
