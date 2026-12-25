'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react'
import { services } from '@/lib/content'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

type Values = {
  name: string
  phone: string
  email: string
  service: string
  location: string
  budget: string
  description: string
}

type Errors = Partial<Record<keyof Values, string>>

const budgets = ['Under ₹1 lakh / NPR 1.5 lakh', '₹1–3 lakh / NPR 1.5–5 lakh', '₹3–8 lakh / NPR 5–13 lakh', 'Above ₹8 lakh / NPR 13 lakh', 'Not sure yet']

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  else if (v.name.length > 80) e.name = 'Name is too long.'
  const digits = v.phone.replace(/[^\d]/g, '')
  if (digits.length < 7 || digits.length > 15) e.phone = 'Enter a valid phone number, including country code if outside your country.'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'That email address does not look right.'
  if (!v.service) e.service = 'Choose the service you need.'
  if (v.location.trim().length < 2) e.location = 'Tell us the city or area of the project.'
  if (v.description.trim().length < 15) e.description = 'Add a few more details (at least 15 characters).'
  else if (v.description.length > 1500) e.description = 'Please keep this under 1500 characters.'
  return e
}

const fieldCls =
  'mt-2 block w-full min-h-12 border border-input bg-background px-4 py-3 text-[1rem] text-foreground transition-colors placeholder:text-muted-foreground/60 hover:border-foreground/60 focus-visible:border-foreground focus-visible:outline-none aria-[invalid=true]:border-destructive'

export function ContactForm({ defaultService = '' }: { defaultService?: string }) {
  const [values, setValues] = useState<Values>({
    name: '',
    phone: '',
    email: '',
    service: services.some((s) => s.slug === defaultService) ? defaultService : '',
    location: '',
    budget: '',
    description: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [fileName, setFileName] = useState('')
  const mountedAt = useRef(Date.now())
  const honeypot = useRef<HTMLInputElement>(null)
  const sentLink = useRef('')

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k: keyof Values) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, phone: true, email: true, service: true, location: true, description: true })
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    if (honeypot.current?.value || Date.now() - mountedAt.current < 2500) return

    setStatus('sending')
    const serviceTitle = services.find((s) => s.slug === values.service)?.title ?? 'Other'
    const message = [
      'New enquiry — Sajan Interior Design website',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email ? `Email: ${values.email.trim()}` : null,
      `Service: ${serviceTitle}`,
      `Location: ${values.location.trim()}`,
      values.budget ? `Budget: ${values.budget}` : null,
      '',
      values.description.trim(),
      fileName ? `\n(I will attach my reference image: ${fileName})` : null,
    ]
      .filter((l): l is string => l !== null)
      .join('\n')

    sentLink.current = whatsappLink(message)
    window.setTimeout(() => {
      window.open(sentLink.current, '_blank', 'noopener,noreferrer')
      setStatus('sent')
    }, 400)
  }

  if (status === 'sent') {
    return (
      <div className="border border-border bg-card p-6 sm:p-10" role="status">
        <CheckCircle2 aria-hidden className="size-8 text-charcoal dark:text-bronze" strokeWidth={1.5} />
        <h2 className="text-h3 mt-5">Your enquiry is ready in WhatsApp.</h2>
        <p className="mt-3 max-w-lg text-pretty text-muted-foreground">
          We opened WhatsApp with your details filled in. Press <strong className="font-medium text-foreground">send</strong> there to
          deliver it{fileName ? ', and attach your reference image in the same chat' : ''}. Nothing is sent until you do.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <a href={sentLink.current} target="_blank" rel="noopener noreferrer" className="eyebrow inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
            WhatsApp did not open? Try again <ArrowUpRight aria-hidden className="size-4" />
          </a>
          <button type="button" onClick={() => setStatus('idle')} className="eyebrow inline-flex min-h-11 items-center text-muted-foreground hover:text-foreground">
            Edit enquiry
          </button>
        </div>
      </div>
    )
  }

  const err = (k: keyof Values) =>
    touched[k] && errors[k] ? (
      <p id={`f-${k}-error`} className="mt-2 text-[0.875rem] text-destructive">
        {errors[k]}
      </p>
    ) : null
  const aria = (k: keyof Values) => ({
    'aria-invalid': Boolean(touched[k] && errors[k]),
    'aria-describedby': touched[k] && errors[k] ? `f-${k}-error` : undefined,
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="f-name" className="text-[0.875rem] font-medium">
          Full name <span className="text-muted-foreground">*</span>
        </label>
        <input id="f-name" name="name" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} className={fieldCls} {...aria('name')} />
        {err('name')}
      </div>
      <div>
        <label htmlFor="f-phone" className="text-[0.875rem] font-medium">
          Phone number <span className="text-muted-foreground">*</span>
        </label>
        <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+977 or +91…" value={values.phone} onChange={set('phone')} onBlur={blur('phone')} className={fieldCls} {...aria('phone')} />
        {err('phone')}
      </div>
      <div>
        <label htmlFor="f-email" className="text-[0.875rem] font-medium">
          Email <span className="text-muted-foreground">(optional)</span>
        </label>
        <input id="f-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} onBlur={blur('email')} className={fieldCls} {...aria('email')} />
        {err('email')}
      </div>
      <div>
        <label htmlFor="f-service" className="text-[0.875rem] font-medium">
          Service required <span className="text-muted-foreground">*</span>
        </label>
        <select id="f-service" name="service" value={values.service} onChange={set('service')} onBlur={blur('service')} className={fieldCls} {...aria('service')}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="other">Something else</option>
        </select>
        {err('service')}
      </div>
      <div>
        <label htmlFor="f-location" className="text-[0.875rem] font-medium">
          Project location <span className="text-muted-foreground">*</span>
        </label>
        <input id="f-location" name="location" autoComplete="address-level2" placeholder="City or area" value={values.location} onChange={set('location')} onBlur={blur('location')} className={fieldCls} {...aria('location')} />
        {err('location')}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-budget" className="text-[0.875rem] font-medium">
          Budget range <span className="text-muted-foreground">(optional)</span>
        </label>
        <select id="f-budget" name="budget" value={values.budget} onChange={set('budget')} className={fieldCls}>
          <option value="">Prefer not to say</option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-description" className="text-[0.875rem] font-medium">
          Project description <span className="text-muted-foreground">*</span>
        </label>
        <textarea
          id="f-description"
          name="description"
          rows={5}
          placeholder="Which room, approximate size, the look you like, and anything that must fit."
          value={values.description}
          onChange={set('description')}
          onBlur={blur('description')}
          className={cn(fieldCls, 'resize-y leading-relaxed')}
          {...aria('description')}
        />
        <div className="flex justify-between gap-4">
          {err('description') ?? <span />}
          <span className="mt-2 text-[0.75rem] text-muted-foreground">{values.description.length}/1500</span>
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-file" className="text-[0.875rem] font-medium">
          Reference image <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          id="f-file"
          type="file"
          accept="image/*"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
          aria-describedby="f-file-help"
          className="mt-2 block w-full text-[0.875rem] text-muted-foreground file:mr-4 file:min-h-11 file:cursor-pointer file:border file:border-foreground/30 file:bg-transparent file:px-4 file:text-[0.8125rem] file:font-medium file:text-foreground hover:file:border-foreground"
        />
        <p id="f-file-help" className="mt-2 text-[0.8125rem] text-muted-foreground">
          WhatsApp links cannot carry files, so you will attach this image in the chat after it opens.
        </p>
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-company">Company</label>
        <input ref={honeypot} id="f-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[0.8125rem] text-pretty text-muted-foreground">
          Online form delivery is not connected yet, so your enquiry is sent through WhatsApp. You review it before anything is sent.
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-primary px-7 text-[0.8125rem] font-medium tracking-[0.08em] text-primary-foreground uppercase transition-colors hover:bg-charcoal disabled:opacity-70 dark:hover:bg-beige"
        >
          {status === 'sending' ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Preparing…
            </>
          ) : (
            <>
              Send via WhatsApp <ArrowUpRight aria-hidden className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
