'use client';

import { AxiosError } from 'axios';
import {
  addToWishlistApi,
  getWishlistApi,
  removeWishlistItemApi,
} from '@/features/wishlist/api/wishlistActions';
import { WishlistResponseData } from '@/features/wishlist/types/wishlist';
import { create } from 'zustand';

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

type WishlistState = {
  wishlist: WishlistResponseData | null;
  loading: boolean;
  error: string | null;

  setWishlist: (wishlist: WishlistResponseData | null) => void;
  resetWishlist: () => Promise<void>;
  addToWishlist: (product_id: number) => Promise<void>;
  removeFromWishlist: (itemId: number) => Promise<void>;
};

export const useWishlistStore = create<WishlistState>((set) => ({
  wishlist: null,
  loading: false,
  error: null,

  setWishlist: (wishlist) => set({ wishlist }),

  resetWishlist: async () => {
    try {
      set({ loading: true, error: null });

      const res = await getWishlistApi();

      set({ wishlist: res.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
      throw error;
    }
  },

  /**
   * Adds a product to the wishlist
   */
  addToWishlist: async (
    product_id
    // ,
    //  variant_id, quantity = 1
  ) => {
    try {
      set({ loading: true, error: null });

      const res = await addToWishlistApi(product_id);

      set({ wishlist: res?.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
      throw error;
    }
  },

  /**
   * Removes an item from the wishlist
   */
  removeFromWishlist: async (itemId) => {
    try {
      set({ loading: true, error: null });

      const res = await removeWishlistItemApi(itemId);

      set({ wishlist: res?.data, loading: false });
    } catch (error: unknown) {
      set({
        error: getErrorMessage(error),
        loading: false,
      });
    }
  },
}));
