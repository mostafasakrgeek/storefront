'use client';

import React, { useState } from 'react';
import type { Product, GalleryImage } from '@/features/products/product-details/types';
import { useProductVariants } from '@/features/products/product-details/hooks/useProductVariants';
import { useCart } from '@/features/cart/hooks/useCart';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';
import { getDiscountPercent } from '@/shared/utils/formatPrice';
import ProductInfo from './ProductInfo';
import { ProductRating } from './ProductRating';
import ProductAttributeSelector from './ProductAttributeSelector';
import ProductPrice from './ProductPrice';
import ProductActions from './ProductActions';
import Images from './images';
import ProductBlocks from './ProductPolicy';
import ProductSpecsDetails from './ProductSpecsDetails';
import BottomStickyBar from './BottomActionBar';
import SizeGuideDialog from './Dialogs/SizeGuideDialog';

interface ProductDetailsPageProps {
  productData: Product;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({ productData }) => {
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const {
    selectedOptions,
    currentPrice,
    currentVariantStock,
    availableOptionsMap,
    handleOptionChange,
    matchedVariation,
    selectionComplete,
  } = useProductVariants(productData ?? null);

  const { addToCart, loading: addToCartLoading } = useCart();
  const { buyNow, isLoading: buyNowLoading } = useCheckout();

  // Build gallery: thumbnail first then other gallery images
  const buildGalleryWithThumbnail = () => {
    const galleryImages: Array<GalleryImage> = [];

    // Always add thumbnail as first image (main display image)
    if (productData?.is_variant && matchedVariation?.thumbnail) {
      // For variant products, use matched variant thumbnail
      galleryImages.push(matchedVariation.thumbnail as GalleryImage);
    } else if (productData?.thumbnail) {
      // For standalone products, use product thumbnail
      galleryImages.push(productData.thumbnail as GalleryImage);
    }

    // Add remaining gallery images
    if (
      productData?.is_variant &&
      matchedVariation?.gallery &&
      matchedVariation.gallery.length > 0
    ) {
      galleryImages.push(...matchedVariation.gallery);
    } else if (!productData?.is_variant && productData?.gallery && productData.gallery.length > 0) {
      galleryImages.push(...productData.gallery);
    }

    // If we have gallery images, return them; otherwise fall back to product gallery
    return galleryImages.length > 0 ? galleryImages : productData?.gallery || [];
  };

  const gallery = buildGalleryWithThumbnail();

  const tags = productData?.tags || [];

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

  const handleBuyNow = async () => {
    if (!productData) return;
    await buyNow({
      productId: productData.id,
      variantId: selectedVariantId,
      requireVariant: !!productData.is_variant,
    });
  };

  React.useEffect(() => {
    let isProductInfoScrolledPast = false;
    let isFooterVisible = false;

    const updateVisibility = () => {
      setShowStickyBar(isProductInfoScrolledPast && !isFooterVisible);
    };

    const productObserver = new IntersectionObserver(
      ([entry]) => {
        isProductInfoScrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        updateVisibility();
      },
      { threshold: 0, rootMargin: '0px' }
    );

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

  const price = currentPrice;
  const originalPrice = productData?.discount_price ?? productData?.price;
  const images = productData?.gallery?.map((img) => img.original_url) || [];

  // get the sku for variants to display in the product name
  const variantSku = productData?.is_variant ? matchedVariation?.variant?.trim() : undefined;

  const displayProductName =
    productData?.name && variantSku
      ? `${productData.name} - ${variantSku}`
      : productData?.name || '';
  const name = displayProductName;
  const discountPercent = getDiscountPercent(price, originalPrice);
  const hasDiscount = discountPercent > 0;

  return (
    <>
      <div
        className="
                    min-h-screen
                    bg-[var(--color-surface)]
                    p-2 sm:p-4 md:p-2
                    flex flex-col md:flex-col lg:grid lg:grid-cols-12 gap-4
                "
      >
        {/* LEFT: IMAGES */}
        <div className="lg:col-span-4 w-full">
          <Images gallery={gallery} tags={tags} isOutOfStock={currentVariantStock === 0} />
        </div>

        {/* CENTER: PRODUCT INFO */}
        <div
          id="product-overview-info"
          className="lg:col-span-6 w-full bg-white rounded shadow p-4 sm:p-6 flex flex-col self-start"
        >
          <div className="flex flex-col gap-3">
            <ProductInfo productData={productData} variantName={displayProductName} />
            <div className="flex items-center justify-between">
              <ProductRating
                rating={productData?.rating ?? 0}
                reviewCount={productData?.review_count ?? 0}
                textColor="var(--color-gray500)"
                size={25}
              />
              <button
                onClick={() => setShowGuide(true)}
                className="text-xs underline text-black hover:text-gray-700 cursor-pointer"
              >
                Size Guide
              </button>
            </div>
            {productData?.is_variant &&
              [...(productData?.attributes || [])]
                ?.sort((a, b) => a.sort_order - b.sort_order)
                .map((attribute) => (
                  <ProductAttributeSelector
                    key={attribute.id}
                    attribute={attribute}
                    selectedOptionId={selectedOptions[attribute.id] ?? null}
                    availableOptionIds={availableOptionsMap[attribute.id] ?? new Set()}
                    onSelect={(optionId) => handleOptionChange(attribute.id, optionId)}
                  />
                ))}
            <ProductPrice
              price={currentPrice}
              discountPrice={productData?.discount_price}
              isDiscounted={productData?.is_discounted}
              quantity={currentVariantStock}
              minQuantity={productData?.min_qty}
              currency="EGP"
            />
          </div>
          <ProductActions
            product={productData}
            matchedVariation={matchedVariation}
            selectionComplete={selectionComplete}
            currentVariantStock={currentVariantStock}
          />
        </div>

        {/* POLICY TABS */}
        <div className="lg:col-span-2 w-full">
          <ProductBlocks tabs={productData?.tabs ?? []} />
        </div>

        {/* SPECS */}
        <div className="lg:col-start-5 lg:col-span-8 w-full">
          <ProductSpecsDetails
            productId={`${productData?.id}` || '1'}
            productData={productData}
            matchedVariation={matchedVariation}
          />
        </div>
      </div>

      <BottomStickyBar
        image={images[0] || ''}
        name={name}
        price={price}
        originalPrice={originalPrice}
        currency="EGP"
        hasDiscount={hasDiscount}
        show={showStickyBar}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        addToCartDisabled={productData?.is_variant ? !selectionComplete : false}
        addToCartLoading={addToCartLoading && !buyNowLoading}
        buyNowLoading={buyNowLoading}
        isOutOfStock={currentVariantStock === 0}
      />

      {/* Size Guide Dialog */}
      {showGuide && <SizeGuideDialog onClose={() => setShowGuide(false)} />}
    </>
  );
};
