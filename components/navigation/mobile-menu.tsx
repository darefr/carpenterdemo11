'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { ThemeToggle } from '@/components/navigation/theme-toggle'
import { accountNav, mobileNav, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('a, button')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      className={cn(
        'fixed inset-0 z-[60] flex flex-col bg-walnut text-ivory transition-[opacity,visibility] duration-500 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <div className="shell flex h-16 shrink-0 items-center justify-between">
        <Logo tone="light" size="sm" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="-mr-2 inline-flex size-11 items-center justify-center text-ivory hover:text-bronze"
          aria-label="Close menu"
        >
          <X className="size-6" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <nav aria-label="Mobile" className="shell pt-6 pb-8">
          <ul className="flex flex-col">
            {mobileNav.map((item, i) => {
              const active = isActive(pathname, item.href)
              return (
                <li
                  key={item.href}
                  className={cn('border-b border-ivory/10 transition-all duration-500', open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')}
                  style={{ transitionDelay: open ? `${80 + i * 35}ms` : '0ms' }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className="flex min-h-14 items-center justify-between gap-4 py-2"
                  >
                    <span className={cn('font-serif text-[1.75rem] leading-tight', active ? 'text-bronze' : 'text-ivory')}>
                      {item.label}
                    </span>
                    {active && <span className="eyebrow text-bronze">Current</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <section aria-labelledby="mobile-account-heading" className="border-t border-bronze/30 bg-charcoal/40">
          <div className="shell py-8">
            <div className="flex items-center justify-between">
              <h2 id="mobile-account-heading" className="eyebrow text-bronze">
                My Account
              </h2>
              <ThemeToggle />
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4">
              {accountNav.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-11 items-center text-[0.9375rem]',
                        active ? 'text-bronze' : 'text-ivory/85 hover:text-ivory',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex min-h-12 items-center justify-between bg-bronze px-5 text-[0.8125rem] font-medium tracking-[0.1em] text-walnut uppercase"
            >
              Chat on WhatsApp
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
