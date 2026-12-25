import { CtaLink } from '@/components/cta-link'
import { VideoReel } from '@/components/video-reel'
import { videos } from '@/lib/content'

export function Walkthroughs() {
  return (
    <section className="section-y bg-ink text-ivory">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-bronze">Craftsmanship, In Motion</p>
          <h2 className="text-h2 mt-4 text-balance text-ivory">Walk through the finished rooms.</h2>
          <p className="mt-6 max-w-md text-pretty text-ivory/75">
            Photographs flatter. Video tells the truth — how light moves across a fluted counter, how a slatted ceiling meets
            the wall. These walkthroughs were filmed on completed sites.
          </p>
          <CtaLink href="/gallery" variant="outline-light" className="mt-8">
            Open the Gallery
          </CtaLink>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-span-7">
          <VideoReel {...videos.bar} />
          <VideoReel {...videos.kitchen} className="mt-10 sm:mt-16" />
        </div>
      </div>
    </section>
  )
}
