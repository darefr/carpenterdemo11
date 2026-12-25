'use client'

import { useState } from 'react'
import { ProjectTile } from '@/components/projects/project-tile'
import { FilterBar } from '@/components/filter-bar'
import { categories, projects, type Category } from '@/lib/content'

const layouts = [
  { aspect: 'aspect-[4/5]', cls: 'lg:col-span-7' },
  { aspect: 'aspect-[4/5]', cls: 'lg:col-span-5 lg:mt-32' },
  { aspect: 'aspect-[3/4]', cls: 'lg:col-span-5' },
  { aspect: 'aspect-[16/10]', cls: 'lg:col-span-7 lg:mt-20' },
  { aspect: 'aspect-[4/5]', cls: 'lg:col-span-6 lg:col-start-4' },
]

export function ProjectsBrowser() {
  const [active, setActive] = useState<Category | 'All'>('All')
  const list = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <div>
      <FilterBar options={categories} active={active} onChange={setActive} label="Filter projects" />
      <p className="sr-only" aria-live="polite">
        {`${list.length} project${list.length === 1 ? '' : 's'} shown`}
      </p>
      <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10">
        {list.map((p, i) => {
          const layout = layouts[i % layouts.length]
          return (
            <ProjectTile
              key={p.slug}
              project={p}
              aspect={layout.aspect}
              className={layout.cls}
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 48vw, 100vw"
            />
          )
        })}
      </div>
    </div>
  )
}
