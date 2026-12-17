import { unstable_rethrow } from 'next/navigation'
import type { ProjectDetail, ProjectDetailResponse, ProjectListItem, ProjectListResponse } from '@/features/projects/domain/project.types'
import { localePath, type Locale } from '@/i18n/locale'
import { PublicApiError } from '@/services/api'
import { projectsService } from '@/services/myInfo.service'

export const getProjectPath = (locale: Locale, slug: string): string => localePath(locale, `/projects/${slug}`)

export type ProjectListResult = {
  items: ProjectListItem[]
  unavailable: boolean
}

export type ProjectDetailResult = { status: 'ok'; project: ProjectDetail } | { status: 'missing' } | { status: 'unavailable' }

const toListItem = (project: ProjectListResponse): ProjectListItem => {
  const { slug, sortOrder, name, value, summary, featured, heroImage, createTime, updateTime } = project
  return {
    slug,
    sortOrder,
    name,
    value,
    summary,
    stack: project.stacks ?? [],
    isFeatured: featured,
    heroImage: heroImage ?? null,
    createTime,
    updateTime
  }
}

const toDetail = (project: ProjectDetailResponse): ProjectDetail => {
  const listItem = toListItem(project)

  return {
    ...listItem,
    role: project.role,
    duration: project.duration,
    challenge: project.challenge,
    solution: project.solution,
    impact: project.impact,
    liveUrl: project.liveUrl,
    repoUrl: project.repoUrl
  }
}

const loadList = async (featured: boolean): Promise<ProjectListResult> => {
  try {
    const response = await projectsService.getProjects(featured)
    if (!response.isSuccess) return { items: [], unavailable: true }
    return { items: response.data.map(toListItem), unavailable: false }
  } catch (error) {
    unstable_rethrow(error)
    return { items: [], unavailable: true }
  }
}

export const projectsContent = {
  getAllList: async (): Promise<ProjectListResult> => loadList(false),

  getFeaturedList: async (): Promise<ProjectListResult> => loadList(true),

  getDetailBySlug: async (slug: string): Promise<ProjectDetailResult> => {
    try {
      const response = await projectsService.getProjectDetail(slug)
      if (!response.isSuccess) return { status: 'missing' }
      return { status: 'ok', project: toDetail(response.data) }
    } catch (error) {
      unstable_rethrow(error)
      if (error instanceof PublicApiError && error.status === 404) return { status: 'missing' }
      return { status: 'unavailable' }
    }
  }
}
