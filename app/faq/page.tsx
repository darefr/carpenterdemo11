import type { Metadata } from 'next'
import { Plus } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { PageHeader } from '@/components/page-header'
import { faqs } from '@/lib/content'
import { whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about working with Sajan Interior Design — starting a project, cost, timelines and more.',
  alternates: { canonical: '/faq' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered plainly."
        intro="If your question is not here, message us — we are happy to help before you commit to anything."
        crumbs={[{ href: '/faq', label: 'FAQ' }]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="border-t border-foreground/15 lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-foreground/15">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-[1.1875rem] leading-snug text-pretty sm:text-[1.375rem]">{f.q}</span>
                  <Plus aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
                </summary>
                <p className="max-w-2xl pb-6 text-pretty text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="bg-walnut p-6 text-ivory dark:bg-ink sm:p-8 lg:sticky lg:top-28">
              <p className="eyebrow text-bronze">Still curious?</p>
              <p className="mt-4 font-serif text-[1.375rem] leading-snug">Ask us directly.</p>
              <div className="mt-6 flex flex-col gap-3">
                <CtaLink href={whatsappLink()} external variant="bronze">
                  WhatsApp
                </CtaLink>
                <CtaLink href="/contact" variant="outline-light" arrow={false}>
                  Contact Form
                </CtaLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  )
}
