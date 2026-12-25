export const site = {
  name: 'SAJAN INTERIOR DESIGN',
  shortName: 'Sajan',
  tagline: 'Interiors · Woodwork · Lighting',
  description:
    'Sajan Interior Design creates custom interiors and crafted woodwork — mandir units, feature walls, bedrooms, modular kitchens and commercial interiors.',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),
}

/*
 * Contact numbers are taken from the studio's own walkthrough videos
 * ("Nepal Co." / "India co."). The Nepal number resolves to the studio's WhatsApp
 * account. Add email, address and social profiles here once the client confirms them.
 */
export const contact = {
  phones: [
    { label: 'Nepal', display: '+977 981-622-5320', tel: '+9779816225320' },
    { label: 'India', display: '+91 73528 92724', tel: '+917352892724' },
  ],
  whatsappNumber: '9779816225320',
  whatsappGreeting: 'Namaste Sajan Interior Design, I would like to discuss an interior project.',
  email: null as string | null,
  address: null as string | null,
  social: [] as { label: string; href: string }[],
}

export function whatsappLink(message: string = contact.whatsappGreeting) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const primaryNav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
]

export const mobileNav = [...primaryNav, { href: '/faq', label: 'FAQ' }]

export const accountNav = [
  { href: '/account/sign-in', label: 'Sign In' },
  { href: '/account/register', label: 'Create Account' },
  { href: '/account/profile', label: 'My Profile' },
  { href: '/account/inquiries', label: 'My Inquiries' },
  { href: '/account/saved-projects', label: 'Saved Projects' },
]
