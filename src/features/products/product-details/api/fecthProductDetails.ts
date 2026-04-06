import { serverGet } from '@/shared/lib/serverFetch';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import type { Product, ProductApiResponse } from '../types/index';

export async function fetchProduct(slug: string, tenantId?: string): Promise<Product> {
  try {
    const url = API_ROUTES.PRODUCT_BY_SLUG(slug);
    console.log('🔍 Fetching product from:', url);

    const response = await serverGet<ProductApiResponse>(url, {
      auth: true, // Products are public
      tenantId,
    });

    console.log('✅ Product fetched successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching product:', error);
    throw error;
  }
}
