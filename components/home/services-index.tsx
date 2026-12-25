import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { services } from '@/lib/content'

export function ServicesIndex() {
  return (
    <section className="section-y bg-card">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What We Make"
            title="Five crafts, one standard of finish."
            intro="Each service below reflects work we have completed. Have something else in mind? Ask us."
          />
          <Link href="/services" className="eyebrow inline-flex min-h-11 items-center gap-2 text-foreground hover:underline underline-offset-4">
            All services <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>

        <ul className="mt-12 border-t border-foreground/15 lg:mt-16">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-foreground/15">
              <Link
                href={`/services/${s.slug}`}
                className="group grid grid-cols-[5.5rem_1fr] items-center gap-x-5 gap-y-2 py-5 sm:grid-cols-[8rem_1fr] sm:py-6 lg:grid-cols-12 lg:gap-x-8"
              >
                <span className="relative row-span-2 block aspect-[4/5] overflow-hidden bg-muted lg:col-span-2 lg:row-span-1">
                  <Image
                    src={s.photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 12vw, 8rem"
                    quality={70}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    style={{ objectPosition: s.photo.position }}
                  />
                </span>
                <span className="text-h3 self-end text-foreground lg:col-span-4 lg:self-center">{s.title}</span>
                <span className="self-start text-[0.9375rem] text-pretty text-muted-foreground lg:col-span-5 lg:self-center">{s.short}</span>
                <span className="hidden items-center justify-end lg:col-span-1 lg:flex">
                  <span className="sr-only">Explore {s.title}</span>
                  <span className="inline-flex size-11 items-center justify-center border border-foreground/20 transition-colors duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
