import type { Metadata } from 'next'
import Image from 'next/image'
import { ConsultationCta } from '@/components/consultation-cta'
import { PageHeader } from '@/components/page-header'
import { photos } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story and approach behind Sajan Interior Design — interiors, woodwork and lighting made to measure.',
  alternates: { canonical: '/about' },
}

const values = [
  { title: 'Design', body: 'Every piece starts on paper, drawn to the room, the wall and the people who will use it.' },
  { title: 'Woodwork', body: 'Cut, joined and finished with care — the edges, joints and surfaces are where quality shows.' },
  { title: 'Lighting', body: 'Planned with the woodwork, not after it. Concealed lines and lit niches bring the craft forward.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the Studio"
        title={
          <>
            Interiors with the <em className="text-charcoal dark:text-bronze">patience</em> of a workshop.
          </>
        }
        intro="Sajan Interior Design is a design and woodwork studio. We plan, make and light interiors — homes, pooja rooms, kitchens and commercial spaces — so that each one feels made for the people inside it."
        crumbs={[{ href: '/about', label: 'About' }]}
      />

      <section className="pb-20 sm:pb-28">
        <div className="shell grid gap-4 sm:grid-cols-12 sm:gap-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted sm:col-span-7 sm:aspect-[4/3]">
            <Image src={photos.bar.src} alt={photos.bar.alt} fill sizes="(min-width: 640px) 58vw, 100vw" quality={80} className="object-cover" preload />
          </div>
          <div className="relative hidden aspect-[3/4] overflow-hidden bg-muted sm:col-span-5 sm:block">
            <Image
              src={photos.mandir.src}
              alt={photos.mandir.alt}
              fill
              sizes="40vw"
              quality={80}
              className="object-cover"
              style={{ objectPosition: photos.mandir.position }}
            />
          </div>
        </div>
      </section>

      <section className="section-y bg-card">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted-foreground">Our Philosophy</p>
            <h2 className="text-h2 mt-4 text-balance">Listen first. Then make it well.</h2>
          </div>
          <div className="flex flex-col gap-5 text-pretty text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>
              Good interiors begin with understanding — how a family prays, cooks and rests, or how guests move through a
              restaurant. Only then do we decide what to make.
            </p>
            <p>
              We work with real materials and real proportions. A feature wall is composed to align with the ceiling; a
              mandir is lit so it glows rather than glares; a kitchen is planned around the cook, not a catalogue.
            </p>
            <p>
              The result should feel calm, considered and personal — and still look right years after it is handed over.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="shell">
          <p className="eyebrow text-muted-foreground">Three Disciplines, One Studio</p>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {values.map((v) => (
              <div key={v.title} className="border-t border-foreground pt-6">
                <h3 className="text-h3">{v.title}</h3>
                <p className="mt-3 text-pretty text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta photo={photos.wallPanel} />
    </>
  )
}
