import type { Dictionary } from '@/i18n/en'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

const PLACEHOLDER_SRC = '/images/project-placeholder-image.jpg'

type ProjectCoverProps = {
  heroImage?: ProjectImageVo | null
  title: string
  fit: 'cover' | 'contain'
  loading?: 'lazy' | 'eager'
  showCaption?: boolean
  className?: string
}

const trimmed = (value: string | null | undefined): string => value?.trim() ?? ''

export const resolveProjectCover = (heroImage: ProjectImageVo | null | undefined, title: string, dictionary: Dictionary) => {
  const url = trimmed(heroImage?.url)
  if (!url) {
    return { src: PLACEHOLDER_SRC, alt: dictionary.projects.coverPlaceholderAlt, caption: null as string | null }
  }

  const caption = trimmed(heroImage?.caption)
  return {
    src: url,
    alt: caption || trimmed(title) || dictionary.projects.coverFallbackAlt,
    caption: caption || null
  }
}

export default async function ProjectCover({ heroImage, title, fit, loading = 'eager', showCaption = false, className }: ProjectCoverProps) {
  const dictionary = getDictionary(await getPathLocale())
  const cover = resolveProjectCover(heroImage, title, dictionary)

  return (
    <div className={className}>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-zinc-100">
        {/* Cover URLs come from the public API and are not limited to one host. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover.src} alt={cover.alt} loading={loading} className={fit === 'cover' ? 'absolute inset-0 h-full w-full object-cover' : 'absolute inset-0 h-full w-full object-contain'} />
      </div>
      {showCaption && cover.caption ? <p className="mt-3 text-center text-sm leading-6 text-zinc-600">{cover.caption}</p> : null}
    </div>
  )
}
