'use client';

import { AxiosError } from 'axios';
import {
  addToCartApi,
  clearCartApi,
  getCartApi,
  removeCartItemApi,
  updateCartItemApi,
} from '@/features/cart/api/cartActions';
import { CartResponseData } from '@/features/cart/types/cart';
import { create } from 'zustand';
import { fetchCart } from '../api/fetchCart';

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
    return apiError?.message || error.message || 'Something went wrong';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong';
}

type CartState = {
  cart: CartResponseData | null;
  loading: boolean;
  error: string | null;

  setCart: (cart: CartResponseData | null) => void;
  resetCart: () => Promise<void>;
  addToCart: (product_id: number, variant_id: number | null, quantity?: number) => Promise<void>;
  updateCartItem: (itemId: number, quantity: number) => Promise<void>;
  removeFromCart: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
};

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  loading: false,
  error: null,

  setCart: (cart) => set({ cart }),

  resetCart: async () => {
    try {
      set({ loading: true, error: null });

      const res = await getCartApi();

      set({ cart: res.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
      throw error;
    }
  },

  /**
   * Adds a product to the cart
   */
  addToCart: async (product_id, variant_id, quantity = 1) => {
    try {
      set({ loading: true, error: null });

      const res = await addToCartApi(product_id, variant_id, quantity);

      set({ cart: res?.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
      throw error;
    }
  },

  /**
   * Updates the quantity of a cart item
   */
  updateCartItem: async (itemId, quantity) => {
    try {
      set({ loading: true, error: null });

      const res = await updateCartItemApi(itemId, quantity);

      set({ cart: res?.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
    }
  },

  /**
   * Removes an item from the cart
   */
  removeFromCart: async (itemId) => {
    try {
      set({ loading: true, error: null });

      const res = await removeCartItemApi(itemId);

      set({ cart: res?.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
    }
  },

  /**
   * Clears all items from the cart
   */
  clearCart: async () => {
    try {
      set({ loading: true, error: null });

      const res = await clearCartApi();

      set({ cart: res?.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
    }
  },
}));
