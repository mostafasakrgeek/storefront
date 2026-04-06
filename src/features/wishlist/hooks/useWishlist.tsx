'use client';

import { useCallback, useState } from 'react';
import { useWishlistStore } from '../store/wishlistStore';
import type { WishlistItemType } from '../types/wishlist';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { getLoginUrlWithReturn } from '@/features/auth/utils/loginRedirect';

type AddToWishlistOptions = {
  productId: number | null | undefined;
  variantId?: number | null;
  quantity?: number;
  requireVariant?: boolean;
  missingVariantMessage?: string;
};

/**
 * Custom hook for managing wishlist operations and state.
 * Handles adding/removing items, updating quantities, and wishlist actions.
 */
export function useWishlist(item?: WishlistItemType) {
  // Get wishlist state and actions from the store
  const wishlist = useWishlistStore((state) => state.wishlist);
  const loading = useWishlistStore((state) => state.loading);
  const error = useWishlistStore((state) => state.error);
  const resetWishlist = useWishlistStore((state) => state.resetWishlist);
  const setWishlist = useWishlistStore((state) => state.setWishlist);
  const addToWishlistStore = useWishlistStore((state) => state.addToWishlist);
  const removeFromWishlist = useWishlistStore((state) => state.removeFromWishlist);
  const router = useRouter();

  // Wishlist state and toggle function
  const [wishlisted, setWishlisted] = useState(false);

  // Delete confirmation modal state
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * Adds a product to the wishlist with optional variant selection.
   * Shows a warning if variant is required but not provided.
   */
  const addToWishlist = useCallback(
    async ({ productId }: AddToWishlistOptions) => {
      if (!productId) return;

      try {
        await addToWishlistStore(productId);
      } catch (e) {
        const status = e instanceof AxiosError ? e.response?.status : undefined;
        if (status === 401) {
          router.replace(getLoginUrlWithReturn());
          return;
        }
        throw e;
      }
    },
    [addToWishlistStore, router]
  );

  /**
   * Handles the confirmed deletion of a wishlist item.
   * Removes the item and shows success state.
   */
  const handleConfirmDelete = async () => {
    if (!item) return;

    try {
      setIsDeleting(true);
      await confirmDeleteItem(item?.product?.id);
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * Removes an item from the wishlist by ID.
   */
  const confirmDeleteItem = useCallback(
    async (itemId: number): Promise<void> => {
      await removeFromWishlist(itemId);
    },
    [removeFromWishlist]
  );

  // Computed values from wishlist
  const items = wishlist?.items ?? [];
  const itemsCount = wishlist?.item_count ?? 0;

  return {
    wishlist,
    items,
    itemsCount,
    loading,
    error,
    wishlisted,
    handleConfirmDelete,
    confirmDeleteItem,
    isDeleting,
    addToWishlist,
    resetWishlist,
    setWishlist,
  };
}
