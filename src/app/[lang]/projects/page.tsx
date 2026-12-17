import { Suspense } from 'react'
import { ProjectIndexFallback } from '@/components/api-fallbacks'
import Breadcrumb from '@/components/breadcrumb'
import SectionTitle from '@/components/sectionTitle'
import SectionUnavailable from '@/components/section-unavailable'
import { projectsContent } from '@/features/projects/content/projects.content'
import ProjectCard from '@/features/projects/ui/project-card'
import { getDictionary } from '@/i18n/dictionary'
import { localePath } from '@/i18n/locale'
import { getPathLocale } from '@/i18n/path-locale'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const dictionary = getDictionary(await getPathLocale())

  return {
    title: dictionary.metadata.projectsTitle,
    description: dictionary.metadata.projectsDescription
  }
}

async function ProjectIndex() {
  const dictionary = getDictionary(await getPathLocale())
  const { items, unavailable } = await projectsContent.getAllList()

  if (unavailable) return <SectionUnavailable>{dictionary.unavailable.projects}</SectionUnavailable>

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}

export default async function ProjectsPage() {
  const locale = await getPathLocale()
  const dictionary = getDictionary(locale)

  return (
    <main className="flex-1 px-4 pt-4 pb-12 md:pt-6 md:pb-16">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <Breadcrumb items={[{ label: dictionary.breadcrumbs.home, href: localePath(locale, '/') }, { label: dictionary.breadcrumbs.projects }]} />
        <section className="portfolio-surface p-7 md:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-ink-soft)]">{dictionary.projects.indexEyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)] md:text-4xl">{dictionary.projects.indexTitle}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--portfolio-ink)]">{dictionary.projects.indexDescription}</p>
        </section>

        <section className="space-y-4">
          <SectionTitle>{dictionary.sections.allProjects}</SectionTitle>
          <Suspense fallback={<ProjectIndexFallback />}>
            <ProjectIndex />
          </Suspense>
        </section>
      </div>
    </main>
  )
}
