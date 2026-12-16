import { Card, CardAction, CardAvatar, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from './ui/separator'
import AboutMe from './aboutMe'
import { Mail, Phone } from 'lucide-react'
import { aboutService, avatarService, contactService } from '@/services/myInfo.service'
import { getDictionary } from '@/i18n/dictionary'
import { getPathLocale } from '@/i18n/path-locale'

export default async function MyHeader() {
  const dictionary = getDictionary(await getPathLocale())
  const [contactResponse, avatarResponse, aboutResponse] = await Promise.all([contactService.getContact(), avatarService.getAvatar(), aboutService.getAboutMe()])

  const contact = contactResponse.isSuccess ? contactResponse.data : null
  const displayName = contact?.displayName ? contact.displayName : 'Siu Chi Fai'
  const phone = contact?.phone ?? ''
  const email = contact?.email ?? ''
  const showPhone = Boolean(phone)
  const showEmail = Boolean(email)
  const avatarUrl = avatarResponse.isSuccess ? avatarResponse.data.url : '/images/avatar_felixsiu.jpeg'

  return (
    <header>
      <Card>
        <CardHeader>
          {/* left column */}
          <CardTitle>{displayName}</CardTitle>
          <CardContent>
            <AboutMe response={aboutResponse} />
          </CardContent>

          {/* right column */}
          <CardAvatar>
            <Avatar size="2xl">
              <AvatarImage src={avatarUrl} />
              <AvatarFallback>Felix</AvatarFallback>
            </Avatar>
          </CardAvatar>
          <CardAction className="hidden">
            <Button>{dictionary.home.contact}</Button>
          </CardAction>
        </CardHeader>

        {(showPhone || showEmail) && (
          <CardFooter>
            {showPhone && (
              <a href={`tel:${phone.replace(/\s+/g, '')}`}>
                <Phone className="inline-block h-4 w-4" /> {phone}
              </a>
            )}
            {showPhone && showEmail && <Separator orientation="vertical" className="mx-3" />}
            {showEmail && (
              <a href={`mailto:${email}`}>
                <Mail className="inline-block h-4 w-4" /> {email}
              </a>
            )}
          </CardFooter>
        )}
      </Card>
    </header>
  )
}
