'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function WhatsAppButton() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  if (pathname === '/contact') return null

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sajan Interior Design on WhatsApp"
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
      className={cn(
        'group fixed right-4 z-40 inline-flex size-13 items-center justify-center gap-2 rounded-full bg-walnut text-ivory shadow-[0_10px_30px_-10px_rgba(40,34,29,0.6)] ring-1 ring-bronze/40 transition-[opacity,transform] duration-300 hover:-translate-y-0.5 sm:right-6 sm:h-14 sm:w-auto sm:pr-5 sm:pl-4',
        visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <span className="relative inline-flex size-7 items-center justify-center rounded-full bg-bronze text-walnut">
        <MessageCircle aria-hidden className="size-4" strokeWidth={2} />
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-bronze/50 [animation-duration:2.6s] [animation-iteration-count:3]" />
      </span>
      <span className="hidden text-[0.75rem] font-medium tracking-[0.1em] uppercase sm:inline">WhatsApp</span>
    </a>
  )
}
