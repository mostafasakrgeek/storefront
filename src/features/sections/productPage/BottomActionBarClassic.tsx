// src/features/sections/productPage/BottomActionBarClassic.tsx

import React, { useEffect } from 'react';
import type { SectionConfig } from '@/shared/config/sectionsTypes';
import { getDiscountPercent } from '@/shared/utils/formatPrice';
import { useCart } from '@/features/cart/hooks/useCart';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';
import { useProductVariants } from '@/features/products/product-details/hooks/useProductVariants';
import BottomActionBar from '@/features/products/product-details/components/classic/BottomActionBar';
import { Product } from '@/features/products/product-details/types';

export type BottomActionBarClassicProps = {
  config: SectionConfig;
  productData?: Product;
};

export const BottomActionBarClassic: React.FC<BottomActionBarClassicProps> = ({
  config,
  productData,
}) => {
  const [showStickyBar, setShowStickyBar] = React.useState(false);

  // Use product variants hook to get real-time variant data
  const { currentPrice, matchedVariation, selectionComplete } = useProductVariants(
    productData || null
  );

  const { addToCart, loading: addToCartLoading } = useCart();
  const { buyNow, isLoading: buyNowLoading } = useCheckout();

  const selectedVariantId = matchedVariation?.id ?? null;

  const handleAddToCart = async () => {
    if (!productData) return;

    await addToCart({
      productId: productData.id,
      variantId: selectedVariantId,
      quantity: 1,
      requireVariant: !!productData.is_variant,
    });
  };

  const handleBuyNow = () => {
    if (!productData) return;

    buyNow({
      productId: productData.id,
      variantId: selectedVariantId,
      requireVariant: !!productData.is_variant,
    });
  };

  useEffect(() => {
    let isProductInfoScrolledPast = false;
    let isFooterVisible = false;

    const updateVisibility = () => {
      // Show only if product info is past AND footer is NOT visible
      setShowStickyBar(isProductInfoScrolledPast && !isFooterVisible);
    };

    // Observer for Product Info (Standard detection)
    const productObserver = new IntersectionObserver(
      ([entry]) => {
        // Check if product info is scrolled past (top is above viewport and not intersecting)
        isProductInfoScrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        updateVisibility();
      },
      { threshold: 0, rootMargin: '0px' }
    );

    // Observer for Footer (Delayed detection)
    // rootMargin bottom -100px means footer must be 100px INTO the viewport to trigger
    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        isFooterVisible = entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0, rootMargin: '0px 0px -100px 0px' }
    );

    const productInfoTarget = document.getElementById('product-overview-info');
    const footerTarget = document.getElementById('storefront-footer');

    if (productInfoTarget) productObserver.observe(productInfoTarget);
    if (footerTarget) footerObserver.observe(footerTarget);

    return () => {
      if (productInfoTarget) productObserver.unobserve(productInfoTarget);
      if (footerTarget) footerObserver.unobserve(footerTarget);
    };
  }, []);

  if (!config.enabled) return null;

  // Use variant-aware current price instead of static basePrice
  const price = currentPrice;
  const originalPrice = productData?.discount_price ?? productData?.price;
  const currency = 'EGP'; // Default currency
  const images = productData?.thumbnail?.thumb_url || productData?.thumbnail?.original_url || '';
  const name = productData?.name || '';

  const discountPercent = getDiscountPercent(price, originalPrice);
  const hasDiscount = discountPercent > 0;

  return (
    <BottomActionBar
      image={images || ''}
      name={name}
      price={price}
      originalPrice={originalPrice}
      currency={currency}
      hasDiscount={hasDiscount}
      show={showStickyBar}
      onAddToCart={handleAddToCart}
      onBuyNow={handleBuyNow}
      addToCartDisabled={productData?.is_variant ? !selectionComplete : false}
      addToCartLoading={addToCartLoading && !buyNowLoading}
      buyNowLoading={buyNowLoading}
    />
  );
};
