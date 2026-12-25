import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/lib/content'
import { cn } from '@/lib/utils'

type Props = {
  project: Project
  aspect?: string
  sizes: string
  className?: string
  showSummary?: boolean
}

export function ProjectTile({ project, aspect = 'aspect-[4/5]', sizes, className, showSummary = true }: Props) {
  const photo = project.photos[0]
  return (
    <article className={cn('group', className)}>
      <Link href={`/projects/${project.slug}`} className="block">
        <div className={cn('relative overflow-hidden bg-muted', aspect)}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            quality={80}
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            style={{ objectPosition: photo.position }}
          />
          <span className="absolute bottom-0 left-0 bg-background px-3 py-2 text-[0.6875rem] font-medium tracking-[0.2em] text-foreground uppercase">
            {project.category}
          </span>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <h3 className="type-h3 text-foreground">{project.title}</h3>
            {showSummary && <p className="mt-2 max-w-md text-[0.9375rem] text-pretty text-muted-foreground">{project.summary}</p>}
          </div>
          <span className="eyebrow shrink-0 text-foreground underline underline-offset-4 sm:mt-2 sm:no-underline sm:group-hover:underline">View Project</span>
        </div>
      </Link>
    </article>
  )
}
