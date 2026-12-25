import type { Metadata } from 'next'
import { AccountGate } from '@/components/account/account-gate'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'My Account' }

export default function AccountPage() {
  return (
    <>
      <PageHeader eyebrow="My Account" title="Your account" crumbs={[{ href: '/account', label: 'Account' }]} />
      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <AccountGate
            current="/account"
            title="your account"
            willShow={['A welcome overview of your projects', 'Your contact information', 'Recent enquiries and their status', 'Projects you have saved for inspiration']}
          />
        </div>
      </section>
    </>
  )
}
