'use client'

import { cn } from '@/lib/utils'

type Props<T extends string> = {
  options: readonly T[]
  active: T | 'All'
  onChange: (value: T | 'All') => void
  label: string
}

export function FilterBar<T extends string>({ options, active, onChange, label }: Props<T>) {
  const all: (T | 'All')[] = ['All', ...options]
  return (
    <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
      {all.map((opt) => {
        const on = opt === active
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(opt)}
            className={cn(
              'min-h-11 shrink-0 border px-5 text-[0.8125rem] tracking-[0.04em] transition-colors',
              on ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground hover:border-foreground',
            )}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}
