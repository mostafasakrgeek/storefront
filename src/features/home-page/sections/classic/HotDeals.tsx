'use client';

import React from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import { ProductsGrid } from '@/features/products/products-list/components/classic/ProductsGrid';
import type { Product } from '@/features/products/products-list/types';
import { LinkWithLoading } from '@/shared/ui/LinkWithLoading';
import Image, { type StaticImageData } from 'next/image';
import bannerImg1 from '@/assets/BannerOne.svg';
import bannerImg2 from '@/assets/BannerTwo.svg';
import { CATEGORY_SLUGS, CATEGORY_TAG_EXCLUSIONS } from '@/shared/constants/categorySlugs';
import { HotDealsSettings } from '../../types';

export const HotDeals: React.FC<{ config: SectionConfig; products?: Product[] }> = ({
  config,
  products = [],
}) => {
  const settings = config.settings as HotDealsSettings;
  const title = settings?.title || 'Hot Deals';

  // Fallback to default images if no promotional banners from backend
  // transformThemeResponse.ts now provides bannerImages array with original_url
  const bannerImages: (string | StaticImageData)[] =
    settings.bannerImages && settings.bannerImages.length > 0
      ? settings.bannerImages
      : [bannerImg1, bannerImg2];

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-4 w-full py-4 md:py-10 md:px-8 px-4">
      {/* left section products */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Header row with title and see more */}
        <div className="flex justify-between items-center">
          <h2 className="text-[30px] md:text-[30px] text-[var(--color-black)] font-bold">
            {title}
          </h2>
          <LinkWithLoading
            href={`/products?category=${CATEGORY_SLUGS.HOT_DEALS}`}
            className="text-sm md:text-base text-[var(--color-black)] font-medium hover:underline"
          >
            See All
          </LinkWithLoading>
        </div>
        {/* Products grid */}
        <ProductsGrid
          variant="medium"
          products={products.slice(0, 7)}
          excludeTagNames={CATEGORY_TAG_EXCLUSIONS[CATEGORY_SLUGS.HOT_DEALS]}
        />
      </div>
      {/* right section with promotional banners */}
      <div className="flex flex-col w-full md:w-[300px] gap-4">
        {bannerImages.slice(0, 2).map((image, index: number) => (
          <div
            key={index}
            className="relative w-full h-[350px] md:h-[350px] overflow-hidden cursor-pointer"
          >
            <Image
              src={image}
              alt={`Promotional Banner ${index + 1}`}
              fill
              className="rounded-sm "
            />
          </div>
        ))}
      </div>
    </div>
  );
};
