import type { Metadata } from 'next'
import { MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '@/components/forms/contact-form'
import { PageHeader } from '@/components/page-header'
import { getProject } from '@/lib/content'
import { contact, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start your interior project with Sajan Interior Design. Call, WhatsApp or send an enquiry.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string; project?: string }> }) {
  const { service: serviceParam, project } = await searchParams
  const service = serviceParam ?? (project ? getProject(project)?.service : undefined)

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about your space."
        intro="Share a few details and reference photos. We will reply to arrange a conversation and, where needed, a site visit."
        crumbs={[{ href: '/contact', label: 'Contact' }]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:order-2 lg:col-span-4 lg:col-start-9">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 bg-walnut p-6 text-ivory dark:bg-ink"
              >
                <span>
                  <span className="eyebrow block text-bronze">Fastest reply</span>
                  <span className="mt-2 block font-serif text-[1.375rem]">Chat on WhatsApp</span>
                </span>
                <MessageCircle aria-hidden className="size-6 text-bronze transition-transform group-hover:scale-110" strokeWidth={1.5} />
              </a>

              <div>
                <h2 className="eyebrow text-muted-foreground">Call us</h2>
                <ul className="mt-4 flex flex-col border-t border-border">
                  {contact.phones.map((p) => (
                    <li key={p.tel} className="border-b border-border">
                      <a href={`tel:${p.tel}`} className="flex min-h-16 items-center justify-between gap-4 py-3 hover:text-charcoal dark:hover:text-bronze">
                        <span>
                          <span className="block text-[0.75rem] tracking-[0.14em] text-muted-foreground uppercase">{p.label}</span>
                          <span className="text-[1.0625rem]">{p.display}</span>
                        </span>
                        <Phone aria-hidden className="size-4" strokeWidth={1.5} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-[0.875rem] text-pretty text-muted-foreground">
                <h2 className="eyebrow">Studio address & email</h2>
                <p className="mt-3">
                  Our studio address and email will be listed here once confirmed. Until then, please reach us by phone or WhatsApp.
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:order-1 lg:col-span-7">
            <h2 className="type-h3">Project enquiry</h2>
            <p className="mt-2 mb-8 text-[0.9375rem] text-muted-foreground">Fields marked * are required.</p>
            <div className="relative">
              <ContactForm defaultService={service} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
