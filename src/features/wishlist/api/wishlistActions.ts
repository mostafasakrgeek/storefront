import { AxiosError } from 'axios';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import { axiosInstance } from '@/shared/lib/axios';
import { WishlistResponseData } from '../types/wishlist';
import { toast } from 'sonner';

/**
 * Type for API error response structure
 */
type ApiErrorResponse = {
  message?: string;
};

/**
 * Extracts error message from Axios errors
 */
function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const apiError = error.response?.data as ApiErrorResponse | undefined;
    return apiError?.message || error.message || 'An unexpected error occurred. Please try again.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}

export async function getWishlistApi() {
  try {
    const res = await axiosInstance.get<{ data: WishlistResponseData }>(API_ROUTES.WISHLIST());
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error; // Rethrow for upstream error handling
  }
}

/**
 * Adds a product to the cart
 */
export async function addToWishlistApi(product_id: number) {
  try {
    const res = await axiosInstance.post<{ data: WishlistResponseData }>(
      API_ROUTES.WISHLIST(product_id)
    );
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error; // Rethrow for upstream error handling
  }
}

/**
 * Removes an item from the cart
 */
export async function removeWishlistItemApi(itemId: number) {
  try {
    const res = await axiosInstance.delete<{ data: WishlistResponseData }>(
      API_ROUTES.WISHLIST(itemId),
      {
        headers: { Accept: 'application/json' },
      }
    );
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error;
  }
}
