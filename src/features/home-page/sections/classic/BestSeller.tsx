'use client';

import React from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import { ProductsGrid } from '@/features/products/products-list/components/classic/ProductsGrid';
import type { Product } from '@/features/products/products-list/types';
import { LinkWithLoading } from '@/shared/ui/LinkWithLoading';
import Image from 'next/image';
import bannerImg from '@/assets/Banner.svg';
import { CATEGORY_SLUGS, CATEGORY_TAG_EXCLUSIONS } from '@/shared/constants/categorySlugs';
import { BestSellerSettings } from '../../types';

export const BestSeller: React.FC<{ config: SectionConfig; products?: Product[] }> = ({
  config,
  products = [],
}) => {
  const settings = config.settings as BestSellerSettings;
  const title = settings?.title || 'Best Seller';

  // transformThemeResponse.ts now provides bannerImages array with original_url
  const bannerImage = settings.bannerImages?.[0] || bannerImg;

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full md:px-8 px-4 py-4 md:py-6">
      {/* Banner - shown first on desktop, last on mobile */}
      <div className="rounded-sm flex-shrink-0 w-full md:w-[250px] md:h-auto md:min-h-full cursor-pointer relative order-2 md:order-1">
        <Image
          src={bannerImage}
          alt="Best Seller Banner"
          width={250}
          height={0}
          className="w-full h-full object-cover rounded-sm"
        />
      </div>

      {/* Products section - shown first on mobile, last on desktop */}
      <div className="flex-1 flex flex-col gap-4 md:gap-6 order-1 md:order-2">
        {/* Header row with title and see more */}
        <div className="flex justify-between items-center">
          <h2 className="text-[30px] md:text-[30px] text-[var(--color-black)] font-bold">
            {title}
          </h2>
          <LinkWithLoading
            href={`/products?category=${CATEGORY_SLUGS.BEST_SELLERS}`}
            className="text-sm md:text-base text-[var(--color-black)] font-medium hover:underline"
          >
            See All
          </LinkWithLoading>
        </div>
        {/* Products grid */}
        <ProductsGrid
          variant="medium"
          products={products.slice(0, 8)}
          excludeTagNames={CATEGORY_TAG_EXCLUSIONS[CATEGORY_SLUGS.BEST_SELLERS]}
        />
      </div>
    </div>
  );
};
