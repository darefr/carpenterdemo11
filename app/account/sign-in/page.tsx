import type { Metadata } from 'next'
import Image from 'next/image'
import { AuthForm } from '@/components/account/auth-form'
import { PageHeader } from '@/components/page-header'
import { photos } from '@/lib/content'

export const metadata: Metadata = { title: 'Sign In' }

export default function SignInPage() {
  return (
    <>
      <PageHeader
        eyebrow="My Account"
        title="Welcome back."
        intro="Sign in to follow your enquiries and see the projects you have saved."
        crumbs={[
          { href: '/account', label: 'Account' },
          { href: '/account/sign-in', label: 'Sign In' },
        ]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AuthForm mode="sign-in" />
          </div>
          <div className="relative hidden aspect-[4/5] max-h-[38rem] overflow-hidden bg-muted lg:col-span-6 lg:col-start-7 lg:block">
            <Image src={photos.wallPanel.src} alt="" fill sizes="45vw" quality={75} className="object-cover" />
          </div>
        </div>
      </section>
    </>
  )
}
