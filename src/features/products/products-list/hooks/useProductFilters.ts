import { useQuery } from '@tanstack/react-query';
import { fetchProductFilters } from '../api/productsClientApi';

export function useProductFilters(category?: string, searchQuery?: string) {
  return useQuery({
    queryKey: ['productFilters', category, searchQuery],
    queryFn: () => fetchProductFilters(category, searchQuery),
    select: (res) => res.data,
    staleTime: 2 * 60 * 1000,
    enabled: !!category || searchQuery !== undefined,
  });
}
