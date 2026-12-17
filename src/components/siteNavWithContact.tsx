import { DisplayNameProvider } from '@/components/displayNameContext'
import SiteNav from '@/components/siteNav'
import type { Locale } from '@/i18n/locale'
import { contactService } from '@/services/myInfo.service'

type SiteNavWithContactProps = {
  locale: Locale
}

export default async function SiteNavWithContact({ locale }: SiteNavWithContactProps) {
  const response = await contactService.getContact()
  const contact = response.isSuccess ? response.data : null
  const displayName = contact?.displayName ? contact.displayName : null

  return (
    <DisplayNameProvider displayName={displayName}>
      <SiteNav locale={locale} />
    </DisplayNameProvider>
  )
}
