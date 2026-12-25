import type { Metadata } from 'next'
import { AccountGate } from '@/components/account/account-gate'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'Saved Projects' }

export default function SavedProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="My Account"
        title="Saved Projects"
        crumbs={[
          { href: '/account', label: 'Account' },
          { href: '/account/saved-projects', label: 'Saved Projects' },
        ]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <AccountGate
            current="/account/saved-projects"
            title="Your saved projects"
            willShow={['Projects you saved while browsing', 'One-tap removal of saved items', 'Quick links to enquire about a similar design']}
          />
        </div>
      </section>
    </>
  )
}
