'use client';

import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { useInfiniteProducts } from '@/features/products/products-list/hooks/useInfiniteProducts';
import type { ActiveFilters, Product } from '@/features/products/products-list/types';
import { ProductCard } from '@/features/products/products-list/components/classic/ProductCard';
import { useCart } from '@/features/cart/hooks/useCart';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';

const layoutClasses = {
    small: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    medium: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    large: 'grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
};

type InfiniteProductsGridProps = {
    categorySlug: string;
    activeFilters: ActiveFilters;
    variant?: 'small' | 'medium' | 'large';
    excludeTagNames?: string[];
};

export function InfiniteProductsGrid({
    categorySlug,
    activeFilters,
    variant = 'medium',
    excludeTagNames,
}: InfiniteProductsGridProps) {
    const {
        data,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
        isLoading: isProductsLoading,
        isError,
    } = useInfiniteProducts(categorySlug, activeFilters);

    // Sentinel element at the bottom – when it enters the viewport we load more
    const sentinelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { rootMargin: '200px' }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    const { addToCart, loading } = useCart();
    const { buyNowFromProduct, isLoading: isBuyNowLoading, processingProductId } = useCheckout();

    const handleAddToCart = (product: Product) => {
      const productId = product.id;
      const variantId =
        product.is_variant
          ? product.variations?.[0]?.id
          : null;

      addToCart({
        productId,
        variantId,
        quantity: 1,
        requireVariant: false,
      });
    };

    const handleBuyNow = (product: Product) => buyNowFromProduct(product);


    if (isProductsLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary)]" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="py-10 text-center text-gray-500">
                Failed to load products. Please try again.
            </div>
        );
    }

    const products = data?.products ?? [];

    if (products.length === 0) {
        return (
            <div className="py-10 text-center text-gray-500">
                No products found.
            </div>
        );
    }

    return (
        <div>
            <div className={layoutClasses[variant]}>
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        excludeTagNames={excludeTagNames}
                        onAddToCart={() => handleAddToCart(product)}
                        loading={loading}
                        onBuyNow={() => handleBuyNow(product)}
                        buyLoading={isBuyNowLoading && processingProductId === product?.id}
                    />
                ))}
            </div>

            {/* Infinite scroll sentinel */}
            <div ref={sentinelRef} className="h-4 mt-4" />
            {isFetchingNextPage && (
                <div className="flex justify-center py-6">
                    <Loader2 className="w-6 h-6 animate-spin text-[var(--color-primary)]" />
                </div>
            )}
        </div>
    );
}