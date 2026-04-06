import type { ActiveFilters, FiltersData } from '@/features/products/products-list/types';

type SearchParamsLike = Pick<URLSearchParams, 'entries' | 'get' | 'getAll' | 'toString'>;

const ATTRIBUTE_PARAM_PATTERN = /^attributes\[(\d+)\]\[\]$/;
const BASE_FILTER_KEYS = ['q', 'sort', 'order', 'min_price', 'max_price', 'min_rating'] as const;

function parseNumber(value: string | null): number | undefined {
  if (value == null || value === '') return undefined;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function uniqueSorted(values: number[]): number[] {
  return [...new Set(values)].sort((left, right) => left - right);
}

export function normalizeActiveFilters(filters: ActiveFilters): ActiveFilters {
  const next: ActiveFilters = {};

  if (filters.q?.trim()) next.q = filters.q.trim();
  if (filters.sort) next.sort = filters.sort;
  if (filters.order === 'asc' || filters.order === 'desc') next.order = filters.order;
  if (typeof filters.minPrice === 'number' && Number.isFinite(filters.minPrice)) {
    next.minPrice = filters.minPrice;
  }
  if (typeof filters.maxPrice === 'number' && Number.isFinite(filters.maxPrice)) {
    next.maxPrice = filters.maxPrice;
  }
  if (typeof filters.rating === 'number' && Number.isFinite(filters.rating)) {
    next.rating = filters.rating;
  }

  const brands = uniqueSorted((filters.brand_ids ?? []).filter((value) => Number.isFinite(value)));
  if (brands.length > 0) next.brand_ids = brands;

  const attributes = Object.entries(filters.attributes ?? {}).reduce<Record<number, number[]>>(
    (accumulator, [attributeId, valueIds]) => {
      const numericAttributeId = Number(attributeId);
      if (!Number.isFinite(numericAttributeId)) return accumulator;

      const normalizedValueIds = uniqueSorted(
        (valueIds ?? []).filter((value) => Number.isFinite(value))
      );

      if (normalizedValueIds.length > 0) {
        accumulator[numericAttributeId] = normalizedValueIds;
      }

      return accumulator;
    },
    {}
  );

  if (Object.keys(attributes).length > 0) next.attributes = attributes;

  return next;
}

export function parseFiltersFromSearchParams(searchParams: SearchParamsLike): ActiveFilters {
  const attributes: Record<number, number[]> = {};

  for (const [key, rawValue] of searchParams.entries()) {
    const attributeMatch = key.match(ATTRIBUTE_PARAM_PATTERN);
    if (!attributeMatch) continue;

    const attributeId = Number(attributeMatch[1]);
    const valueId = Number(rawValue);
    if (!Number.isFinite(attributeId) || !Number.isFinite(valueId)) continue;

    attributes[attributeId] = [...(attributes[attributeId] ?? []), valueId];
  }

  return normalizeActiveFilters({
    q: searchParams.get('q') ?? undefined,
    sort: searchParams.get('sort') ?? undefined,
    order:
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as ActiveFilters['order'])
        : undefined,
    minPrice: parseNumber(searchParams.get('min_price')),
    maxPrice: parseNumber(searchParams.get('max_price')),
    rating: parseNumber(searchParams.get('min_rating')),
    brand_ids: searchParams.getAll('brand_ids[]').map((value) => Number(value)),
    attributes,
  });
}

export function applyFiltersToSearchParams(
  currentSearchParams: SearchParamsLike,
  filters: ActiveFilters
): URLSearchParams {
  const params = new URLSearchParams(currentSearchParams.toString());
  const normalizedFilters = normalizeActiveFilters(filters);

  for (const key of BASE_FILTER_KEYS) {
    params.delete(key);
  }

  params.delete('brand_ids[]');

  for (const key of [...params.keys()]) {
    if (ATTRIBUTE_PARAM_PATTERN.test(key)) {
      params.delete(key);
    }
  }

  if (normalizedFilters.q) params.set('q', normalizedFilters.q);
  if (normalizedFilters.sort) params.set('sort', normalizedFilters.sort);
  if (normalizedFilters.order) params.set('order', normalizedFilters.order);
  if (normalizedFilters.minPrice != null)
    params.set('min_price', String(normalizedFilters.minPrice));
  if (normalizedFilters.maxPrice != null)
    params.set('max_price', String(normalizedFilters.maxPrice));
  if (normalizedFilters.rating != null) params.set('min_rating', String(normalizedFilters.rating));

  for (const brandId of normalizedFilters.brand_ids ?? []) {
    params.append('brand_ids[]', String(brandId));
  }

  const attributeEntries = Object.entries(normalizedFilters.attributes ?? {}).sort(
    ([left], [right]) => Number(left) - Number(right)
  );

  for (const [attributeId, valueIds] of attributeEntries) {
    for (const valueId of valueIds) {
      params.append(`attributes[${attributeId}][]`, String(valueId));
    }
  }

  return params;
}

export function areActiveFiltersEqual(left: ActiveFilters, right: ActiveFilters): boolean {
  return (
    applyFiltersToSearchParams(new URLSearchParams(), left).toString() ===
    applyFiltersToSearchParams(new URLSearchParams(), right).toString()
  );
}

export function areFiltersEmpty(filtersData: FiltersData | undefined): boolean {
  if (!filtersData) return true;

  return (
    filtersData.categories.length === 0 &&
    filtersData.brands.length === 0 &&
    filtersData.attributes.length === 0 &&
    filtersData.price_range.min === 0 &&
    filtersData.price_range.max === 0
  );
}
