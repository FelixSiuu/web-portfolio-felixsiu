import SectionUnavailable from '@/components/section-unavailable'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

type AboutMeProps = {
  response: BaseVo<About[]>
}

export default async function AboutMe({ response }: AboutMeProps) {
  const dictionary = getDictionary(await getPathLocale())

  if (!response.isSuccess) return <SectionUnavailable>{dictionary.unavailable.about}</SectionUnavailable>

  return (
    <>
      {response.data.map((item) => {
        return (
          <p key={item.id} className="leading-relaxed mb-2">
            {item.paragraph}
          </p>
        )
      })}
    </>
  )
}
