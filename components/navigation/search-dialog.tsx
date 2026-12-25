'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { searchIndex } from '@/lib/content'
import { cn } from '@/lib/utils'

const suggestions = ['Mandir', 'Kitchen', 'Bedroom', 'Wall panel', 'Bar']

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => inputRef.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const terms = q.split(/\s+/)
    return searchIndex
      .map((entry) => {
        const hay = `${entry.title} ${entry.text} ${entry.kind}`.toLowerCase()
        const title = entry.title.toLowerCase()
        if (!terms.every((t) => hay.includes(t))) return null
        const score = terms.reduce((s, t) => s + (title.includes(t) ? 3 : 1), 0)
        return { entry, score }
      })
      .filter((r): r is NonNullable<typeof r> => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
  }, [query])

  const close = () => {
    onClose()
    setQuery('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      inert={!open}
      className={cn(
        'fixed inset-0 z-[70] transition-[opacity,visibility] duration-300',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <button type="button" aria-label="Close search" tabIndex={-1} onClick={close} className="absolute inset-0 bg-walnut/70" />
      <div className="relative bg-background shadow-2xl">
        <div className="shell py-5 sm:py-8">
          <div className="flex items-center gap-3 border-b border-foreground/25 pb-3 focus-within:border-foreground">
            <Search aria-hidden className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
            <label htmlFor="site-search" className="sr-only">
              Search services, projects and pages
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, projects, pages"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent font-serif text-[1.375rem] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:outline-none sm:text-[1.75rem] [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  inputRef.current?.focus()
                }}
                className="eyebrow inline-flex min-h-11 items-center px-2 text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Close search"
              className="inline-flex size-11 items-center justify-center text-foreground hover:text-charcoal"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-5 max-h-[60vh] overflow-y-auto" aria-live="polite">
            {!query && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow mr-2 text-muted-foreground">Try</span>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="min-h-10 border border-border px-4 text-sm text-foreground hover:border-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {query && results.length === 0 && (
              <p className="py-6 text-muted-foreground">
                {'Nothing matches “'}
                {query}
                {'”. Try a room or service — for example “kitchen” or “mandir”.'}
              </p>
            )}
            {results.length > 0 && (
              <ul className="divide-y divide-border">
                {results.map(({ entry }) => (
                  <li key={entry.href + entry.title}>
                    <Link
                      href={entry.href}
                      onClick={close}
                      className="group flex min-h-14 items-center justify-between gap-4 py-3 focus-visible:outline-offset-0"
                    >
                      <span className="flex flex-col">
                        <span className="text-[1.0625rem] text-foreground">{entry.title}</span>
                        <span className="eyebrow mt-1 text-muted-foreground">{entry.kind}</span>
                      </span>
                      <ArrowRight aria-hidden className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
