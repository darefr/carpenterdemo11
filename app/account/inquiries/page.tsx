import type { Metadata } from 'next'
import { AccountGate } from '@/components/account/account-gate'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'My Inquiries' }

export default function InquiriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="My Account"
        title="My Inquiries"
        crumbs={[
          { href: '/account', label: 'Account' },
          { href: '/account/inquiries', label: 'Inquiries' },
        ]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <AccountGate
            current="/account/inquiries"
            title="Your inquiries"
            willShow={['Inquiry ID for each request', 'Project type and date submitted', 'Current status of each inquiry', 'Full details and our replies']}
          />
        </div>
      </section>
    </>
  )
}
