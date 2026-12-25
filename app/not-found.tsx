import Image from 'next/image'
import { CtaLink } from '@/components/cta-link'
import { photos } from '@/lib/content'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-walnut text-ivory">
      <Image src={photos.mandir.src} alt="" fill sizes="100vw" quality={70} className="-z-10 object-cover opacity-30" style={{ objectPosition: '50% 30%' }} />
      <div className="shell pt-32 pb-20 sm:pb-28">
        <p className="eyebrow text-bronze">Error 404</p>
        <h1 className="text-h1 mt-4 max-w-2xl text-balance text-ivory">This room hasn&apos;t been built yet.</h1>
        <p className="mt-5 max-w-md text-ivory/75">The page you were looking for has moved or never existed. Let us take you somewhere finished.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink href="/" variant="bronze">
            Back to Home
          </CtaLink>
          <CtaLink href="/projects" variant="outline-light" arrow={false}>
            View Projects
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
