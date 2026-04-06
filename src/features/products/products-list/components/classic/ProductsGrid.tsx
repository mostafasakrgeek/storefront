'use client';

import { useCart } from '@/features/cart/hooks/useCart';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

type ProductsGridProps = {
  products: Product[];
  variant?: 'small' | 'medium' | 'large';
  excludeTagNames?: string[];
};

const layoutClasses = {
  small: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:grid-rows-2',
  medium: 'grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  large: 'grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
};

export function ProductsGrid({ products, variant = 'medium', excludeTagNames }: ProductsGridProps) {
  const { addToCart, loading } = useCart();
  const { buyNowFromProduct, isLoading, processingProductId } = useCheckout();

  const handleAddToCart = (product: Product) => {
    const productId = product.id;
    const variantId = product.is_variant ? product?.default_variation_id : null;

    void addToCart({
      productId,
      variantId,
      quantity: 1,
      requireVariant: false,
    });
  };

  const handleBuyNow = (product: Product) => buyNowFromProduct(product);

  return (
    <div className={layoutClasses[variant]}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          excludeTagNames={excludeTagNames}
          onAddToCart={() => handleAddToCart(product)}
          loading={loading}
          onBuyNow={() => handleBuyNow(product)}
          buyLoading={isLoading && processingProductId === product.id}
        />
      ))}
    </div>
  );
}
