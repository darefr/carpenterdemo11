import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  crumbs?: { href: string; label: string }[]
  className?: string
  children?: React.ReactNode
}

export function PageHeader({ eyebrow, title, intro, crumbs, className, children }: Props) {
  return (
    <header className={cn('pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-44', className)}>
      <div className="shell">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-[0.8125rem] text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1">
                  <ChevronRight aria-hidden className="size-3.5" />
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-foreground">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-foreground">
                      {c.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="reveal max-w-3xl">
          <p className="eyebrow text-muted-foreground">{eyebrow}</p>
          <h1 className="text-h1 mt-4 text-balance">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-pretty text-muted-foreground">{intro}</p>}
        </div>
        {children}
      </div>
    </header>
  )
}
