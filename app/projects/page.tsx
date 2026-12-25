import type { Metadata } from 'next'
import { ConsultationCta } from '@/components/consultation-cta'
import { PageHeader } from '@/components/page-header'
import { ProjectsBrowser } from '@/components/projects/projects-browser'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Completed interiors by Sajan Interior Design — mandir units, feature walls, bedrooms, kitchens and commercial bars.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Finished rooms, as they were handed over."
        intro="Every photograph here is from a completed site. Filter by type of space, or open a project for a closer look."
        crumbs={[{ href: '/projects', label: 'Projects' }]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <ProjectsBrowser />
        </div>
      </section>
      <ConsultationCta />
    </>
  )
}
