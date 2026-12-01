import { ArrowUpRight, Check, Github, Linkedin, Mail, TerminalSquare } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site, socialLinks } from '@/data/site'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type Feedback = { type: 'success' | 'error' | 'info'; message: string } | null

const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' }

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

const fields: Array<{
  key: keyof FormValues
  label: string
  type?: string
  placeholder: string
  rows?: number
}> = [
  { key: 'name', label: 'Your name', placeholder: 'How should I address you?' },
  { key: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com' },
  { key: 'subject', label: 'Subject', placeholder: 'What is this about?' },
  {
    key: 'message',
    label: 'Message',
    placeholder: 'Tell me a little about the idea...',
    rows: 5,
  },
]

export function Contact() {
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [submitting, setSubmitting] = useState(false)
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setFeedback(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setFeedback({ type: 'error', message: 'Please fix the highlighted fields and try again.' })
      return
    }

    if (!endpoint) {
      const body = [
        `Name: ${values.name.trim()}`,
        `Email: ${values.email.trim()}`,
        '',
        values.message.trim(),
      ].join('\n')
      const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
        values.subject.trim(),
      )}&body=${encodeURIComponent(body)}`
      setFeedback({
        type: 'info',
        message: 'Your email app will open with the message ready to send. No data is sent from this page.',
      })
      window.location.href = mailto
      return
    }

    setSubmitting(true)
    setFeedback(null)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error(`Request failed with ${response.status}`)
      setFeedback({ type: 'success', message: 'Message sent. Thank you for reaching out.' })
      setValues(emptyForm)
    } catch {
      setFeedback({
        type: 'error',
        message: 'The message could not be sent right now. Please email me directly instead.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-pad border-t border-line" aria-labelledby="contact-title">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            title="Have an interesting idea? Let's build something together."
            lead="Open to meaningful projects, collaborations, and conversations about engineering and emerging technology."
          />

          <div className="mt-10 space-y-4 border-t border-line pt-8">
            <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
              <Mail size={18} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
              <span className="text-sm text-ink transition-colors group-hover:text-accent">{site.email}</span>
            </a>
            {socialLinks.map(({ label, href, handle }) => {
              const Icon = label === 'GitHub' ? Github : label === 'LinkedIn' ? Linkedin : TerminalSquare
              return (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" className="group flex items-center gap-4">
                  <Icon size={18} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                  <span className="text-sm text-ink transition-colors group-hover:text-accent">
                    {label} <span className="text-muted">/ {handle}</span>
                  </span>
                  <ArrowUpRight size={14} strokeWidth={1.5} className="ml-auto text-faint" aria-hidden="true" />
                </a>
              )
            })}
            <div className="pt-2">
              <a href={site.portfolio} target="_blank" rel="noreferrer noopener" className="link-underline font-mono text-[11px]">
                {site.portfolio.replace('https://', '')}
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {!endpoint && (
            <p className="mt-10 max-w-[46ch] font-mono text-[10px] leading-relaxed text-faint">
              No email service is configured, so the form opens your email client with a pre-filled message.
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-panel border border-line bg-surface p-6 sm:p-9">
          <div className="grid gap-6 sm:grid-cols-2">
            {fields.slice(0, 2).map((field) => (
              <div key={field.key} className="flex flex-col gap-2">
                <label htmlFor={`contact-${field.key}`} className="text-[13px] font-medium text-ink">
                  {field.label}
                </label>
                <input
                  id={`contact-${field.key}`}
                  name={field.key}
                  type={field.type ?? 'text'}
                  autoComplete={field.key === 'name' ? 'name' : 'email'}
                  value={values[field.key]}
                  onChange={(event) => update(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(errors[field.key])}
                  aria-describedby={errors[field.key] ? `error-${field.key}` : undefined}
                  className={`field ${errors[field.key] ? 'field-error' : ''}`}
                />
                {errors[field.key] && (
                  <p id={`error-${field.key}`} className="text-xs text-red-500 dark:text-red-400">
                    {errors[field.key]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {fields.slice(2).map((field) => (
            <div key={field.key} className="mt-6 flex flex-col gap-2">
              <label htmlFor={`contact-${field.key}`} className="text-[13px] font-medium text-ink">
                {field.label}
              </label>
              {field.rows ? (
                <textarea
                  id={`contact-${field.key}`}
                  name={field.key}
                  rows={field.rows}
                  value={values[field.key]}
                  onChange={(event) => update(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(errors[field.key])}
                  aria-describedby={errors[field.key] ? `error-${field.key}` : undefined}
                  className={`field resize-y ${errors[field.key] ? 'field-error' : ''}`}
                />
              ) : (
                <input
                  id={`contact-${field.key}`}
                  name={field.key}
                  type="text"
                  value={values[field.key]}
                  onChange={(event) => update(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(errors[field.key])}
                  aria-describedby={errors[field.key] ? `error-${field.key}` : undefined}
                  className={`field ${errors[field.key] ? 'field-error' : ''}`}
                />
              )}
              {errors[field.key] && (
                <p id={`error-${field.key}`} className="text-xs text-red-500 dark:text-red-400">
                  {errors[field.key]}
                </p>
              )}
            </div>
          ))}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <MagneticButton type="submit" magnetic={false}>
              {submitting ? 'Sending...' : endpoint ? 'Send message' : 'Compose email'}
              {!submitting && <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />}
            </MagneticButton>
            <span className="font-mono text-[10px] text-faint">
              {endpoint ? 'Delivered to the configured endpoint' : 'Opens your mail client'}
            </span>
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-5 flex items-start gap-2 text-[13px] leading-relaxed ${
                feedback.type === 'error'
                  ? 'text-red-500 dark:text-red-400'
                  : feedback.type === 'success'
                    ? 'text-accent'
                    : 'text-muted'
              }`}
            >
              {feedback.type === 'success' && <Check size={15} strokeWidth={1.7} className="mt-0.5 shrink-0" aria-hidden="true" />}
              {feedback.message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
