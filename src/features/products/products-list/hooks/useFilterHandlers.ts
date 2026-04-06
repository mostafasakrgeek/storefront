import { useCallback } from 'react';
import type { ActiveFilters } from '../types';

type UseFilterHandlersParams = {
  activeFilters: ActiveFilters;
  onFiltersChange: (next: ActiveFilters) => void;
};

export function useFilterHandlers({ activeFilters, onFiltersChange }: UseFilterHandlersParams) {
  const toggleBrand = useCallback(
    (id: number) => {
      const current = activeFilters.brand_ids ?? [];
      const next = current.includes(id) ? current.filter((b) => b !== id) : [...current, id];
      onFiltersChange({ ...activeFilters, brand_ids: next });
    },
    [activeFilters, onFiltersChange]
  );

  const clearBrands = useCallback(() => {
    onFiltersChange({ ...activeFilters, brand_ids: [] });
  }, [activeFilters, onFiltersChange]);

  const toggleAttributeValue = useCallback(
    (attrId: number, valueId: number) => {
      const current = activeFilters.attributes ?? {};
      const existing = current[attrId] ?? [];
      const next = existing.includes(valueId)
        ? existing.filter((v) => v !== valueId)
        : [...existing, valueId];
      onFiltersChange({ ...activeFilters, attributes: { ...current, [attrId]: next } });
    },
    [activeFilters, onFiltersChange]
  );

  const selectRadioValue = useCallback(
    (attrId: number, valueId: number) => {
      const current = activeFilters.attributes ?? {};
      onFiltersChange({ ...activeFilters, attributes: { ...current, [attrId]: [valueId] } });
    },
    [activeFilters, onFiltersChange]
  );

  const clearAttrById = useCallback(
    (attrId: number) => {
      const current = activeFilters.attributes ?? {};
      onFiltersChange({ ...activeFilters, attributes: { ...current, [attrId]: [] } });
    },
    [activeFilters, onFiltersChange]
  );

  const handlePriceChange = useCallback(
    (min?: number, max?: number) => {
      onFiltersChange({ ...activeFilters, minPrice: min, maxPrice: max });
    },
    [activeFilters, onFiltersChange]
  );

  const clearPrice = useCallback(() => {
    onFiltersChange({ ...activeFilters, minPrice: undefined, maxPrice: undefined });
  }, [activeFilters, onFiltersChange]);

  const selectRating = useCallback(
    (rating: number) => {
      onFiltersChange({ ...activeFilters, rating });
    },
    [activeFilters, onFiltersChange]
  );

  const clearRating = useCallback(() => {
    onFiltersChange({ ...activeFilters, rating: undefined });
  }, [activeFilters, onFiltersChange]);

  return {
    toggleBrand,
    clearBrands,
    toggleAttributeValue,
    selectRadioValue,
    clearAttrById,
    handlePriceChange,
    clearPrice,
    selectRating,
    clearRating,
  };
}
