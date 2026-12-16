'use server'

import { headers } from 'next/headers'
import { unstable_rethrow } from 'next/navigation'
import { initialContactMessageState, readContactMessageInput, validateContactMessage, type ContactMessageFormState } from '@/features/contact/contact-message'
import { postContactMessage } from '@/features/contact/post-contact-message'
import { getDictionary } from '@/i18n/dictionary'
import { defaultLocale, isLocale } from '@/i18n/locale'

export async function sendContactMessage(_previous: ContactMessageFormState, formData: FormData): Promise<ContactMessageFormState> {
  const submittedLocale = formData.get('locale')
  const locale = isLocale(submittedLocale) ? submittedLocale : defaultLocale
  const dictionary = getDictionary(locale)
  const validation = validateContactMessage(readContactMessageInput(formData), locale)
  if (!validation.ok) {
    return {
      ...initialContactMessageState,
      status: 'invalid',
      fieldErrors: validation.fieldErrors
    }
  }

  try {
    const headerList = await headers()
    const userAgent = headerList.get('user-agent') ?? 'web-profolio'
    const result = await postContactMessage(validation.value, userAgent)

    if (result.kind === 'success') {
      return {
        ...initialContactMessageState,
        status: 'success',
        formMessage: dictionary.contactForm.sendSuccess
      }
    }

    if (result.kind === 'rate-limited') {
      const seconds = result.cooldownSeconds
      return {
        ...initialContactMessageState,
        status: 'rate-limited',
        cooldownSeconds: seconds,
        formMessage: seconds === null ? dictionary.contactForm.rateLimited : dictionary.contactForm.rateLimitedSeconds(seconds)
      }
    }

    if (result.kind === 'invalid') {
      return {
        ...initialContactMessageState,
        status: 'invalid',
        formMessage: dictionary.contactForm.checkForm
      }
    }

    return {
      ...initialContactMessageState,
      status: 'error',
      formMessage: dictionary.contactForm.sendFailed
    }
  } catch (error) {
    unstable_rethrow(error)
    return {
      ...initialContactMessageState,
      status: 'error',
      formMessage: dictionary.contactForm.sendFailed
    }
  }
}
