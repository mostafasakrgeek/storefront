import { serverGet } from '@/shared/lib/serverFetch';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import { CartResponseData } from '../types/cart';

export async function fetchCart(tenantId?: string) {
  const url = API_ROUTES.CART();

  const response = await serverGet<{ data: CartResponseData }>(url, {
    auth: true,
    tenantId,
  });

  return response.data;
}