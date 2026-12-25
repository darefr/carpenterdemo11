import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type LogoProps = {
  tone?: 'light' | 'dark' | 'auto'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  asLink?: boolean
}

const sizes = {
  sm: { mark: 34, word: 'text-[1.05rem]', sub: 'text-[0.5rem]' },
  md: { mark: 40, word: 'text-[1.2rem]', sub: 'text-[0.5625rem]' },
  lg: { mark: 64, word: 'text-[1.75rem]', sub: 'text-[0.6875rem]' },
}

export function Logo({ tone = 'auto', size = 'md', className, asLink = true }: LogoProps) {
  const s = sizes[size]
  const color =
    tone === 'light' ? 'text-ivory' : tone === 'dark' ? 'text-walnut' : 'text-foreground'
  const content = (
    <span className={cn('flex items-center gap-3', color, !asLink && className)}>
      <Image
        src="/assets/brand/monogram-tile.png"
        alt=""
        width={s.mark}
        height={s.mark}
        className="shrink-0 rounded-sm"
        sizes={`${s.mark}px`}
        quality={85}
      />
      <span className="flex flex-col leading-none">
        <span className={cn('font-serif tracking-[0.28em]', s.word)}>SAJAN</span>
        <span className={cn('mt-1 font-sans font-medium tracking-[0.34em] opacity-80', s.sub)}>INTERIOR DESIGN</span>
      </span>
    </span>
  )
  if (!asLink) return content
  return (
    <Link href="/" aria-label="Sajan Interior Design — home" className={cn('inline-flex', className)}>
      {content}
    </Link>
  )
}
