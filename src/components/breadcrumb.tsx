import Link from 'next/link'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

export type BreadcrumbItem = {
  label: string
  href?: string
}

const linkClassName = 'font-medium text-black underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950'

export default async function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const dictionary = getDictionary(await getPathLocale())

  return (
    <nav aria-label={dictionary.breadcrumbs.label}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--portfolio-ink-soft)]">
        {items.map((item, index) => {
          const current = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {current || !item.href ? (
                <span aria-current="page" className="font-medium text-[var(--portfolio-ink-strong)]">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={linkClassName}>
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
