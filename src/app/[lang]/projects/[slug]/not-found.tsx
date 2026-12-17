import Breadcrumb from '@/components/breadcrumb'
import { getDictionary } from '@/i18n/dictionary'
import { localePath } from '@/i18n/locale'
import { getPathLocale } from '@/i18n/path-locale'
import Link from 'next/link'

export default async function ProjectNotFound() {
  const locale = await getPathLocale()
  const dictionary = getDictionary(locale)

  return (
    <main className="flex-1 px-4 pt-4 pb-12 md:pt-6 md:pb-16">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <Breadcrumb items={[{ label: dictionary.breadcrumbs.home, href: localePath(locale, '/') }, { label: dictionary.breadcrumbs.projects, href: localePath(locale, '/projects') }, { label: dictionary.breadcrumbs.notFound }]} />
        <section className="portfolio-surface p-7 md:p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)]">{dictionary.projects.notFoundTitle}</h1>
          <Link href={localePath(locale, '/projects')} className="mt-6 inline-block rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
            {dictionary.projects.backToProjects}
          </Link>
        </section>
      </div>
    </main>
  )
}
