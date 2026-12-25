'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  src: string
  poster: string
  title: string
  className?: string
  sizes?: string
}

export function VideoReel({ src, poster, title, className, sizes = '(min-width: 1024px) 25vw, 50vw' }: Props) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn('relative aspect-[9/16] overflow-hidden bg-ink', className)}>
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="none"
          controlsList="nodownload"
          className="absolute inset-0 size-full object-cover"
          aria-label={title}
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 text-left" aria-label={`Play video: ${title}`}>
          <Image src={poster} alt="" fill sizes={sizes} quality={70} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          <span aria-hidden className="absolute inset-0 bg-walnut/25 transition-colors group-hover:bg-walnut/10" />
          <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory text-walnut transition-transform duration-300 group-hover:scale-105">
              <Play aria-hidden className="ml-0.5 size-4 fill-current" />
            </span>
            <span className="text-[0.875rem] leading-snug text-ivory">{title}</span>
          </span>
        </button>
      )}
    </div>
  )
}
