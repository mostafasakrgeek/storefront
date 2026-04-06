'use client';

import React from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { InfiniteProductsGrid } from '@/features/products/products-list/components/classic/InfiniteProductsGrid';
import { InfiniteSearchProductsGrid } from '@/features/products/products-list/components/classic/InfiniteSearchProductsGrid';
import { useInfiniteProducts } from '@/features/products/products-list/hooks/useInfiniteProducts';
import { useInfiniteSearchProducts } from '@/features/products/products-list/hooks/useInfiniteSearchProducts';
import { useProductFilters } from '@/features/products/products-list/hooks/useProductFilters';
import { ProductFilters } from './ProductFilters';
import { MobileFilterSheet } from './MobileFilterSheet';
import {
  applyFiltersToSearchParams,
  normalizeActiveFilters,
  parseFiltersFromSearchParams,
  areFiltersEmpty,
} from '@/features/products/products-list/lib/filterSearchParams';
import type { ActiveFilters } from '@/features/products/products-list/types';
import { CATEGORY_TAG_EXCLUSIONS } from '@/shared/constants/categorySlugs';

import { Grid, List as ListIcon } from 'lucide-react';

const SORT_OPTIONS = [
  { label: 'Default', sort: '', order: '' },
  { label: 'Price: Low → High', sort: 'price', order: 'asc' },
  { label: 'Price: High → Low', sort: 'price', order: 'desc' },
  { label: 'A → Z', sort: 'name', order: 'asc' },
  { label: 'Z → A', sort: 'name', order: 'desc' },
];

type CategoryProductsViewProps = {
  categorySlug?: string;
  categoryName?: string;
  searchQuery?: string;
};

export function ProductList({
  categorySlug = '',
  categoryName,
  searchQuery,
}: CategoryProductsViewProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeFilters = parseFiltersFromSearchParams(searchParams);
  // isSearchMode is true if searchQuery is provided from the page (by checking 'q' param existence)
  const isSearchMode = searchQuery !== undefined;

  // Fetch products - always call hooks in the same order
  const searchProductsQuery = useInfiniteSearchProducts(searchQuery || '', activeFilters);
  const categoryProductsQuery = useInfiniteProducts(categorySlug, activeFilters);
  const productsQuery = isSearchMode ? searchProductsQuery : categoryProductsQuery;

  const { data: productsData } = productsQuery;

  // Fetch filters for both category and search mode
  const { data: filtersData } = useProductFilters(
    isSearchMode ? undefined : categoryName,
    isSearchMode ? searchQuery : undefined
  );

  const shouldShowFilters = !areFiltersEmpty(filtersData);

  const handleFiltersChange = (next: ActiveFilters) => {
    const normalizedFilters = normalizeActiveFilters(next);
    const nextSearchParams = applyFiltersToSearchParams(searchParams, normalizedFilters);
    const nextQuery = nextSearchParams.toString();
    const currentQuery = searchParams.toString();

    if (nextQuery === currentQuery) {
      return;
    }

    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    router.replace(nextUrl, { scroll: true });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const option = SORT_OPTIONS.find((o) => o.label === e.target.value);
    if (!option) return;
    handleFiltersChange({
      ...activeFilters,
      sort: option.sort || undefined,
      order: (option.order as ActiveFilters['order']) || undefined,
    });
  };

  const currentSortLabel =
    SORT_OPTIONS.find(
      (o) => o.sort === (activeFilters.sort ?? '') && o.order === (activeFilters.order ?? '')
    )?.label ?? 'Default';

  const displayTitle =
    categoryName || (isSearchMode ? `Search Results for "${searchQuery}"` : 'All Products');

  // Get the tag exclusion names based on category slug
  const excludeTagNames =
    categorySlug && CATEGORY_TAG_EXCLUSIONS[categorySlug as keyof typeof CATEGORY_TAG_EXCLUSIONS]
      ? CATEGORY_TAG_EXCLUSIONS[categorySlug as keyof typeof CATEGORY_TAG_EXCLUSIONS]
      : undefined;

  return (
    <div className="flex flex-col gap-4 lg:gap-8 min-h-screen ">
      {/* ── Main content ─────────────────────────────────── */}
      <main className="flex-1 min-w-0 px-4 lg:px-0">
        <div
          className={`grid ${shouldShowFilters ? 'lg:grid-cols-[280px_1fr]' : 'grid-cols-1'} gap-8`}
        >
          {/* ── Desktop Sidebar Filters ─────────────────────────────── */}
          {shouldShowFilters && filtersData && (
            <aside className="hidden lg:block bg-white p-6 rounded-lg sticky top-0 max-h-[calc(100vh-120px)] overflow-y-auto">
              <ProductFilters
                filtersData={filtersData}
                activeFilters={activeFilters}
                onFiltersChange={handleFiltersChange}
              />
            </aside>
          )}

          {/* ── Main Products Content ───────────────────────────────── */}
          <div className="w-full">
            {/* Header bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                <div className="flex flex justify-start flex-col">
                  <h1 className="text-xl font-semibold">{displayTitle}</h1>
                  {productsData?.totalCount !== undefined && (
                    <h4 className="text-sm text-gray-500">
                      showing {productsData.totalCount}{' '}
                      {productsData.totalCount === 1 ? 'product' : 'products'}
                    </h4>
                  )}
                </div>
              </div>
              {/* Sort and Controls */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
                <div className="flex items-center gap-2 bg-gray-50 p-1">
                  <button className="p-2 bg-white rounded border border-black text-black cursor-pointer">
                    <Grid className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded border border-gray-300 text-gray-300 cursor-pointer">
                    <ListIcon className="w-5 h-5" />
                  </button>
                </div>
                {/* Mobile Filter Sheet */}
                {shouldShowFilters && filtersData && (
                  <MobileFilterSheet
                    filtersData={filtersData}
                    activeFilters={activeFilters}
                    onFiltersChange={handleFiltersChange}
                  />
                )}
                <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
                <select
                  value={currentSortLabel}
                  onChange={handleSortChange}
                  className="text-sm border rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-black w-full sm:w-auto"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.label} value={o.label}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Infinite products grid */}
            {isSearchMode ? (
              <InfiniteSearchProductsGrid searchQuery={searchQuery} activeFilters={activeFilters} />
            ) : (
              <InfiniteProductsGrid
                categorySlug={categorySlug}
                activeFilters={activeFilters}
                excludeTagNames={excludeTagNames}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
