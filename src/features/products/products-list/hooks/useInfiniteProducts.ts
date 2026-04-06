import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchProductsByCategoryFilter } from '@/features/products/products-list/api/productsClientApi';
import type { ActiveFilters, Product } from '@/features/products/products-list/types';

export function useInfiniteProducts(categorySlug: string, filters: ActiveFilters) {
  return useInfiniteQuery({
    queryKey: ['products', categorySlug, filters],
    queryFn: ({ pageParam = 1 }) =>
      fetchProductsByCategoryFilter(categorySlug, filters, pageParam as number),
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
    enabled: !!categorySlug, // Only enable query if categorySlug is not empty
  });
}
