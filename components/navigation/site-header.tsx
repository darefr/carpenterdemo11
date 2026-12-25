'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Search, UserRound } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { MobileMenu } from '@/components/navigation/mobile-menu'
import { SearchDialog } from '@/components/navigation/search-dialog'
import { primaryNav } from '@/lib/site'
import { cn } from '@/lib/utils'

export function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const overHero = pathname === '/' && !scrolled
  const iconBtn = cn(
    'inline-flex size-11 items-center justify-center transition-colors',
    overHero ? 'text-ivory hover:text-bronze' : 'text-foreground hover:text-charcoal dark:hover:text-bronze',
  )

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          overHero
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-border bg-background/92 backdrop-blur-md',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo tone={overHero ? 'light' : 'auto'} size="sm" className="lg:hidden" />
          <Logo tone={overHero ? 'light' : 'auto'} size="md" className="hidden lg:flex" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex h-11 items-center px-3 text-[0.8125rem] font-medium tracking-[0.06em] transition-colors',
                        overHero ? 'text-ivory/85 hover:text-ivory' : 'text-foreground/75 hover:text-foreground',
                        active && (overHero ? 'text-ivory' : 'text-foreground'),
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={cn(
                          'absolute inset-x-3 bottom-2 h-px origin-left bg-bronze transition-transform duration-500',
                          active ? 'scale-x-100' : 'scale-x-0',
                        )}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center">
            <button type="button" onClick={() => setSearchOpen(true)} className={iconBtn} aria-label="Search the site">
              <Search className="size-5" strokeWidth={1.5} />
            </button>
            <Link href="/account" className={cn(iconBtn, 'hidden lg:inline-flex')} aria-label="My account">
              <UserRound className="size-5" strokeWidth={1.5} />
            </Link>
            <Link
              href="/contact"
              className={cn(
                'ml-3 hidden min-h-11 items-center px-5 text-[0.75rem] font-medium tracking-[0.12em] uppercase transition-colors lg:inline-flex',
                overHero ? 'bg-bronze text-walnut hover:bg-ivory' : 'bg-primary text-primary-foreground hover:bg-charcoal dark:hover:bg-beige',
              )}
            >
              Request a Consultation
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={cn(iconBtn, '-mr-2 lg:hidden')}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="size-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
