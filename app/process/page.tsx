import type { Metadata } from 'next'
import Image from 'next/image'
import { ConsultationCta } from '@/components/consultation-cta'
import { CtaLink } from '@/components/cta-link'
import { PageHeader } from '@/components/page-header'
import { photos, processSteps } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'How a Sajan Interior Design project moves from first consultation to installation and handover.',
  alternates: { canonical: '/process' },
}

const stepPhotos = [null, null, photos.wallPanel, null, photos.bedroom, null]

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Process"
        title="Six stages, one conversation."
        intro="This is how a project typically unfolds. Every job is different, so the exact steps and timings are agreed with you at the start."
        crumbs={[{ href: '/process', label: 'Process' }]}
      />

      <section className="pb-20 sm:pb-28">
        <div className="shell">
          <ol className="relative border-l border-foreground/15 lg:border-l-0">
            {processSteps.map((step, i) => {
              const photo = stepPhotos[i]
              return (
                <li key={step.title} className="relative grid gap-6 pb-14 pl-8 last:pb-0 lg:grid-cols-12 lg:gap-12 lg:border-t lg:border-foreground/15 lg:pt-12 lg:pb-12 lg:pl-0">
                  <span aria-hidden className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-bronze lg:hidden" />
                  <span className="font-serif text-[2.75rem] leading-none text-bronze lg:col-span-2 lg:text-[4rem]">{String(i + 1).padStart(2, '0')}</span>
                  <div className="lg:col-span-5">
                    <h2 className="type-h3">{step.title}</h2>
                    <p className="mt-3 max-w-lg text-pretty text-muted-foreground">{step.body}</p>
                  </div>
                  {photo && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted lg:col-span-4 lg:col-start-9">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, 90vw" quality={75} className="object-cover" style={{ objectPosition: photo.position }} />
                    </div>
                  )}
                </li>
              )
            })}
          </ol>

          <div className="mt-16 flex flex-col gap-6 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="max-w-xl font-serif text-[1.375rem] leading-snug text-balance">Ready for step one? Tell us about your space.</p>
            <CtaLink href="/contact">Book a Consultation</CtaLink>
          </div>
        </div>
      </section>

      <ConsultationCta photo={photos.bar} />
    </>
  )
}
