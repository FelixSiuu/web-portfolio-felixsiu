'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { initialContactMessageState, type ContactMessageField } from '@/features/contact/contact-message'
import { sendContactMessage } from '@/features/contact/send-contact-message'
import { getDictionary } from '@/i18n/dictionary'
import type { Locale } from '@/i18n/locale'

const fieldClassName = 'mt-1 w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-white/80 aria-invalid:border-rose-200'

const errorId = (field: ContactMessageField) => `contact-message-${field}-error`

const emptyFields = { name: '', email: '', subject: '', message: '' }

export default function ContactMessageForm({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale)
  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, pending] = useActionState(sendContactMessage, initialContactMessageState)
  const [fields, setFields] = useState(emptyFields)
  const [seenStatus, setSeenStatus] = useState(state.status)

  if (state.status !== seenStatus) {
    setSeenStatus(state.status)
    if (state.status === 'success') setFields(emptyFields)
  }

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  const statusText = pending ? dictionary.contactForm.sendingStatus : state.formMessage

  return (
    <form ref={formRef} action={formAction} noValidate className="mt-6 grid gap-4">
      <input type="hidden" name="locale" value={locale} readOnly />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="contact-message-name" name="name" label={dictionary.contactForm.name} autoComplete="name" value={fields.name} onValueChange={(value) => setFields((current) => ({ ...current, name: value }))} error={state.fieldErrors.name} optionalLabel={dictionary.contactForm.optional} />
        <Field id="contact-message-email" name="email" label={dictionary.contactForm.email} type="email" autoComplete="email" value={fields.email} onValueChange={(value) => setFields((current) => ({ ...current, email: value }))} error={state.fieldErrors.email} optionalLabel={dictionary.contactForm.optional} />
      </div>
      <Field id="contact-message-subject" name="subject" label={dictionary.contactForm.subject} optional autoComplete="off" value={fields.subject} onValueChange={(value) => setFields((current) => ({ ...current, subject: value }))} error={state.fieldErrors.subject} optionalLabel={dictionary.contactForm.optional} />
      <Field id="contact-message-message" name="message" label={dictionary.contactForm.message} multiline autoComplete="off" value={fields.message} onValueChange={(value) => setFields((current) => ({ ...current, message: value }))} error={state.fieldErrors.message} optionalLabel={dictionary.contactForm.optional} />

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-message-website">{dictionary.contactForm.website}</label>
        <input id="contact-message-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" className="h-px w-px border-0 p-0" />
      </div>

      <p id="contact-message-status" role="status" aria-live="polite" className={statusClassName(pending, state.status)}>
        {statusText}
      </p>

      <div>
        <button type="submit" disabled={pending} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? dictionary.contactForm.sendingButton : dictionary.contactForm.submit}
        </button>
      </div>
    </form>
  )
}

function statusClassName(pending: boolean, status: typeof initialContactMessageState.status) {
  if (pending || !status || status === 'idle') return 'min-h-5 text-sm text-zinc-100'
  if (status === 'success') return 'min-h-5 text-sm text-emerald-200'
  return 'min-h-5 text-sm text-rose-200'
}

function Field({
  id,
  name,
  label,
  error,
  value,
  onValueChange,
  type = 'text',
  autoComplete,
  optional = false,
  multiline = false,
  optionalLabel
}: {
  id: string
  name: ContactMessageField
  label: string
  error?: string
  value: string
  onValueChange: (value: string) => void
  type?: string
  autoComplete: string
  optional?: boolean
  multiline?: boolean
  optionalLabel: string
}) {
  const describedBy = error ? errorId(name) : undefined
  const shared = {
    id,
    name,
    value,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onValueChange(event.target.value),
    autoComplete,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    required: !optional,
    className: fieldClassName
  }

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-zinc-100">
        {label}
        {optional ? <span className="ml-2 text-xs font-normal text-zinc-300">{optionalLabel}</span> : null}
      </label>
      {multiline ? <textarea {...shared} rows={5} /> : <input {...shared} type={type} />}
      {error ? (
        <p id={errorId(name)} aria-live="polite" className="mt-1 text-sm text-rose-200">
          {error}
        </p>
      ) : null}
    </div>
  )
}
