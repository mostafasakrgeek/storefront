// src/features/sections/homepage/banner/BannerClassic.tsx
import React from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import { Banner } from '@/shared/ui/bannerImage';

export const BannerClassic: React.FC<{ config: SectionConfig }> = ({ config }) => {
  const settings = config.settings as {
    images?: (string | { original_url?: string })[];
    image?: string; // support single image key from default config
  };

  // Normalize to images[] and extract URLs
  let images: string[] = [];

  if (Array.isArray(settings?.images)) {
    images = settings.images.map((img) => {
      // If it's an object with URLs, extract the original_url
      if (typeof img === 'object' && img !== null) {
        return img.original_url || '/images/placeholder.svg';
      }
      // If it's a string, use it directly
      return img || '/images/placeholder.svg';
    });
  } else if (settings?.image) {
    images = [settings.image];
  }

  // If no images, render nothing
  if (!images.length) return null;

  return (
    <section className="w-full py-[var(--space-md)] md:px-8 px-2 cursor-pointer">
      <Banner images={images} />
    </section>
  );
};
