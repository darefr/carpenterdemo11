import Link from 'next/link'
import { Lock } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { accountNav } from '@/lib/site'
import { cn } from '@/lib/utils'

type Props = {
  current: string
  title: string
  willShow: string[]
}

export function AccountNav({ current }: { current: string }) {
  const links = [{ href: '/account', label: 'Overview' }, ...accountNav.filter((l) => !['/account/sign-in', '/account/register'].includes(l.href))]
  return (
    <nav aria-label="Account" className="-mx-1 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:gap-0 lg:overflow-visible">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={current === l.href ? 'page' : undefined}
          className={cn(
            'min-h-11 shrink-0 border px-4 py-2.5 text-[0.875rem] lg:border-0 lg:border-l-2 lg:px-5',
            current === l.href ? 'border-foreground bg-foreground text-background lg:border-bronze lg:bg-transparent lg:text-foreground' : 'border-border text-muted-foreground hover:text-foreground',
          )}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  )
}

/*
 * Customer accounts need a real auth provider before private data can be shown.
 * Until one is connected there is never a signed-in session, so every private
 * account page renders this locked state instead of any customer data.
 */
export function AccountGate({ current, title, willShow }: Props) {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <AccountNav current={current} />
      </div>
      <div className="lg:col-span-8 lg:col-start-5">
        <div className="border border-border bg-card p-6 sm:p-10">
          <Lock aria-hidden className="size-6 text-charcoal dark:text-bronze" strokeWidth={1.5} />
          <h2 className="text-h3 mt-5">Sign in to view {title.toLowerCase()}</h2>
          <p className="mt-3 max-w-lg text-pretty text-muted-foreground">
            This page is private. Customer accounts are being prepared and are not open for sign-in yet, so no personal information is
            stored or shown here.
          </p>
          <h3 className="eyebrow mt-8 text-muted-foreground">Once accounts open, you will see</h3>
          <ul className="mt-4 flex flex-col gap-2">
            {willShow.map((w) => (
              <li key={w} className="flex items-start gap-3 text-[0.9375rem]">
                <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-bronze" />
                {w}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/account/sign-in">Sign In</CtaLink>
            <CtaLink href="/contact" variant="outline" arrow={false}>
              Enquire Without an Account
            </CtaLink>
          </div>
        </div>
      </div>
    </div>
  )
}
