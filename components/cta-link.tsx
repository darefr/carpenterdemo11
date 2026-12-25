import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  solid: 'bg-primary text-primary-foreground hover:bg-charcoal dark:hover:bg-beige',
  bronze: 'bg-bronze text-walnut hover:bg-ivory',
  outline: 'border border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background',
  'outline-light': 'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-walnut',
  text: 'px-0 text-foreground underline-offset-[6px] hover:underline',
}

export const ctaBase =
  'group inline-flex min-h-11 items-center justify-center gap-2 px-5 text-[0.8125rem] font-medium tracking-[0.08em] uppercase transition-colors duration-300 sm:min-h-12 sm:px-7'

type CtaLinkProps = {
  href: string
  children: React.ReactNode
  variant?: keyof typeof variants
  className?: string
  external?: boolean
  arrow?: boolean
}

export function CtaLink({ href, children, variant = 'solid', className, external, arrow = true }: CtaLinkProps) {
  const cls = cn(ctaBase, variants[variant], variant === 'text' && 'min-h-0 sm:min-h-0 sm:px-0', className)
  const icon = arrow ? (
    <ArrowUpRight
      aria-hidden
      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  ) : null
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        {icon}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  )
}
