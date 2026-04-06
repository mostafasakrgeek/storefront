'use client';

import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { checkoutQueryOptions } from '@/features/checkout/api/fetchCheckoutData';
import { useRouter } from 'next/navigation';
import { useCart } from '@/features/cart/hooks/useCart';
import { Product as ListingProduct } from '@/features/products/products-list/types';

type BuyNowOptions = {
  productId: number;
  variantId: number | null;
  requireVariant: boolean;
};

export function useCheckout() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { addToCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [processingProductId, setProcessingProductId] = useState<number | null>(null);

  const buyNow = useCallback(
    async ({ productId, variantId, requireVariant }: BuyNowOptions) => {
      if (isLoading) return;

      setIsLoading(true);
      try {
        await addToCart({
          productId,
          variantId,
          quantity: 1,
          requireVariant,
        });

        await queryClient.fetchQuery(checkoutQueryOptions);
        router.push('/cart');
      } catch {
        // Add to cart or checkout fetch failed – do not navigate
      } finally {
        setIsLoading(false);
      }
    },
    [addToCart, isLoading, queryClient, router]
  );

  const buyNowFromProduct = useCallback(
    async (product: ListingProduct) => {
      const productId = product.id;
      const variantId = product.is_variant ? (product.variations?.[0]?.id ?? null) : null;
      setProcessingProductId(productId);
      try {
        await buyNow({
          productId,
          variantId,
          requireVariant: false,
        });
      } finally {
        setProcessingProductId(null);
      }
    },
    [buyNow]
  );

  return {
    buyNow,
    buyNowFromProduct,
    isLoading,
    processingProductId,
  };
}
