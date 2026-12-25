import type { Metadata } from 'next'
import Image from 'next/image'
import { ConsultationCta } from '@/components/consultation-cta'
import { CtaLink } from '@/components/cta-link'
import { PageHeader } from '@/components/page-header'
import { services } from '@/lib/content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Mandir and pooja units, feature wall panels, bedroom interiors, modular kitchens and commercial bar interiors.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What we design and make."
        intro="Each service here reflects completed work from our portfolio. If your project falls outside these, tell us about it — we will answer honestly."
        crumbs={[{ href: '/services', label: 'Services' }]}
      />

      <div className="flex flex-col pb-24 sm:pb-32">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-24 border-t border-border py-12 sm:py-16 lg:py-20">
            <div className="shell grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className={cn('relative aspect-[4/5] overflow-hidden bg-muted md:col-span-5', i % 2 === 1 && 'md:order-2 md:col-start-8')}>
                <Image
                  src={s.photo.src}
                  alt={s.photo.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  quality={80}
                  preload={i === 0}
                  className="object-cover"
                  style={{ objectPosition: s.photo.position }}
                />
              </div>
              <div className={cn('md:col-span-6', i % 2 === 1 ? 'md:order-1 md:col-start-1' : 'md:col-start-7')}>
                <p className="eyebrow text-muted-foreground">{s.category}</p>
                <h2 id={`${s.slug}-title`} className="type-h2 mt-3 text-balance">
                  {s.title}
                </h2>
                <p className="mt-5 max-w-lg text-pretty text-muted-foreground">{s.short}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2 text-[0.9375rem] sm:grid-cols-2">
                  {s.details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-bronze" />
                      {d}
                    </li>
                  ))}
                </ul>
                <CtaLink href={`/services/${s.slug}`} variant="outline" className="mt-8">
                  Explore Service
                </CtaLink>
              </div>
            </div>
          </section>
        ))}
      </div>

      <ConsultationCta />
    </>
  )
}
