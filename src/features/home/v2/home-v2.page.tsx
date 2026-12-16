import { Suspense } from 'react'
import Link from 'next/link'
import { ExperienceFallback, FeaturedProjectsFallback, HeaderFallback, SkillMatrixFallback } from '@/components/api-fallbacks'
import MyHeader from '@/components/myHeader'
import SectionTitle from '@/components/sectionTitle'
import WorkingStyle from '@/components/workingStyle'
import { getDictionary } from '@/i18n/dictionary'
import { localePath } from '@/i18n/locale'
import { getPathLocale } from '@/i18n/path-locale'
import ExperienceSnapshotSection from '@/features/experience/sections/experience-snapshot.section'
import FeaturedProjectsSection from '@/features/projects/sections/featured-projects.section'
import SkillMatrixSection from '@/features/skills/sections/skill-matrix.section'

export default async function HomeV2Page() {
  const locale = await getPathLocale()
  const dictionary = getDictionary(locale)

  return (
    <main className="relative flex-1 overflow-hidden px-4 py-12 md:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-y-14">
        <section className="portfolio-surface p-7 backdrop-blur md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-ink-soft)]">{dictionary.home.eyebrow}</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight text-[var(--portfolio-ink-strong)] md:text-5xl">{dictionary.home.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--portfolio-ink)]">{dictionary.home.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#featured-projects" className="rounded-full bg-[var(--portfolio-brand)] px-5 py-2.5 text-sm font-medium text-[var(--portfolio-brand-contrast)] transition hover:bg-[var(--portfolio-brand-strong)]">
                  {dictionary.home.viewProjects}
                </a>
                <a href="#contact" className="rounded-full border border-[var(--portfolio-border)] bg-[var(--portfolio-surface)] px-5 py-2.5 text-sm font-medium text-[var(--portfolio-ink-strong)] transition hover:bg-[var(--portfolio-surface-muted)]">
                  {dictionary.home.contact}
                </a>
              </div>
            </div>

            <Suspense fallback={<HeaderFallback />}>
              <MyHeader />
            </Suspense>
          </div>
        </section>

        <section id="featured-projects" className="space-y-4">
          <div className="flex justify-between items-center">
            <SectionTitle>{dictionary.sections.featuredProjects}</SectionTitle>
            <Link href={localePath(locale, '/projects')} className=" underline decoration-zinc-300 underline-offset-4 text-sm font-medium text-black transition hover:text-zinc-600">
              {dictionary.sections.viewMore}
            </Link>
          </div>
          <div className="space-y-4">
            <Suspense fallback={<FeaturedProjectsFallback />}>
              <FeaturedProjectsSection />
            </Suspense>
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle>{dictionary.sections.experienceSnapshot}</SectionTitle>
          <Suspense fallback={<ExperienceFallback />}>
            <ExperienceSnapshotSection />
          </Suspense>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <SectionTitle>{dictionary.sections.skillMatrix}</SectionTitle>
            <Suspense fallback={<SkillMatrixFallback />}>
              <SkillMatrixSection />
            </Suspense>
          </div>

          <div className="space-y-4">
            <section className="space-y-4">
              <SectionTitle>{dictionary.sections.workingStyle}</SectionTitle>
              <WorkingStyle />
            </section>
          </div>
        </section>
      </div>
    </main>
  )
}
