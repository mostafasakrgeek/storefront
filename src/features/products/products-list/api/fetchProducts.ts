import { serverGet } from '@/shared/lib/serverFetch';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import type { Product, ProductsResponse } from '../types';

export async function fetchProductsByCategory(
  categorySlug: string,
  tenantId?: string,
  perPage: number = 15
): Promise<Product[]> {
  const response = await serverGet<ProductsResponse>(API_ROUTES.PRODUCTS_BY_SECTION(categorySlug), {
    auth: true, // Products are public
    tenantId,
  });

  return response.data;
}

// Fetch products for multiple categories (for homepage sections)
export async function fetchProductsForSections(
  categorySlugs: string[],
  tenantId?: string,
  perPage: number = 15
): Promise<Record<string, Product[]>> {
  const results: Record<string, Product[]> = {};

  await Promise.all(
    categorySlugs.map(async (slug) => {
      try {
        const products = await fetchProductsByCategory(slug, tenantId, perPage);
        results[slug] = products;
      } catch (error) {
        console.error(`Failed to fetch products for category ${slug}:`, error);
        results[slug] = [];
      }
    })
  );

  return results;
}
