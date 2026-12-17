'use client'

import { useContext, useEffect, useRef, useState, type MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { DisplayNameContext } from '@/components/displayNameContext'
import { getDictionary } from '@/i18n/dictionary'
import { localeNativeName, locales, type Locale } from '@/i18n/locale'
import { isOverviewPath, isProjectsPath, localizedHref, switchLocalePath } from '@/i18n/nav-path'
import { cn } from '@/lib/utils'

type SiteNavProps = {
  locale: Locale
}

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2'

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

function NavIcon({ src, width, height, className }: { src: string; width: number; height: number; className?: string }) {
  return <Image src={src} alt="" width={width} height={height} aria-hidden className={cn('block', className)} />
}

function pageLinkClass(active: boolean) {
  return cn('rounded-sm px-3 py-1.5 text-lg font-medium min-w-20 text-center hover:text-zinc-900', active ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500')
}

function LanguageChoice({ item, locale, href, variant, onNavigate }: { item: Locale; locale: Locale; href: string; variant: 'menu' | 'list'; onNavigate: (event: MouseEvent<HTMLAnchorElement>, nextLocale: Locale) => void }) {
  const current = item === locale
  const className =
    variant === 'menu'
      ? 'flex items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm text-zinc-900 hover:bg-zinc-100'
      : cn('flex items-center justify-between rounded-xl px-4 py-3 text-base text-zinc-950 hover:bg-zinc-100', current && 'bg-zinc-100')

  return (
    <Link href={href} aria-current={current ? 'true' : undefined} className={className} onClick={(event) => onNavigate(event, item)}>
      <span>{localeNativeName[item]}</span>
      {current ? <NavIcon src="/images/icon_check.svg" width={9} height={7} /> : null}
    </Link>
  )
}

function SiteNavView({ locale, pathname }: { locale: Locale; pathname: string | null }) {
  const router = useRouter()
  const displayName = useContext(DisplayNameContext)
  const dictionary = getDictionary(locale)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const languageRef = useRef<HTMLDivElement>(null)
  const pendingContactScroll = useRef(false)
  const [langOpen, setLangOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [suffix, setSuffix] = useState('')

  const seenPath = useRef(pathname)

  useEffect(() => {
    if (seenPath.current === pathname) return
    seenPath.current = pathname
    setLangOpen(false)
    setMobileOpen(false)
  }, [pathname])

  const overviewActive = pathname ? isOverviewPath(pathname) : false
  const projectsActive = pathname ? isProjectsPath(pathname) : false
  const overviewHref = localizedHref(pathname, '/', locale)
  const projectsHref = localizedHref(pathname, '/projects', locale)
  const languageHref = (nextLocale: Locale) => `${switchLocalePath(pathname ?? `/${locale}`, nextLocale)}${suffix}`

  useEffect(() => {
    const sync = () => setSuffix(`${window.location.search}${window.location.hash}`)
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [pathname])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (media.matches) setMobileOpen(false)
      else setLangOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!langOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) setLangOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [langOpen])

  useEffect(() => {
    if (!langOpen && !mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [langOpen, mobileOpen])

  useEffect(() => {
    if (!mobileOpen) {
      if (!pendingContactScroll.current) return
      pendingContactScroll.current = false
      document.getElementById('contact')?.scrollIntoView()
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const panel = panelRef.current
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !panel) return
      const focusable = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const closeMenus = () => {
    setLangOpen(false)
    setMobileOpen(false)
  }

  const onLanguageClick = (event: MouseEvent<HTMLAnchorElement>, nextLocale: Locale) => {
    if (!isPlainClick(event)) return
    event.preventDefault()
    const next = switchLocalePath(window.location.pathname, nextLocale, window.location.search, window.location.hash)
    closeMenus()
    if (next === `${window.location.pathname}${window.location.search}${window.location.hash}`) return
    const hash = window.location.hash
    router.push(next, { scroll: hash.length === 0 })
    if (hash.length > 1) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    }
  }

  const onContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setLangOpen(false)
    if (!mobileOpen || !isPlainClick(event)) return
    event.preventDefault()
    pendingContactScroll.current = true
    setMobileOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="hidden bg-white md:block">
        <div className="w-full max-w-6xl mx-auto h-16 grid-cols-[1fr_auto_1fr] items-center px-4 grid">
          <Link href={overviewHref} className={cn('justify-self-start text-[15px] font-bold tracking-tight text-zinc-950', focusRing)} onClick={closeMenus}>
            {displayName}
          </Link>

          <nav aria-label={dictionary.nav.primary} className="flex items-center gap-1">
            <Link href={overviewHref} aria-current={overviewActive ? 'page' : undefined} className={cn(pageLinkClass(overviewActive), focusRing)} onClick={closeMenus}>
              {dictionary.nav.overview}
            </Link>
            <Link href={projectsHref} aria-current={projectsActive ? 'page' : undefined} className={cn(pageLinkClass(projectsActive), focusRing)} onClick={closeMenus}>
              {dictionary.nav.projects}
            </Link>
          </nav>

          <div className="flex items-center justify-self-end gap-3">
            <a href="#contact" className={cn('inline-flex items-center rounded-full w-22 justify-center bg-zinc-950 px-4 py-1.5 text-sm font-medium text-white hover:bg-zinc-800', focusRing)} onClick={onContactClick}>
              {dictionary.nav.contact}
            </a>
            <div ref={languageRef} className="relative">
              <button
                type="button"
                className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100 w-30 justify-center', focusRing)}
                aria-expanded={langOpen}
                aria-controls="language-menu"
                onClick={() => setLangOpen((open) => !open)}
              >
                <NavIcon src="/images/icon_global.svg" width={16} height={16} />
                <span>{localeNativeName[locale]}</span>
                <NavIcon src="/images/icon_chervon.svg" width={10} height={6} className={cn('transition-transform', langOpen && 'rotate-180')} />
              </button>
              {langOpen ? (
                <nav id="language-menu" aria-label={dictionary.nav.languages} className="absolute right-0 top-[calc(100%+0.5rem)] z-20 w-44 rounded-2xl bg-white p-2 shadow-[0_8px_30px_rgba(15,23,42,0.12)] ring-1 ring-black/5">
                  {locales.map((item) => (
                    <LanguageChoice key={item} item={item} locale={locale} href={languageHref(item)} variant="menu" onNavigate={onLanguageClick} />
                  ))}
                </nav>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-16 items-center justify-between bg-white px-4 md:hidden">
        <div className="flex items-center gap-2.5">
          <button type="button" className={cn('inline-flex size-8 items-center justify-center', focusRing)} aria-expanded={mobileOpen} aria-controls="mobile-nav" aria-label={dictionary.nav.openMenu} onClick={() => setMobileOpen(true)}>
            <NavIcon src="/images/icon_menu.svg" width={16} height={16} className='size-6' />
          </button>
          <Link href={overviewHref} className={cn('text-[15px] font-bold tracking-tight text-zinc-950', focusRing)} onClick={closeMenus}>
            {displayName}
          </Link>
        </div>
        <a href="#contact" className={cn('inline-flex items-center gap-1 text-[15px] font-semibold text-zinc-950', focusRing)} onClick={onContactClick}>
          {dictionary.nav.contact}
          <NavIcon src="/images/icon_arrow_right_top.svg" width={16} height={16} />
        </a>
      </div>

      {mobileOpen ? (
        <div ref={panelRef} className="fixed inset-0 z-[60] md:hidden">
          <button type="button" className="absolute inset-0 bg-zinc-950/35" aria-label={dictionary.nav.closeMenu} onClick={() => setMobileOpen(false)} />
          <div id="mobile-nav" role="dialog" aria-modal="true" aria-label={dictionary.nav.primary} className="relative z-10 flex h-full w-[calc(100%-3rem)] flex-col overflow-y-auto bg-white px-6 pt-4 pb-10">
            <div className="flex justify-end">
              <button ref={closeRef} type="button" className={cn('inline-flex size-10 items-center justify-center', focusRing)} aria-label={dictionary.nav.closeMenu} onClick={() => setMobileOpen(false)}>
                <NavIcon src="/images/icon_close.svg" width={18} height={18} />
              </button>
            </div>

            <nav className="mt-4">
              <Link href={overviewHref} aria-current={overviewActive ? 'page' : undefined} className={cn('flex items-center justify-between border-b border-zinc-200 py-5 text-[1.75rem] font-semibold tracking-tight text-zinc-950', focusRing)} onClick={closeMenus}>
                {dictionary.nav.overview}
                <NavIcon src="/images/icon_arrow_right.svg" width={16} height={16} />
              </Link>
              <Link href={projectsHref} aria-current={projectsActive ? 'page' : undefined} className={cn('flex items-center justify-between border-b border-zinc-200 py-5 text-[1.75rem] font-semibold tracking-tight text-zinc-950', focusRing)} onClick={closeMenus}>
                {dictionary.nav.projects}
                <NavIcon src="/images/icon_arrow_right.svg" width={16} height={16} />
              </Link>
              <a href="#contact" className={cn('mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3.5 text-base font-medium text-white', focusRing)} onClick={onContactClick}>
                {dictionary.nav.contact}
                <NavIcon src="/images/icon_arrow_right_top_white.svg" width={13} height={13} />
              </a>
            </nav>

            <div className="mt-16 border-t border-zinc-200 pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">{dictionary.nav.language}</p>
              <nav aria-label={dictionary.nav.languages} className="mt-3 flex flex-col gap-1">
                {locales.map((item) => (
                  <LanguageChoice key={item} item={item} locale={locale} href={languageHref(item)} variant="list" onNavigate={onLanguageClick} />
                ))}
              </nav>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export function SiteNavFallback({ locale }: SiteNavProps) {
  return <SiteNavView locale={locale} pathname={null} />
}

export default function SiteNav({ locale }: SiteNavProps) {
  const pathname = usePathname()
  return <SiteNavView locale={locale} pathname={pathname} />
}
