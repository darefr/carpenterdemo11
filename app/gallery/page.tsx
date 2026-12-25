import type { Metadata } from 'next'
import { ConsultationCta } from '@/components/consultation-cta'
import { GalleryBrowser } from '@/components/gallery/gallery-browser'
import { PageHeader } from '@/components/page-header'
import { VideoReel } from '@/components/video-reel'
import { categories, galleryVideos, photos, type Category } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photographs and walkthrough videos of completed interiors by Sajan Interior Design.',
  alternates: { canonical: '/gallery' },
}

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const initial = categories.includes(category as Category) ? (category as Category) : 'All'

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Photographs and walkthroughs."
        intro="Tap any photograph to view it full screen. Use the arrow keys or swipe to move between images."
        crumbs={[{ href: '/gallery', label: 'Gallery' }]}
      />

      <section className="pb-20 sm:pb-28">
        <div className="shell">
          <GalleryBrowser initialCategory={initial} />
        </div>
      </section>

      <section className="section-y bg-ink text-ivory" aria-labelledby="video-gallery">
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-bronze">Video</p>
              <h2 id="video-gallery" className="type-h2 mt-4 text-ivory">
                Site walkthroughs
              </h2>
            </div>
            <p className="max-w-sm text-[0.9375rem] text-ivory/65">Videos load only when you press play.</p>
          </div>
          <ul className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:gap-6">
            {galleryVideos.map((v) => (
              <li key={v.src}>
                <VideoReel src={v.src} poster={v.poster} title={v.title} sizes="(min-width: 768px) 24vw, 50vw" />
                <p className="eyebrow mt-3 text-ivory/60">{v.category}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationCta photo={photos.mandir} />
    </>
  )
}
