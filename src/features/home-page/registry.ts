// src/features/sections/registry.ts
import React from 'react';
import type { ThemeId } from '@/shared/config/themeTypes';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import type { Product } from '@/features/products/products-list/types';
import { HeroCarousel } from './sections/classic/HeroCarousel/Hero';
// import { HeroMinimal } from './homepage/hero/HeroMinimal';
// import { HeroModern } from './homepage/hero/HeroModern';

// import { FeaturedClassic } from './homepage/featured-products/FeaturedClassic';
// import { FeaturedMinimal } from './homepage/featured-products/FeaturedMinimal';
// import { FeaturedModern } from './homepage/featured-products/FeaturedModern';

// import { BannerClassic } from './homepage/banner/BannerClassic';
// import { BannerModern } from './homepage/banner/BannerModern';

import { BestSeller } from './sections/classic/BestSeller';
import { NewArrival } from './sections/classic/NewArrival';
import { HotDeals } from './sections/classic/HotDeals';
import { BannerClassic } from './sections/classic/Banner';

// Products Listing Page Sections
import { ProductListing } from '../products/products-list/components/classic/ProductListing';

export type SectionComponent = React.ComponentType<{
  config: SectionConfig;
  products?: Product[];
  productData?: Product;
  listingData?: { categorySlug: string; categoryName?: string };
}>;

type ThemeSectionRegistry = Record<string, SectionComponent>;

export const sectionRegistry: Record<ThemeId, ThemeSectionRegistry> = {
  classic: {
    hero: HeroCarousel,
    // featuredProducts: FeaturedClassic,
    banner: BannerClassic,
    bestSeller: BestSeller,
    hotdeals: HotDeals,
    newArrival: NewArrival,
    // Products Listing Page
    productListing: ProductListing,
  },
  minimal: {
    // hero: HeroMinimal,
    // featuredProducts: FeaturedMinimal,
    // banner: BannerClassic,
    bestSeller: BestSeller,
    // Products Listing Page
    productListing: ProductListing,
  },
  modern: {
    // hero: HeroModern,
    // featuredProducts: FeaturedModern,
    // banner: BannerModern,
    bestSeller: BestSeller,
    // Products Listing Page
    productListing: ProductListing,
  },
  bold: {
    // hero: HeroModern,
    // featuredProducts: FeaturedClassic,
    // banner: BannerModern,
    bestSeller: BestSeller,
    // Products Listing Page
    productListing: ProductListing,
  },
  elegant: {
    // hero: HeroClassic,
    // featuredProducts: FeaturedMinimal,
    // banner: BannerClassic,
    bestSeller: BestSeller,
    // Products Listing Page
    productListing: ProductListing,
  },
};
