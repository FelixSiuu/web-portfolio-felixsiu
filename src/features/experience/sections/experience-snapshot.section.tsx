import SectionUnavailable from '@/components/section-unavailable'
import { workingExpService } from '@/services/myInfo.service'
import { mapToExperienceSnapshot } from '@/features/experience/domain/experience-snapshot.model'
import ExperienceSnapshotCard from '@/features/experience/ui/experience-snapshot-card'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

export default async function ExperienceSnapshotSection() {
  const dictionary = getDictionary(await getPathLocale())
  const response = await workingExpService.getWorkingExp()

  if (!response.isSuccess) return <SectionUnavailable>{dictionary.unavailable.experience}</SectionUnavailable>

  const snapshots = mapToExperienceSnapshot(response.data, dictionary.experience.now)

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {snapshots.map((item) => (
        <ExperienceSnapshotCard key={item.id} item={item} />
      ))}
    </div>
  )
}
