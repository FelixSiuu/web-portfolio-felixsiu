import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/locale'

export const NAME_MAX_LENGTH = 80
export const SUBJECT_MAX_LENGTH = 120
export const MESSAGE_MIN_LENGTH = 10
export const MESSAGE_MAX_LENGTH = 2000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type ContactMessageField = 'name' | 'email' | 'subject' | 'message'

export type ContactMessageFieldErrors = Partial<Record<ContactMessageField, string>>

export type ContactMessageInput = {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

export type ValidContactMessage = {
  name: string
  email: string
  message: string
  subject?: string
  website?: string
}

export type ContactMessageFormState = {
  status: 'idle' | 'success' | 'invalid' | 'rate-limited' | 'error'
  fieldErrors: ContactMessageFieldErrors
  formMessage: string
  cooldownSeconds: number | null
}

export const initialContactMessageState: ContactMessageFormState = {
  status: 'idle',
  fieldErrors: {},
  formMessage: '',
  cooldownSeconds: null
}

export const readContactMessageInput = (formData: FormData): ContactMessageInput => ({
  name: String(formData.get('name') ?? ''),
  email: String(formData.get('email') ?? ''),
  subject: String(formData.get('subject') ?? ''),
  message: String(formData.get('message') ?? ''),
  website: String(formData.get('website') ?? '')
})

export const validateContactMessage = (input: ContactMessageInput, locale: Locale): { ok: true; value: ValidContactMessage } | { ok: false; fieldErrors: ContactMessageFieldErrors } => {
  const dictionary = getDictionary(locale)
  const name = input.name.trim()
  const email = input.email.trim()
  const subject = input.subject.trim()
  const message = input.message.trim()
  const website = input.website
  const fieldErrors: ContactMessageFieldErrors = {}

  if (!name) fieldErrors.name = dictionary.contactForm.nameRequired
  else if (name.length > NAME_MAX_LENGTH) fieldErrors.name = dictionary.contactForm.nameTooLong(NAME_MAX_LENGTH)

  if (!email) fieldErrors.email = dictionary.contactForm.emailRequired
  else if (!EMAIL_PATTERN.test(email)) fieldErrors.email = dictionary.contactForm.emailInvalid

  if (subject.length > SUBJECT_MAX_LENGTH) fieldErrors.subject = dictionary.contactForm.subjectTooLong(SUBJECT_MAX_LENGTH)

  if (!message) fieldErrors.message = dictionary.contactForm.messageRequired
  else if (message.length < MESSAGE_MIN_LENGTH) fieldErrors.message = dictionary.contactForm.messageTooShort(MESSAGE_MIN_LENGTH)
  else if (message.length > MESSAGE_MAX_LENGTH) fieldErrors.message = dictionary.contactForm.messageTooLong(MESSAGE_MAX_LENGTH)

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors }

  const value: ValidContactMessage = { name, email, message }
  if (subject) value.subject = subject
  if (website.trim()) value.website = website

  return { ok: true, value }
}
