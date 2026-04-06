import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchProductsBySearch } from '@/features/products/products-list/api/productsClientApi';
import type { ActiveFilters, Product } from '@/features/products/products-list/types';

export function useInfiniteSearchProducts(searchQuery: string, filters: ActiveFilters) {
  return useInfiniteQuery({
    queryKey: ['search-products', searchQuery, filters],
    queryFn: ({ pageParam = 1 }) =>
      fetchProductsBySearch(searchQuery, filters, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { current_page, last_page } = lastPage.pagination;
      return current_page < last_page ? current_page + 1 : undefined;
    },
    select: (data) => ({
      pages: data.pages,
      pageParams: data.pageParams,
      products: data.pages.flatMap((p) => p.data) as Product[],
      totalCount: data.pages[0]?.pagination?.total ?? 0,
    }),
    staleTime: 0,
    enabled: !!searchQuery, // Only enable query if searchQuery is not empty
  });
}
