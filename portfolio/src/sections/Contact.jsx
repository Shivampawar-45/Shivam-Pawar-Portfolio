import { useId, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { contactInfo } from '../data/contact'
import { SITE } from '../constants'
import { MOTION, ICON_SIZE, DURATION, EASE } from '../utils/tokens'
import { cn } from '../utils/cn'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const EMAILJS_CONFIGURED = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', type: 'text', placeholder: "What's this about?" },
]

const inputClasses = (hasError) =>
  cn(
    'w-full rounded-md border bg-surface px-4 py-3 text-body text-text',
    'placeholder:text-text-muted/60 transition-all duration-[250ms] ease-standard',
    'focus:outline-none focus:border-accent-soft focus:ring-4 focus:ring-accent-soft/15',
    hasError ? 'border-red-400/60' : 'border-border'
  )

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.'
  if (!values.message.trim()) errors.message = 'Please enter a message.'
  return errors
}

/**
 * Contact form with client-side validation (required fields + email
 * format) and EmailJS submission. `status` drives loading/success/error
 * UI; the submit button is disabled while sending so the form can't be
 * double-submitted. Falls back to a clear "email me directly" message
 * if EmailJS env vars aren't configured, instead of failing silently.
 */
function Contact() {
  const idPrefix = useId()
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // Clear a field's error as soon as the person starts fixing it
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (!EMAILJS_CONFIGURED) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        values,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setValues({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Build Something Together"
      subtitle="Have an opportunity, project idea, or simply want to connect? I'd be happy to hear from you."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <motion.ul
          className="flex min-w-0 flex-col gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={MOTION.stagger}
        >
          {contactInfo.map((item) => (
            <motion.li key={item.id} className="min-w-0" variants={MOTION.fadeUp}>
              <Card variant="default" className="group flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent-soft transition-all duration-[250ms] ease-standard group-hover:-translate-y-0.5 group-hover:scale-110">
                  <item.icon size={ICON_SIZE.md} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-body-sm text-text-muted">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block truncate text-body font-medium text-text transition-colors duration-[250ms] ease-standard hover:text-accent-soft"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="truncate text-body font-medium text-text-muted">
                      Coming soon
                    </p>
                  )}
                </div>
              </Card>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card variant="elevated">
            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                {FIELDS.slice(0, 2).map((field) => {
                  const fieldId = `${idPrefix}-${field.name}`
                  const errorId = `${fieldId}-error`
                  const hasError = Boolean(errors[field.name])
                  return (
                    <div key={field.name} className="flex flex-col gap-2">
                      <label htmlFor={fieldId} className="text-body-sm font-medium text-text">
                        {field.label}
                      </label>
                      <input
                        id={fieldId}
                        name={field.name}
                        type={field.type}
                        value={values[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className={inputClasses(hasError)}
                        aria-invalid={hasError}
                        aria-describedby={hasError ? errorId : undefined}
                      />
                      {hasError && (
                        <p id={errorId} role="alert" className="flex items-center gap-1.5 text-body-sm text-red-400">
                          <AlertCircle size={ICON_SIZE.sm} aria-hidden="true" />
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>

              {(() => {
                const field = FIELDS[2]
                const fieldId = `${idPrefix}-${field.name}`
                const errorId = `${fieldId}-error`
                const hasError = Boolean(errors[field.name])
                return (
                  <div className="mt-5 flex flex-col gap-2">
                    <label htmlFor={fieldId} className="text-body-sm font-medium text-text">
                      {field.label}
                    </label>
                    <input
                      id={fieldId}
                      name={field.name}
                      type={field.type}
                      value={values[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={inputClasses(hasError)}
                      aria-invalid={hasError}
                      aria-describedby={hasError ? errorId : undefined}
                    />
                    {hasError && (
                      <p id={errorId} role="alert" className="flex items-center gap-1.5 text-body-sm text-red-400">
                        <AlertCircle size={ICON_SIZE.sm} aria-hidden="true" />
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                )
              })()}

              <div className="mt-5 flex flex-col gap-2">
                <label htmlFor={`${idPrefix}-message`} className="text-body-sm font-medium text-text">
                  Message
                </label>
                <textarea
                  id={`${idPrefix}-message`}
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about the opportunity or question."
                  className={inputClasses(Boolean(errors.message))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
                />
                {errors.message && (
                  <p
                    id={`${idPrefix}-message-error`}
                    role="alert"
                    className="flex items-center gap-1.5 text-body-sm text-red-400"
                  >
                    <AlertCircle size={ICON_SIZE.sm} aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={status === 'sending' ? Loader2 : Send}
                disabled={status === 'sending'}
                className={cn('mt-6 self-start', status === 'sending' && '[&_svg]:animate-spin')}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </Button>

              <div aria-live="polite" className="mt-4">
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.p
                      key="success"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: DURATION.base, ease: EASE.out }}
                      className="flex items-center gap-2 text-body-sm text-accent-soft"
                    >
                      <CheckCircle2 size={ICON_SIZE.sm} aria-hidden="true" />
                      Thanks — your message is on its way. I&apos;ll get back to you soon.
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: DURATION.base, ease: EASE.out }}
                      className="flex items-start gap-2 text-body-sm text-red-400"
                    >
                      <AlertCircle size={ICON_SIZE.sm} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        Something went wrong sending that. Feel free to email me directly at{' '}
                        <a href={`mailto:${SITE.email}`} className="underline">
                          {SITE.email}
                        </a>
                        .
                      </span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </Section>
  )
}

export default Contact
