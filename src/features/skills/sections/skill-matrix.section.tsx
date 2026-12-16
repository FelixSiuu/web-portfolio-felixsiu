import SectionUnavailable from '@/components/section-unavailable'
import { coreSkillsService } from '@/services/myInfo.service'
import { mapToSkillGroups } from '@/features/skills/domain/skill-group.model'
import SkillGroupCard from '@/features/skills/ui/skill-group-card'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

export default async function SkillMatrixSection() {
  const dictionary = getDictionary(await getPathLocale())
  const response = await coreSkillsService.getCoreSkills()

  if (!response.isSuccess) return <SectionUnavailable>{dictionary.unavailable.skills}</SectionUnavailable>

  const groups = mapToSkillGroups(response.data)

  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <SkillGroupCard key={group.id} group={group} />
      ))}
    </div>
  )
}
