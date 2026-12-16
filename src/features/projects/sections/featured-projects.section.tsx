import SectionUnavailable from '@/components/section-unavailable'
import { projectsContent } from '@/features/projects/content/projects.content'
import ProjectCard from '@/features/projects/ui/project-card'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

export default async function FeaturedProjectsSection() {
  const dictionary = getDictionary(await getPathLocale())
  const { items, unavailable } = await projectsContent.getFeaturedList()

  if (unavailable) return <SectionUnavailable>{dictionary.unavailable.featuredProjects}</SectionUnavailable>

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}
