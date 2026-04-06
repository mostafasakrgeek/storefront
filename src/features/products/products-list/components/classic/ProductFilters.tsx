'use client';
import type { ActiveFilters, FiltersData } from '@/features/products/products-list/types';
import { useFilterHandlers } from '@/features/products/products-list/hooks/useFilterHandlers';
import {
  BrandFilter,
  CategoryFilter,
  CheckboxAttributeFilter,
  ColorAttributeFilter,
  PriceFilter,
  RadioAttributeFilter,
  RatingFilter,
} from './products-filters';

// ─── Types ────────────────────────────────────────────────────────────────────

type ProductFiltersProps = {
  filtersData: FiltersData;
  activeFilters: ActiveFilters;
  onFiltersChange: (next: ActiveFilters) => void;
};

// ─── Main component ───────────────────────────────────────────────────────────

export function ProductFilters({
  filtersData,
  activeFilters,
  onFiltersChange,
}: ProductFiltersProps) {
  const { categories, brands, price_range, attributes } = filtersData;

  const {
    toggleBrand,
    clearBrands,
    toggleAttributeValue,
    selectRadioValue,
    clearAttrById,
    handlePriceChange,
    clearPrice,
    selectRating,
    clearRating,
  } = useFilterHandlers({ activeFilters, onFiltersChange });

  // Check if all filters are empty
  const hasFilters =
    categories.length > 0 ||
    brands.length > 0 ||
    price_range.min !== 0 ||
    price_range.max !== 0 ||
    attributes.length > 0;

  // Return nothing if all filters are empty
  if (!hasFilters) return null;

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-2">
      {/* Categories */}
      <CategoryFilter categories={categories} />

      {/* Price range - only show if price range has valid min/max */}
      {(price_range.min !== 0 || price_range.max !== 0) && (
        <PriceFilter
          priceRange={price_range}
          activeMin={activeFilters.minPrice}
          activeMax={activeFilters.maxPrice}
          onPriceChange={handlePriceChange}
          onClear={clearPrice}
        />
      )}

      {/* Brands */}
      {brands.length > 0 && (
        <BrandFilter
          brands={brands}
          selected={activeFilters.brand_ids ?? []}
          onToggle={toggleBrand}
          onClear={clearBrands}
        />
      )}

      {/* Dynamic attributes */}
      {attributes.map((attr) => {
        const selectedValues = activeFilters.attributes?.[attr.id] ?? [];

        if (attr.type === 'color') {
          return (
            <ColorAttributeFilter
              key={attr.id}
              attr={attr}
              selected={selectedValues}
              onToggle={(vid) => toggleAttributeValue(attr.id, vid)}
              onClear={() => clearAttrById(attr.id)}
            />
          );
        }

        if (attr.type === 'dropdown' && attr.name === 'Size') {
          return (
            <RadioAttributeFilter
              key={attr.id}
              attr={attr}
              selected={selectedValues}
              onSelect={(vid) => toggleAttributeValue(attr.id, vid)}
              onClear={() => clearAttrById(attr.id)}
            />
          );
        }

        return (
          <CheckboxAttributeFilter
            key={attr.id}
            attr={attr}
            selected={selectedValues}
            onToggle={(vid) => toggleAttributeValue(attr.id, vid)}
            onClear={() => clearAttrById(attr.id)}
          />
        );
      })}

      {/* Rating - only show if we have filter data (not empty) */}
      {(categories.length > 0 ||
        brands.length > 0 ||
        attributes.length > 0 ||
        price_range.min !== 0 ||
        price_range.max !== 0) && (
        <RatingFilter
          selected={activeFilters.rating}
          onSelect={selectRating}
          onClear={clearRating}
        />
      )}
    </div>
  );
}
