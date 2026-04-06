import { axiosInstance } from '@/shared/lib/axios';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import type { ActiveFilters, FiltersResponse, ProductsResponse } from '../types';

const PER_PAGE = 15;

export function buildFilterParams(
  categorySlug: string,
  filters: ActiveFilters,
  page: number,
  perPage = PER_PAGE
): URLSearchParams {
  const params = new URLSearchParams();

  params.set('category', categorySlug);
  params.set('per_page', String(perPage));
  params.set('page', String(page));

  if (filters.q) params.set('q', filters.q);
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.order) params.set('order', filters.order);
  if (filters.minPrice != null) params.set('min_price', String(filters.minPrice));
  if (filters.maxPrice != null) params.set('max_price', String(filters.maxPrice));
  if (filters.rating != null) params.set('min_rating', String(filters.rating));

  if (filters.brand_ids?.length) {
    filters.brand_ids.forEach((id) => params.append('brand_ids[]', String(id)));
  }

  if (filters.attributes) {
    Object.entries(filters.attributes).forEach(([attrId, valueIds]) => {
      valueIds.forEach((vid) => params.append(`attributes[${attrId}][]`, String(vid)));
    });
  }

  return params;
}

// ─── Products ─────────────────────────────────────────────────────────────────

export async function fetchProductsByCategoryFilter(
  categorySlug: string,
  filters: ActiveFilters,
  page: number
): Promise<ProductsResponse> {
  const params = buildFilterParams(categorySlug, filters, page);
  const url = `${API_ROUTES.PRODUCTS_BY_CATEGORY(categorySlug)}?${params.toString()}`;
  const { data } = await axiosInstance.get<ProductsResponse>(url);
  return data;
}

export function buildSearchParams(
  searchQuery: string,
  filters: ActiveFilters,
  page: number,
  perPage = PER_PAGE
): URLSearchParams {
  const params = new URLSearchParams();

  params.set('q', searchQuery);
  params.set('per_page', String(perPage));
  params.set('page', String(page));

  if (filters.sort) params.set('sort', filters.sort);
  if (filters.order) params.set('order', filters.order);
  if (filters.minPrice != null) params.set('min_price', String(filters.minPrice));
  if (filters.maxPrice != null) params.set('max_price', String(filters.maxPrice));
  if (filters.rating != null) params.set('min_rating', String(filters.rating));

  if (filters.brand_ids?.length) {
    filters.brand_ids.forEach((id) => params.append('brand_ids', String(id)));
  }

  if (filters.attributes) {
    Object.entries(filters.attributes).forEach(([attrId, valueIds]) => {
      valueIds.forEach((vid) => params.append(`attributes[${attrId}][]`, String(vid)));
    });
  }

  return params;
}

// ─── Search Products ──────────────────────────────────────────────────────────

export async function fetchProductsBySearch(
  searchQuery: string,
  filters: ActiveFilters,
  page: number
): Promise<ProductsResponse> {
  const params = buildSearchParams(searchQuery, filters, page);
  const url = `${API_ROUTES.PRODUCTS_SEARCH}?${params.toString()}`;
  const { data } = await axiosInstance.get<ProductsResponse>(url);
  return data;
}

// ─── Filters ──────────────────────────────────────────────────────────────────

export async function fetchProductFilters(
  category?: string,
  searchQuery?: string
): Promise<FiltersResponse> {
  const params = new URLSearchParams();

  // For category navigation, pass the category name
  if (category) {
    params.set('q', category);
  } else if (searchQuery !== undefined) {
    // For search mode, pass the search query
    params.set('q', searchQuery);
  }

  const url = `${API_ROUTES.PRODUCT_FILTERS}?${params.toString()}`;
  const { data } = await axiosInstance.get<FiltersResponse>(url);
  return data;
}
