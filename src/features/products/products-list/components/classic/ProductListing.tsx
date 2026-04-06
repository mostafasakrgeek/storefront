'use client';

import React from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import { ProductList } from '@/features/products/products-list/components/classic/ProductList';

export type ProductListingClassicProps = {
    config: SectionConfig;
    listingData?: { categorySlug: string; categoryName?: string };
};

export const ProductListing: React.FC<ProductListingClassicProps> = ({
    config,
    listingData,
}) => {
    if (!config.enabled) return null;

    return (
        <ProductList
            categorySlug={listingData?.categorySlug ?? ''}
            categoryName={listingData?.categoryName}
        />
    );
};
