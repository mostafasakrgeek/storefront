// src/shared/config/sectionsTypes.ts

// src/shared/config/sectionsTypes.ts

// You can make these literal string unions for better safety
export type HomepageSectionSlot =
    | 'hero'
    | 'banner'
    | 'featuredProducts'
    | 'categories'
    | 'instagramFeed'
    | 'bestSeller'
    | 'hotdeals'
    | 'newArrival';

export type ProductsListingPageSectionSlot = 'productListing';

export type GenericSectionSlot =
    | HomepageSectionSlot
    | ProductsListingPageSectionSlot;

export type SectionConfig = {
    slot: GenericSectionSlot; // e.g. "hero"
    enabled: boolean;
    order: number;
    variant?: string; // optional extra variant name: "split", "full-bleed", etc.
    settings: Record<string, unknown>; // theme-agnostic data: titles, images, limits...
    categorySlug?: string; // Category slug for fetching products
};

