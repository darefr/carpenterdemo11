import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { services } from '@/lib/content'
import { contact, mobileNav, whatsappLink } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="shell pt-16 pb-28 sm:pt-20 lg:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" size="md" />
            <p className="mt-6 max-w-sm text-pretty text-ivory/70">
              Custom interiors and crafted woodwork — designed around the way you live, lit with care and made to last.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="eyebrow text-bronze">Studio</h2>
              <ul className="mt-5 flex flex-col">
                {mobileNav.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-9 items-center text-ivory/75 hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-bronze">Services</h2>
              <ul className="mt-5 flex flex-col">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="inline-flex min-h-9 items-center text-ivory/75 hover:text-ivory">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-bronze">Contact</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {contact.phones.map((p) => (
                  <li key={p.tel}>
                    <span className="block text-[0.75rem] tracking-[0.12em] text-ivory/50 uppercase">{p.label}</span>
                    <a href={`tel:${p.tel}`} className="inline-flex min-h-9 items-center text-ivory/85 hover:text-ivory">
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center text-bronze underline-offset-4 hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-[0.8125rem] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{`© ${new Date().getFullYear()} Sajan Interior Design. All rights reserved.`}</p>
          <p className="eyebrow">Interiors · Woodwork · Lighting</p>
        </div>
      </div>
    </footer>
  )
}
