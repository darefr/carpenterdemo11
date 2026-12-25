import type { Metadata } from 'next'
import Image from 'next/image'
import { AuthForm } from '@/components/account/auth-form'
import { PageHeader } from '@/components/page-header'
import { photos } from '@/lib/content'

export const metadata: Metadata = { title: 'Create Account' }

export default function RegisterPage() {
  return (
    <>
      <PageHeader
        eyebrow="My Account"
        title="Create your account."
        intro="Keep your enquiries, project details and saved inspiration in one place."
        crumbs={[
          { href: '/account', label: 'Account' },
          { href: '/account/register', label: 'Create Account' },
        ]}
      />
      <section className="pb-24 sm:pb-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AuthForm mode="register" />
          </div>
          <div className="relative hidden aspect-[4/5] max-h-[38rem] overflow-hidden bg-muted lg:col-span-6 lg:col-start-7 lg:block">
            <Image src={photos.bedroom.src} alt="" fill sizes="45vw" quality={75} className="object-cover" />
          </div>
        </div>
      </section>
    </>
  )
}
