'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { FilterBar } from '@/components/filter-bar'
import { categories, gallery, type Category } from '@/lib/content'

type ImageItem = Extract<(typeof gallery)[number], { type: 'image' }>

export function GalleryBrowser({ initialCategory }: { initialCategory: Category | 'All' }) {
  const [active, setActive] = useState<Category | 'All'>(initialCategory)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const items = gallery.filter((g): g is ImageItem => g.type === 'image' && (active === 'All' || g.category === active))

  const changeCategory = (c: Category | 'All') => {
    setActive(c)
    const url = new URL(window.location.href)
    if (c === 'All') url.searchParams.delete('category')
    else url.searchParams.set('category', c)
    window.history.replaceState(null, '', url)
  }

  return (
    <div>
      <FilterBar options={categories} active={active} onChange={changeCategory} label="Filter gallery" />
      <p className="sr-only" aria-live="polite">{`${items.length} photographs shown`}</p>

      {items.length === 0 ? (
        <p className="mt-12 text-muted-foreground">No photographs in this category yet.</p>
      ) : (
        <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
          {items.map((item, i) => (
            <li key={item.id} className="mb-5 break-inside-avoid lg:mb-6">
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group relative block w-full overflow-hidden bg-muted text-left"
                aria-label={`Open photo: ${item.photo.alt}`}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  width={item.photo.width}
                  height={item.photo.height}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                  quality={75}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-walnut/80 to-transparent p-4 pt-12 text-ivory opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <span className="eyebrow">{item.category}</span>
                  <Expand aria-hidden className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {openIndex !== null && items[openIndex] && (
        <Lightbox items={items} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </div>
  )
}

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: ImageItem[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const item = items[index]
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const returnFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      returnFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[80] flex flex-col bg-ink text-ivory"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">
        <p className="eyebrow text-ivory/70">
          {`${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')} · ${item.category}`}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close viewer" className="inline-flex size-11 items-center justify-center hover:text-bronze">
          <X className="size-6" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-2 sm:px-20">
        <Image
          key={item.photo.src}
          src={item.photo.src}
          alt={item.photo.alt}
          fill
          sizes="100vw"
          quality={85}
          className="animate-in fade-in object-contain duration-500"
        />
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-ink/60 hover:text-bronze sm:left-4"
            >
              <ChevronLeft className="size-6" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute top-1/2 right-2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-ink/60 hover:text-bronze sm:right-4"
            >
              <ChevronRight className="size-6" strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>

      <p className="mx-auto max-w-2xl shrink-0 px-6 py-5 text-center text-[0.875rem] text-pretty text-ivory/75">{item.photo.alt}</p>
    </div>
  )
}
