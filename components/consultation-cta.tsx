import Image from 'next/image'
import { CtaLink } from '@/components/cta-link'
import { photos, type Photo } from '@/lib/content'
import { whatsappLink } from '@/lib/site'

export function ConsultationCta({ photo = photos.bedroom }: { photo?: Photo }) {
  return (
    <section className="relative isolate overflow-hidden bg-walnut text-ivory">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="-z-10 object-cover opacity-35"
        style={{ objectPosition: photo.position }}
      />
      <div className="shell section-y flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-bronze">Start a Conversation</p>
          <h2 className="type-h1 mt-4 text-balance text-ivory">{"Let's Create Something Beautiful Together."}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <CtaLink href="/contact" variant="bronze">
            Discuss Your Project
          </CtaLink>
          <CtaLink href={whatsappLink()} external variant="outline-light" arrow={false}>
            WhatsApp Us
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
