// src/features/sections/HomepageRenderer.tsx
'use client';

import React from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import type { Category, Product } from '@/features/products/products-list/types';
import { sectionRegistry } from '../registry';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import { CATEGORY_SLUGS } from '@/shared/constants/categorySlugs';

export type HomepageRendererProps = {
    productsByCategory: Record<string, Product[]>;
};


// Map section slots to category slugs
const slotToCategoryMap: Record<string, string> = {
    bestSeller: CATEGORY_SLUGS.BEST_SELLERS,
    hotdeals: CATEGORY_SLUGS.HOT_DEALS,
    newArrival: CATEGORY_SLUGS.NEW_ARRIVALS,
};

export const HomepageRenderer: React.FC<HomepageRendererProps> = ({ productsByCategory }) => {
    const { config } = useMerchantConfig();
    const { themeId } = config;
    const themeSections = sectionRegistry[themeId] ?? {};

    const activeSections = config.sections.homepage
        .filter((section) => section.enabled)
        .sort((a, b) => a.order - b.order);

    return (
        <>
            {activeSections.map((section, index) => {
                const SectionComp = themeSections[section.slot];

                if (!SectionComp) {
                    // Optional: log missing mapping
                    console.warn(`No section component registered for slot "${section.slot}" in theme "${themeId}"`);
                    return null;
                }

                // Get category slug from section config or use mapped value
                const categorySlug = section.categorySlug || slotToCategoryMap[section.slot];
                const products = productsByCategory[categorySlug] || [];

                return (
                    <SectionComp key={`${section.slot}-${section.order}-${index}`}
                        config={section}
                        products={products}
                    />
                );
            })}
        </>
    );
};

