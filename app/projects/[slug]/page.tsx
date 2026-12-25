import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Bookmark } from 'lucide-react'
import { ConsultationCta } from '@/components/consultation-cta'
import { CtaLink, ctaBase } from '@/components/cta-link'
import { PageHeader } from '@/components/page-header'
import { ProjectTile } from '@/components/projects/project-tile'
import { ShareButton } from '@/components/projects/share-button'
import { VideoReel } from '@/components/video-reel'
import { getProject, getService, projects } from '@/lib/content'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [{ url: p.photos[0].src, alt: p.photos[0].alt }] },
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const service = getService(project.service)
  const idx = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(idx + 1) % projects.length]
  const [lead, ...rest] = project.photos

  return (
    <>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        intro={project.summary}
        crumbs={[
          { href: '/projects', label: 'Projects' },
          { href: `/projects/${project.slug}`, label: project.title },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ShareButton title={project.title} />
          <Link href={`/account/saved-projects?save=${project.slug}`} className={cn(ctaBase, 'border border-border text-foreground hover:border-foreground')}>
            <Bookmark aria-hidden className="size-4" />
            Save Project
          </Link>
        </div>
      </PageHeader>

      <section className="pb-20 sm:pb-28">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <div
              className="relative w-full overflow-hidden bg-muted"
              style={{ aspectRatio: `${lead.width} / ${lead.height}`, maxWidth: lead.width < 700 ? `${Math.round(lead.width * 1.15)}px` : undefined }}
            >
              <Image src={lead.src} alt={lead.alt} fill preload sizes="(min-width: 1024px) 64vw, 100vw" quality={85} className="object-cover" />
            </div>
            {rest.map((ph) => (
              <div key={ph.src} className="relative overflow-hidden bg-muted" style={{ aspectRatio: `${ph.width} / ${ph.height}` }}>
                <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 64vw, 100vw" quality={80} className="object-cover" />
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="flex flex-col gap-10 lg:sticky lg:top-28">
              <div>
                <h2 className="eyebrow text-foreground">In This Space</h2>
                <ul className="mt-4 border-t border-border">
                  {project.observations.map((o) => (
                    <li key={o} className="border-b border-border py-3 text-[0.9375rem]">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              {project.video && (
                <div>
                  <h2 className="eyebrow text-foreground">Walkthrough</h2>
                  <VideoReel {...project.video} className="mt-4 max-w-xs" sizes="(min-width: 1024px) 20vw, 80vw" />
                </div>
              )}
              <div className="flex flex-col gap-3">
                <CtaLink href={`/contact?project=${project.slug}`}>Start a Similar Project</CtaLink>
                {service && (
                  <CtaLink href={`/services/${service.slug}`} variant="outline" arrow={false}>
                    {`About ${service.title}`}
                  </CtaLink>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-y bg-card">
        <div className="shell">
          <p className="eyebrow text-muted-foreground">Next Project</p>
          <div className="mt-8 max-w-xl">
            <ProjectTile project={next} aspect="aspect-[4/3]" sizes="(min-width: 640px) 36rem, 100vw" />
          </div>
        </div>
      </section>

      <ConsultationCta photo={lead} />
    </>
  )
}
