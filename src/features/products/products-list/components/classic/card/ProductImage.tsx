'use client';

import Image from 'next/image';
import type { Product } from '@/features/products/products-list/types';
import { WishlistButton } from '@/shared/ui/WishlistButton';
import {
  filterExcludedTags,
  getTagBgColor,
  normalizeTagName,
} from '@/features/products/utils/tagUtils';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

type ProductImageProps = {
  product: Product;
  isWishlisted?: boolean;
  onToggleWishlist?: () => void;
  excludeTagNames?: string[];
};

function getStockStatus(product: Product) {
  const quantity = product.quantity ?? 0;
  const minimumStock = product.min_qty;

  return {
    isOutOfStock: quantity === 0,
    isLowStock: quantity > 0 && quantity <= minimumStock,
    quantity,
  };
}

function renderTagBadge(product: Product, excludeTagNames: string[]) {
  const filteredTags = filterExcludedTags(product.tags ?? [], excludeTagNames);
  const firstTag = filteredTags[0];

  if (!firstTag) return null;

  const normalizedTagName = normalizeTagName(firstTag.name);
  const bgColor = getTagBgColor(normalizedTagName);

  return (
    <span
      key={firstTag.id}
      className="rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap w-fit"
      style={{ backgroundColor: bgColor }}
    >
      {normalizedTagName}
    </span>
  );
}

export function ProductImage({
  product,
  isWishlisted,
  onToggleWishlist,
  excludeTagNames = [],
}: ProductImageProps) {
  const productImg = product.thumbnail?.original_url || '/placeholder-product.png';
  const { isOutOfStock, isLowStock, quantity } = getStockStatus(product);
  const tagBadge = renderTagBadge(product, excludeTagNames);

  return (
    <div className="relative flex items-center justify-center">
      <div className="relative h-40 w-full">
        <div className="absolute top-1 left-1 z-10 flex flex-col gap-1 items-start">
          {tagBadge}

          {isLowStock && (
            <span className="inline-block bg-[var(--color-stockColor)] rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap">
              Only {quantity} left
            </span>
          )}

          {isOutOfStock && (
            <span className="inline-block bg-[#929FA5] rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap">
              Out of Stock
            </span>
          )}
        </div>

        {/* Product Image */}
        <Image
          src={productImg as string}
          alt={product.name || 'Product'}
          fill
          sizes="200px"
          className="absolute inset-0 object-contain transition-opacity duration-500"
        />

        {/* Wishlist Button */}
        <WishlistButton
          isWishlisted={product?.is_wishlisted}
          productId={product?.id}
          wrapperClassName="absolute top-1 right-1 z-20 inline-flex h-8 w-8 items-center justify-center bg-transparent"
        />
      </div>
    </div>
  );
}
