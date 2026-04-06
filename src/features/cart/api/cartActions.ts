import { AxiosError } from 'axios';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import { axiosInstance } from '@/shared/lib/axios';
import { CartResponseData } from '../types/cart';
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

export async function getCartApi() {
  try {
    const res = await axiosInstance.get<{ data: CartResponseData }>(API_ROUTES.CART());
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error; // Rethrow for upstream error handling
  }
}

/**
 * Adds a product to the cart
 */
export async function addToCartApi(
  product_id: number,
  variant_id: number | null,
  quantity: number
) {
  try {
    const res = await axiosInstance.post<{ data: CartResponseData }>(API_ROUTES.CART('add'), {
      product_id,
      variant_id,
      quantity,
    });
    toast.success('Product added to cart successfully');
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error; // Rethrow for upstream error handling
  }
}

/**
 * Updates the quantity of a cart item
 */
export async function updateCartItemApi(itemId: number, quantity: number) {
  try {
    const res = await axiosInstance.put<{ data: CartResponseData }>(API_ROUTES.CART(itemId), {
      quantity,
    });
    return res.data;
  } catch (error: unknown) {
    toast.error(getErrorMessage(error));
    throw error;
  }
}

/**
 * Removes an item from the cart
 */
export async function removeCartItemApi(itemId: number) {
  try {
    const res = await axiosInstance.delete<{ data: CartResponseData }>(API_ROUTES.CART(itemId));
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error;
  }
}

/**
 * Clears all items from the cart
 */
export async function clearCartApi() {
  try {
    const res = await axiosInstance.delete<{ data: CartResponseData }>(API_ROUTES.CART_CLEAR());
    toast.success('Cart cleared successfully');
    return res.data;
  } catch (error: unknown) {
    // toast.error(getErrorMessage(error));
    throw error;
  }
}
