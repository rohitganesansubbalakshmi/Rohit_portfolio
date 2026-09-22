import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Mail, Linkedin, Github, Loader2, Check } from 'lucide-react'
import NodeMark from './NodeMark.jsx'
import { profile } from '../data/content.js'
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  isEmailConfigured,
} from '../data/emailConfig.js'

const EMPTY = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name so I know who I’m replying to.'
    if (!form.email.trim()) next.email = 'Enter an email address for the reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'That email address doesn’t look right — check the format.'
    if (!form.message.trim()) next.message = 'Add a short description of the project.'
    else if (form.message.trim().length < 12)
      next.message = 'Add a little more detail — at least a sentence.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  // Direct fallback: opens Gmail compose with the message pre-filled.
  // This works even before EmailJS is configured and routes straight to the
  // recipient's inbox in a browser where Gmail is the default mail client.
  const sendViaMailClient = () => {
    const subject = form.subject || `Project enquiry from ${form.name}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email,
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    setStatus('sent')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!isEmailConfigured()) {
      sendViaMailClient()
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || `Project enquiry from ${form.name}`,
          message: form.message,
          to_email: profile.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      )
      setStatus('sent')
      setForm(EMPTY)
    } catch (err) {
      console.error('Email send failed:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <NodeMark className="mb-6" />
            <h2 className="text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl">
              Let’s build something useful.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
              Tell me what you’re trying to build and I’ll come back with how
              I’d approach it.
            </p>

            <ul className="mt-10 space-y-3">
              <ContactLink
                icon={Mail}
                href={`mailto:${profile.email}`}
                label={profile.email}
              />
              <ContactLink
                icon={Linkedin}
                href={profile.linkedin}
                label="LinkedIn"
                external
              />
              <ContactLink
                icon={Github}
                href={profile.github}
                label="GitHub"
                external
              />
            </ul>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="name"
                label="Your name"
                value={form.name}
                onChange={update('name')}
                error={errors.name}
                autoComplete="name"
              />
              <Field
                id="email"
                type="email"
                label="Email"
                value={form.email}
                onChange={update('email')}
                error={errors.email}
                autoComplete="email"
              />
            </div>

            <div className="mt-5">
              <Field
                id="subject"
                label="Subject"
                optional
                value={form.subject}
                onChange={update('subject')}
                error={errors.subject}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-sm font-medium text-bone">
                Project details
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={update('message')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`mt-2 w-full resize-y rounded-xl border bg-ink px-4 py-3 text-base text-bone placeholder:text-mist/50 transition-colors focus:border-brass focus:outline-none ${
                  errors.message ? 'border-red-400/70' : 'border-line'
                }`}
                placeholder="What are you building, and what's the timeline?"
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-sm text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:bg-brass disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' && <Loader2 size={16} className="animate-spin" />}
              {status === 'sent' && <Check size={16} />}
              {status === 'sending'
                ? 'Sending…'
                : status === 'sent'
                  ? 'Message sent'
                  : 'Start a Project'}
            </button>

            <div aria-live="polite" className="mt-4">
              {status === 'sent' && (
                <p className="text-sm text-brass">
                  Thanks — your message is on its way. I’ll reply to the address
                  you gave.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400">
                  The message didn’t send. Email{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline underline-offset-2"
                  >
                    {profile.email}
                  </a>{' '}
                  directly and it’ll reach me.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, type = 'text', value, onChange, error, optional, autoComplete }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-bone">
        {label}
        {optional && <span className="ml-1.5 text-xs text-mist">(optional)</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-xl border bg-ink px-4 py-3 text-base text-bone placeholder:text-mist/50 transition-colors focus:border-brass focus:outline-none ${
          error ? 'border-red-400/70' : 'border-line'
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

function ContactLink({ icon: Icon, href, label, external }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group inline-flex items-center gap-3 text-base text-mist transition-colors hover:text-brass"
      >
        <span className="rounded-lg border border-line p-2 transition-colors group-hover:border-brass/50">
          <Icon size={16} strokeWidth={1.6} />
        </span>
        {label}
      </a>
    </li>
  )
}
