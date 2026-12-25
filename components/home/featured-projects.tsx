import { CtaLink } from '@/components/cta-link'
import { ProjectTile } from '@/components/projects/project-tile'
import { SectionHeading } from '@/components/section-heading'
import { getProject } from '@/lib/content'

export function FeaturedProjects() {
  const mandir = getProject('illuminated-mandir')!
  const bar = getProject('marble-arch-bar')!
  const bedroom = getProject('sculpted-bedroom-suite')!
  const wall = getProject('geometric-feature-wall')!

  return (
    <section className="section-y">
      <div className="shell">
        <SectionHeading eyebrow="Selected Work" title="Recent rooms, photographed as they were handed over." />

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12 lg:mt-16 lg:gap-x-12">
          <ProjectTile project={mandir} aspect="aspect-[3/4]" sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7" />
          <div className="flex flex-col gap-14 md:col-span-5 md:pt-24">
            <ProjectTile project={bar} aspect="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" />
            <ProjectTile project={bedroom} aspect="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
          <ProjectTile project={wall} aspect="aspect-[16/11]" sizes="(min-width: 768px) 60vw, 100vw" className="md:col-span-8 md:col-start-3" />
        </div>

        <div className="mt-14 flex justify-center">
          <CtaLink href="/projects" variant="outline">
            View All Projects
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
