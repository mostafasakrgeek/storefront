'use client';

import React from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import { ProductsGrid } from '@/features/products/products-list/components/classic/ProductsGrid';
import type { Product } from '@/features/products/products-list/types';
import { LinkWithLoading } from '@/shared/ui/LinkWithLoading';
import { CATEGORY_SLUGS, CATEGORY_TAG_EXCLUSIONS } from '@/shared/constants/categorySlugs';

export const NewArrival: React.FC<{ config: SectionConfig; products?: Product[] }> = ({
  products = [],
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-4 w-full md:px-8 px-4  py-4 md:py-6">
      {/* left section products */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Header row with title and see more */}
        <div className="flex justify-between items-center">
          <h2 className="text-[30px] md:text-[30px] text-[var(--color-black)] font-bold">
            New Arrivals
          </h2>
          <LinkWithLoading
            href={`/products?category=${CATEGORY_SLUGS.NEW_ARRIVALS}`}
            className="text-sm md:text-base text-[var(--color-black)] font-medium hover:underline"
          >
            See All
          </LinkWithLoading>
        </div>
        {/* Products grid */}
        <ProductsGrid
          variant="large"
          products={products.slice(0, 5)}
          excludeTagNames={CATEGORY_TAG_EXCLUSIONS[CATEGORY_SLUGS.NEW_ARRIVALS]}
        />
      </div>
    </div>
  );
};
