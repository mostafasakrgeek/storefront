'use client';

import { useRef } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from '@/shared/ui/carousel';

import slide1 from '@/assets/heroCarouselImage1.png';
import slide2 from '@/assets/heroCarouselImage2.png';
import slide3 from '@/assets/heroCarouselImage3.png';

import type { StaticImageData } from 'next/image';

const defaultHeroSlides: StaticImageData[] = [slide1, slide2, slide3];

type HeroSettings = {
  imageUrl?: StaticImageData | StaticImageData[] | string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function HeroCarousel({ config }: { config: SectionConfig }) {
  const settings = config.settings as HeroSettings;

  // Normalize imageUrl to an array, falling back to defaults
  const heroSlides: (StaticImageData | string)[] = (() => {
    if (!settings.imageUrl) return defaultHeroSlides;
    return Array.isArray(settings.imageUrl) ? settings.imageUrl : [settings.imageUrl];
  })();

  // Stable plugin ref — avoids recreating on every render
  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));

  return (
    <div className="mt-1 md:mt-0">
      <Carousel opts={{ loop: true }} plugins={[autoplay.current]}>
        <CarouselContent>
          {heroSlides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="flex justify-center items-center px-8 md:px-16 lg:mx-8 md:mx-6 sm:mx-2 bg-[var(--color-neutral)]">
                <Image
                  src={slide}
                  alt={settings.title || `Slide ${index + 1}`}
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-auto max-w-full object-contain cursor-pointer"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious
          variant="default"
          className="left-2 md:left-15 bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary)]/90"
          style={{ position: 'absolute' }}
        />
        <CarouselNext
          variant="default"
          className="right-2 md:right-15 bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary)]/90"
          style={{ position: 'absolute' }}
        />
        <CarouselDots className="mt-4 mb-0 md:mt-0 md:mb-2" style={{ position: 'absolute' }} />
      </Carousel>
    </div>
  );
}
