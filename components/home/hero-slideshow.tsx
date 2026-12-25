'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { heroSlides } from '@/lib/content'
import { cn } from '@/lib/utils'

const INTERVAL = 3000
const FADE = 900

export function HeroSlideshow() {
  const count = heroSlides.length
  const [index, setIndex] = useState(0)
  const [mountedUpTo, setMountedUpTo] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reduced, setReduced] = useState(false)
  const loaded = useRef<Set<number>>(new Set())

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      setReduced(mq.matches)
      if (mq.matches) setPaused(true)
    }
    apply()
    mq.addEventListener('change', apply)
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      mq.removeEventListener('change', apply)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const markLoaded = useCallback(
    (i: number) => {
      loaded.current.add(i)
      if (i === 0) {
        const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300))
        idle(() => setMountedUpTo((m) => Math.max(m, 1)))
      }
    },
    [],
  )

  const go = useCallback(
    (next: number) => {
      const n = (next + count) % count
      setMountedUpTo((m) => Math.max(m, Math.min(count - 1, n + 1)))
      setIndex(n)
    },
    [count],
  )

  const autoplay = !paused && !hidden

  useEffect(() => {
    if (!autoplay) return
    const t = window.setTimeout(function tick() {
      const n = (index + 1) % count
      if (loaded.current.has(n)) go(n)
      else {
        setMountedUpTo((m) => Math.max(m, n))
        window.setTimeout(tick, 400)
      }
    }, INTERVAL)
    return () => window.clearTimeout(t)
  }, [autoplay, index, count, go])

  const current = heroSlides[index]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured work"
      className="relative isolate min-h-[100svh] overflow-hidden bg-walnut text-ivory lg:grid lg:grid-cols-12"
    >
      <div className="absolute inset-0 -z-10 lg:relative lg:z-0 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:min-h-[100svh]">
        {heroSlides.map((slide, i) => {
          if (i > mountedUpTo) return null
          const active = i === index
          return (
            <div
              key={slide.photo.src}
              aria-hidden={!active}
              className={cn('absolute inset-0 transition-opacity ease-out', active ? 'opacity-100' : 'opacity-0')}
              style={{ transitionDuration: `${FADE}ms` }}
            >
              <Image
                src={slide.photo.src}
                alt={slide.photo.alt}
                fill
                preload={i === 0}
                fetchPriority={i === 0 ? 'high' : 'low'}
                loading={i === 0 ? 'eager' : 'lazy'}
                quality={80}
                sizes="(min-width: 1024px) 58vw, 100vw"
                onLoad={() => markLoaded(i)}
                className={cn(
                  'object-cover transition-transform ease-out will-change-transform',
                  active && !reduced ? 'scale-100' : 'scale-[1.04]',
                )}
                style={{ objectPosition: slide.photo.position, transitionDuration: '4200ms' }}
              />
            </div>
          )
        })}
        <div aria-hidden className="absolute inset-0 bg-walnut/55 lg:bg-walnut/15" />
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-36 bg-gradient-to-b from-walnut/80 to-transparent lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-walnut via-walnut/70 to-transparent lg:hidden" />
      </div>

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pt-28 pb-24 sm:pb-28 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:max-w-none lg:justify-between lg:py-0 lg:pt-36 lg:pr-12 lg:pb-14 lg:pl-[calc(max(0px,(100vw-88rem)/2)+clamp(1.25rem,0.6rem+3vw,3.5rem))]">
        <div className="hidden lg:block" aria-hidden />

        <div className="reveal">
          <p className="eyebrow text-bronze">Interiors · Woodwork · Lighting</p>
          <h1 className="type-display mt-5 text-balance text-ivory">
            <span className="block">Spaces That Inspire.</span>
            <span className="block italic text-beige">Craftsmanship That Lasts.</span>
          </h1>
          <p className="mt-5 max-w-md text-pretty text-ivory/80 sm:mt-6">
            Thoughtfully designed interiors and beautifully crafted woodwork, created around your vision.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-9">
            <CtaLink href="/projects" variant="bronze" className="w-full min-[420px]:w-auto">
              Explore Our Projects
            </CtaLink>
            <CtaLink href="/contact" variant="outline-light" arrow={false} className="w-full min-[420px]:w-auto">
              Start Your Project
            </CtaLink>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6 border-t border-ivory/15 pt-5 lg:mt-12">
          <div className="min-w-0" aria-live={autoplay ? 'off' : 'polite'}>
            <p className="eyebrow truncate tracking-[0.16em] whitespace-nowrap text-ivory/60 sm:tracking-[0.24em]">
              <span className="text-ivory">{String(index + 1).padStart(2, '0')}</span>
              {` / ${String(count).padStart(2, '0')} · ${current.category}`}
            </p>
            <p className="mt-1 truncate font-serif text-[1.0625rem] text-ivory">{current.title}</p>
            <div className="mt-3 flex gap-1.5" aria-hidden>
              {heroSlides.map((s, i) => (
                <span key={s.photo.src} className="relative h-px w-8 overflow-hidden bg-ivory/25 sm:w-10">
                  <span
                    key={i === index ? `active-${index}` : 'idle'}
                    className={cn('absolute inset-0 origin-left bg-bronze', i < index ? 'scale-x-100' : i > index ? 'scale-x-0' : '')}
                    style={
                      i === index
                        ? {
                            animation: autoplay ? `slide-progress ${INTERVAL}ms linear both` : undefined,
                            transform: autoplay ? undefined : 'scaleX(1)',
                          }
                        : undefined
                    }
                  />
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center">
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="inline-flex size-11 items-center justify-center text-ivory/80 hover:text-ivory">
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="inline-flex size-11 items-center justify-center text-ivory/80 hover:text-ivory"
            >
              {paused ? <Play className="size-4" strokeWidth={1.5} /> : <Pause className="size-4" strokeWidth={1.5} />}
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="-mr-3 inline-flex size-11 items-center justify-center text-ivory/80 hover:text-ivory">
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
