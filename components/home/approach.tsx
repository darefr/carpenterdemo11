import Image from 'next/image'
import { photos } from '@/lib/content'

const principles = [
  {
    title: 'Attention to detail',
    body: 'Where panels meet, how an edge is finished, where a light line ends — the small decisions are the ones you live with.',
  },
  {
    title: 'Thoughtful design',
    body: 'Each piece is drawn for its wall and its use, so storage, light and proportion are solved before anything is cut.',
  },
  {
    title: 'Quality craftsmanship',
    body: 'Woodwork, upholstery and lighting are made and fitted with the same care, so the finished room reads as one.',
  },
  {
    title: 'Custom solutions',
    body: 'No catalogue sizes. Units are made to measure, around your space, your routine and your budget.',
  },
]

export function Approach() {
  return (
    <section className="section-y">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-muted-foreground">Why Sajan</p>
            <h2 className="text-h2 mt-4 text-balance">What you can expect when we work together.</h2>
            <div className="relative mt-10 hidden aspect-[3/4] overflow-hidden bg-muted lg:block">
              <Image
                src={photos.wallPanel.src}
                alt={photos.wallPanel.alt}
                fill
                sizes="35vw"
                quality={80}
                className="object-cover"
                style={{ objectPosition: photos.wallPanel.position }}
              />
            </div>
          </div>
        </div>
        <dl className="flex flex-col lg:col-span-6 lg:col-start-7 lg:pt-24">
          {principles.map((p) => (
            <div key={p.title} className="border-t border-foreground/15 py-8 first:border-t-0 first:pt-0 lg:py-12">
              <dt className="text-h3 text-foreground">{p.title}</dt>
              <dd className="mt-3 max-w-md text-pretty text-muted-foreground">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
