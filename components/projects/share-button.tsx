'use client'

import { useState } from 'react'
import { Check, Share2 } from 'lucide-react'
import { ctaBase } from '@/components/cta-link'
import { cn } from '@/lib/utils'

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this link', url)
    }
  }

  return (
    <button type="button" onClick={share} className={cn(ctaBase, 'border border-border text-foreground hover:border-foreground')}>
      {copied ? <Check aria-hidden className="size-4" /> : <Share2 aria-hidden className="size-4" />}
      <span aria-live="polite">{copied ? 'Link Copied' : 'Share'}</span>
    </button>
  )
}
