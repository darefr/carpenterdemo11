import { CtaLink } from '@/components/cta-link'
import { processSteps } from '@/lib/content'

const homeSteps = [processSteps[0], processSteps[1], processSteps[2], processSteps[4], processSteps[5]]

export function ProcessPreview() {
  return (
    <section className="section-y bg-walnut text-ivory dark:bg-ink">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-bronze">How It Works</p>
            <h2 className="type-h2 mt-4 text-balance text-ivory">From first conversation to final light switch.</h2>
          </div>
          <CtaLink href="/process" variant="outline-light">
            See the Full Process
          </CtaLink>
        </div>

        <ol className="mt-12 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {homeSteps.map((step, i) => (
            <li key={step.title} className="flex flex-col bg-walnut p-6 dark:bg-ink lg:min-h-64 lg:p-7">
              <span className="font-serif text-[2rem] leading-none text-bronze">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-[1.125rem] font-medium text-ivory lg:mt-auto">{step.short}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-pretty text-ivory/65">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[0.8125rem] text-ivory/50">A typical sequence — the exact steps are agreed with you at consultation.</p>
      </div>
    </section>
  )
}
