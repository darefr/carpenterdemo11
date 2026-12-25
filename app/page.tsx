import type { Metadata } from 'next'
import { ConsultationCta } from '@/components/consultation-cta'
import { Approach } from '@/components/home/approach'
import { BrandIntro } from '@/components/home/brand-intro'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { GalleryPreview } from '@/components/home/gallery-preview'
import { HeroSlideshow } from '@/components/home/hero-slideshow'
import { ProcessPreview } from '@/components/home/process-preview'
import { References } from '@/components/home/references'
import { ServicesIndex } from '@/components/home/services-index'
import { Walkthroughs } from '@/components/home/walkthroughs'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <HeroSlideshow />
      <BrandIntro />
      <ServicesIndex />
      <FeaturedProjects />
      <Walkthroughs />
      <Approach />
      <ProcessPreview />
      <GalleryPreview />
      <References />
      <ConsultationCta />
    </>
  )
}
