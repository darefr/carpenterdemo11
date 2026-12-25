import Image from 'next/image'
import { CtaLink } from '@/components/cta-link'
import { photos } from '@/lib/content'

export function BrandIntro() {
  return (
    <section className="section-y">
      <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted-foreground">The Studio</p>
          <h2 className="type-h2 mt-4 text-balance">
            Rooms that are <em className="text-charcoal dark:text-bronze">made</em>, not assembled.
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-pretty text-muted-foreground">
            <p>
              Sajan Interior Design brings design, woodwork and lighting together under one roof. Every piece is drawn for
              its wall, built to its measurements and lit so the craft can be seen.
            </p>
            <p>From a single mandir unit to a complete restaurant bar, the approach stays the same: listen first, then make it well.</p>
          </div>
          <CtaLink href="/about" variant="outline" className="mt-8">
            Discover Our Story
          </CtaLink>
        </div>

        <figure className="relative lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted sm:aspect-[16/10]">
            <Image
              src={photos.barWide.src}
              alt={photos.barWide.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              quality={80}
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 flex justify-between text-[0.8125rem] text-muted-foreground">
            <span>Marble Arch Bar</span>
            <span>Commercial interior</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
