import { CtaLink } from '@/components/cta-link'
import { whatsappLink } from '@/lib/site'

export function References() {
  return (
    <section className="section-y bg-card">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <p className="eyebrow text-muted-foreground lg:col-span-3">Client Voices</p>
        <div className="lg:col-span-8">
          <blockquote className="font-serif text-[clamp(1.5rem,1.1rem+1.8vw,2.5rem)] leading-[1.25] text-balance text-foreground">
            {'“We would rather show you finished rooms than quote reviews. Ask, and we will send you more photographs and walkthroughs of work like yours.”'}
          </blockquote>
          <p className="mt-6 text-[0.9375rem] text-muted-foreground">— Sajan Interior Design</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href={whatsappLink('Namaste, could you share more photos and videos of your completed work?')} external variant="solid">
              Request More Work
            </CtaLink>
            <CtaLink href="/projects" variant="outline" arrow={false}>
              Browse Projects
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
