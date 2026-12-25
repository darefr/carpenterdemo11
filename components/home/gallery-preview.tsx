import Image from 'next/image'
import Link from 'next/link'
import { CtaLink } from '@/components/cta-link'
import { photos } from '@/lib/content'

const strip = [
  { photo: photos.kitchen, cls: 'aspect-[4/5]', category: 'Kitchens' },
  { photo: photos.mandir, cls: 'aspect-[3/5]', category: 'Pooja Units' },
  { photo: photos.bar, cls: 'aspect-[4/3]', category: 'Commercial' },
  { photo: photos.bedroom, cls: 'aspect-[4/5]', category: 'Bedrooms' },
]

export function GalleryPreview() {
  return (
    <section className="section-y overflow-hidden">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow text-muted-foreground">Gallery</p>
          <h2 className="text-h2 mt-4 text-balance">A closer look at the finishes.</h2>
        </div>
        <CtaLink href="/gallery" variant="solid">
          View Full Gallery
        </CtaLink>
      </div>

      <ul className="shell mt-12 flex snap-x snap-mandatory items-end gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:gap-6 lg:mt-16 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {strip.map(({ photo, cls, category }) => (
          <li key={photo.src} className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-auto">
            <Link href={`/gallery?category=${encodeURIComponent(category)}`} className="group block">
              <div className={`relative overflow-hidden bg-muted ${cls}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 68vw"
                  quality={75}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  style={{ objectPosition: photo.position }}
                />
              </div>
              <p className="eyebrow mt-3 text-muted-foreground group-hover:text-foreground">{category}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
