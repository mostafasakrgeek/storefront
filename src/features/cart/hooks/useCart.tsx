'use client';

import { useCallback, useState } from 'react';
import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { useCartStore } from '../store/cartStore';
import type { CartItemType } from '../types/cart';
import { useQueryClient } from '@tanstack/react-query';
import { checkoutQueryOptions } from '@/features/checkout/api/fetchCheckoutData';
import { useRouter } from 'next/navigation';
import { getLoginUrlWithReturn } from '@/features/auth/utils/loginRedirect';

type AddToCartOptions = {
  productId: number | null | undefined;
  variantId?: number | null;
  quantity?: number;
  requireVariant?: boolean;
  missingVariantMessage?: string;
};

/**
 * Custom hook for managing cart operations and state.
 * Handles adding/removing items, updating quantities, and wishlist actions.
 */
export function useCart(item?: CartItemType, setShowSuccessDelete?: (prev: boolean) => void) {
  // Get cart state and actions from the store
  const cart = useCartStore((state) => state.cart);
  const loading = useCartStore((state) => state.loading);
  const error = useCartStore((state) => state.error);

  const resetCart = useCartStore((state) => state.resetCart);
  const setCart = useCartStore((state) => state.setCart);
  const addToCartStore = useCartStore((state) => state.addToCart);
  const updateCartItem = useCartStore((state) => state.updateCartItem);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  // Wishlist state and toggle function
  const [wishlisted, setWishlisted] = useState(false);

  // Delete confirmation modal state
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Quantity management state
  const [qty, setQty] = useState(
    item?.quantity || item?.variant?.quantity || item?.product?.quantity || 1
  );
  const [isQtyUpdating, setIsQtyUpdating] = useState(false);
  const [isProceedingToCheckout, setIsProceedingToCheckout] = useState(false);

  const queryClient = useQueryClient();
  const router = useRouter();

  const handleNotifyMeClick = () => {
    toast.info('This feature will be implemented soon');
  };

  /**
   * Adds a product to the cart with optional variant selection.
   * Shows a warning if variant is required but not provided.
   */
  const addToCart = useCallback(
    async ({
      productId,
      variantId = null,
      quantity = 1,
      requireVariant = false,
      missingVariantMessage = 'you must choose variant',
    }: AddToCartOptions) => {
      if (!productId) return;

      if (requireVariant && !variantId) {
        toast.warning(missingVariantMessage);
        return;
      }

      try {
        await addToCartStore(productId, variantId, quantity);
      } catch (e) {
        const status = e instanceof AxiosError ? e.response?.status : undefined;
        if (status === 401) {
          router.replace(getLoginUrlWithReturn());
          return;
        }
        const backendMessage =
          e instanceof AxiosError
            ? (e.response?.data as { message?: string } | undefined)?.message
            : undefined;
        toast.error(backendMessage || 'Failed to add item to cart');
        throw error;
      }
    },
    [addToCartStore, router]
  );

  /**
   * Proceeds to checkout by ensuring we have a fresh checkout snapshot,
   * then navigating to the checkout page.
   */
  const proceedToCheckout = useCallback(async () => {
    if (isProceedingToCheckout) return;

    setIsProceedingToCheckout(true);
    try {
      // Always fetch a fresh snapshot of checkout data before navigation
      await queryClient.fetchQuery(checkoutQueryOptions);
      router.push('/checkout');
    } catch {
      toast.error('Failed to proceed to checkout');
    } finally {
      setIsProceedingToCheckout(false);
    }
  }, [isProceedingToCheckout, queryClient, router]);

  /**
   * Toggles wishlist status for an item and shows a toast notification.
   */
  const toggleWishlist = useCallback((current: boolean, onWishlist?: () => void): boolean => {
    const newValue = !current;
    onWishlist?.();
    setWishlisted(newValue);
    toast.success(newValue ? 'Moved item to wishlist' : 'Removed item from wishlist');
    return newValue;
  }, []);

  /**
   * Opens the delete confirmation modal.
   */
  const openDeleteConfirm = () => {
    setShowConfirmDelete(true);
  };

  /**
   * Handles the confirmed deletion of a cart item.
   * Removes the item and shows success state.
   */
  const handleConfirmDelete = async () => {
    if (!item) return;

    try {
      setIsDeleting(true);
      await confirmDeleteItem(item.id);
      setShowConfirmDelete(false);
      if (setShowSuccessDelete) {
        setShowSuccessDelete(true);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * Removes an item from the cart by ID.
   */
  const confirmDeleteItem = useCallback(
    async (itemId: number): Promise<void> => {
      await removeFromCart(itemId);
    },
    [removeFromCart]
  );

  /**
   * Increments the item quantity (up to max available stock).
   */
  const incrementQty = async () => {
    if (!item) return;
    const newValue = await incrementItemQuantity(item, qty);
    setQty(newValue);
  };

  /**
   * Decrements the item quantity (minimum 1).
   */
  const decrementQty = async () => {
    if (!item) return;
    const newValue = await decrementItemQuantity(item, qty);
    setQty(newValue);
  };

  /**
   * Increments item quantity with stock limit validation.
   * Shows a toast if maximum quantity is reached.
   */
  const incrementItemQuantity = useCallback(
    async (item: CartItemType, currentQty: number): Promise<number> => {
      if (isQtyUpdating) return currentQty;

      setIsQtyUpdating(true);
      try {
        const maxQty = (item?.variant?.quantity || item?.product?.quantity) ?? 0;
        const newValue = Math.min(currentQty + 1, maxQty);

        if (newValue === currentQty) {
          toast.info(`Maximum available quantity is ${maxQty}`);
          return currentQty;
        }

        await updateCartItem(item.id, newValue);
        return newValue;
      } finally {
        setIsQtyUpdating(false);
      }
    },
    [isQtyUpdating, updateCartItem]
  );

  /**
   * Decrements item quantity with minimum bound of 1.
   */
  const decrementItemQuantity = useCallback(
    async (item: CartItemType, currentQty: number): Promise<number> => {
      if (isQtyUpdating) return currentQty;
      if (currentQty <= 1) return currentQty;

      setIsQtyUpdating(true);
      try {
        const newValue = currentQty - 1;
        await updateCartItem(item.id, newValue);
        return newValue;
      } finally {
        setIsQtyUpdating(false);
      }
    },
    [isQtyUpdating, updateCartItem]
  );

  // Computed values from cart
  const items = cart?.items ?? [];
  const itemsCount = cart?.total_quantity ?? 0;
  const subtotal = cart?.total ?? 0;

  return {
    cart,
    items,
    itemsCount,
    subtotal,
    loading,
    error,
    wishlisted,
    toggleWishlist,
    openDeleteConfirm,
    handleConfirmDelete,
    isDeleting,
    setShowConfirmDelete,
    showConfirmDelete,
    qty,
    isQtyUpdating,
    incrementQty,
    decrementQty,
    addToCart,
    clearCart,
    proceedToCheckout,
    isProceedingToCheckout,
    handleNotifyMeClick,
    resetCart,
    setCart,
  };
}
