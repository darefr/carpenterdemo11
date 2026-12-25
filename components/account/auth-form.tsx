'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Info } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

const fieldCls =
  'mt-2 block w-full min-h-12 border border-input bg-background px-4 py-3 text-[1rem] text-foreground hover:border-foreground/60 focus-visible:border-foreground focus-visible:outline-none aria-[invalid=true]:border-destructive'

export function AuthForm({ mode }: { mode: 'sign-in' | 'register' }) {
  const register = mode === 'register'
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const password = String(data.get('password') ?? '')
    const next: Record<string, string> = {}
    if (register && name.length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 8) next.password = 'Password must be at least 8 characters.'
    setErrors(next)
    setNotice(Object.keys(next).length === 0)
  }

  const field = (id: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`a-${id}`} className="text-[0.875rem] font-medium">
        {label}
      </label>
      <input
        id={`a-${id}`}
        name={id}
        className={fieldCls}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={errors[id] ? `a-${id}-error` : undefined}
        {...props}
      />
      {errors[id] && (
        <p id={`a-${id}-error`} className="mt-2 text-[0.875rem] text-destructive">
          {errors[id]}
        </p>
      )}
    </div>
  )

  return (
    <div>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        {register && field('name', 'Full name', { autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('password', 'Password', { type: 'password', autoComplete: register ? 'new-password' : 'current-password' })}
        <button
          type="submit"
          className="mt-2 inline-flex min-h-12 items-center justify-center bg-primary px-7 text-[0.8125rem] font-medium tracking-[0.08em] text-primary-foreground uppercase hover:bg-charcoal dark:hover:bg-beige"
        >
          {register ? 'Create Account' : 'Sign In'}
        </button>
      </form>

      {notice && (
        <div role="status" className="mt-6 flex gap-3 border border-border bg-card p-5 text-[0.9375rem]">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-charcoal dark:text-bronze" strokeWidth={1.5} />
          <p className="text-pretty">
            Customer accounts are not open yet, so you have not been {register ? 'registered' : 'signed in'} and nothing was saved. You can
            still{' '}
            <Link href="/contact" className="underline underline-offset-4">
              send an enquiry
            </Link>{' '}
            or{' '}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <p className="mt-8 text-[0.9375rem] text-muted-foreground">
        {register ? 'Already have an account? ' : 'New here? '}
        <Link href={register ? '/account/sign-in' : '/account/register'} className="text-foreground underline underline-offset-4">
          {register ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </div>
  )
}
