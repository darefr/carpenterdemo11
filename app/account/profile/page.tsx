import type { Metadata } from 'next'
import { AccountGate } from '@/components/account/account-gate'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'My Profile' }

export default function ProfilePage() {
  return (
    <>
      <PageHeader
        eyebrow="My Account"
        title="My Profile"
        crumbs={[
          { href: '/account', label: 'Account' },
          { href: '/account/profile', label: 'Profile' },
        ]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <AccountGate current="/account/profile" title="Your profile" willShow={['Your name', 'Email address', 'Phone number', 'Project address and preferences']} />
        </div>
      </section>
    </>
  )
}
