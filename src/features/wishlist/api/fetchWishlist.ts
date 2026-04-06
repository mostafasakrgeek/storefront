import { serverGet } from '@/shared/lib/serverFetch';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import { WishlistResponseData } from '../types/wishlist';

export async function fetchWishlist(tenantId?: string) {
  const url = API_ROUTES.WISHLIST();

  const response = await serverGet<{ data: WishlistResponseData }>(url, {
    auth: true,
    tenantId,
    headers: { Accept: 'application/json' },
  });

  return response.data;
}
