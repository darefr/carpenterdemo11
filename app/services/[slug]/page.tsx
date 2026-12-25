import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ConsultationCta } from '@/components/consultation-cta'
import { CtaLink } from '@/components/cta-link'
import { PageHeader } from '@/components/page-header'
import { ProjectTile } from '@/components/projects/project-tile'
import { getProject, getService, services } from '@/lib/content'
import { whatsappLink } from '@/lib/site'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return {
    title: s.title,
    description: s.short,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [{ url: s.photo.src, alt: s.photo.alt }] },
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()
  const related = service.projects.map(getProject).filter((p) => p !== undefined)
  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHeader
        eyebrow={service.category}
        title={service.title}
        intro={service.intro}
        crumbs={[
          { href: '/services', label: 'Services' },
          { href: `/services/${service.slug}`, label: service.title },
        ]}
      />

      <section className="pb-20 sm:pb-28">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div
            className="relative mx-auto aspect-[4/5] w-full overflow-hidden bg-muted lg:col-span-6"
            style={service.photo.width < 700 ? { maxWidth: '32rem' } : undefined}
          >
            <Image
              src={service.photo.src}
              alt={service.photo.alt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={80}
              className="object-cover"
              style={{ objectPosition: service.photo.position }}
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-8">
            <div className="flex flex-col gap-5 text-pretty text-muted-foreground">
              {service.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h2 className="eyebrow mt-10 text-foreground">What this can include</h2>
            <ul className="mt-4 border-t border-border">
              {service.details.map((d) => (
                <li key={d} className="border-b border-border py-3">
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <CtaLink href={`/contact?service=${service.slug}`}>Enquire About This</CtaLink>
              <CtaLink href={whatsappLink(`Namaste, I am interested in ${service.title}.`)} external variant="outline" arrow={false}>
                WhatsApp
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y bg-card">
          <div className="shell">
            <p className="eyebrow text-muted-foreground">Related Project</p>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {related.map((p) => (
                <ProjectTile key={p.slug} project={p} aspect="aspect-[4/3]" sizes="(min-width: 768px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="shell">
          <p className="eyebrow text-muted-foreground">Other Services</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center border border-border px-5 hover:border-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationCta photo={service.photo} />
    </>
  )
}
