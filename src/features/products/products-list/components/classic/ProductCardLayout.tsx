import type { Product } from "../../types";
import { ProductImage } from "./card/ProductImage";
import { ProductRating } from "./card/ProductRating";
import { ProductTitle } from "./card/ProductTitle";
import { ProductPrice } from "./card/ProductPrice";
import { ProductActions } from "./card/ProductActions";

export type ProductCardLayoutProps = {
  product: Product;
  onBuyNow?: () => void;
  onAddToCart?: () => void;
  onToggleWishlist?: () => void;
  isWishlisted?: boolean;
  excludeTagNames?: string[]; // Tag names to exclude from display
  loading?: boolean;
  buyLoading?: boolean;
};

export function ProductCardLayout({
  product,
  onBuyNow,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  excludeTagNames,
  loading,
  buyLoading,
}: ProductCardLayoutProps) {
  // Determine if product is out of stock
  const quantity = product.quantity ?? 0;
  const isOutOfStock = quantity === 0;

  return (
    <div className="group relative flex h-full flex-col rounded-lg border border-gray-100 bg-white p-3 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
      {/* Image slot */}
      <div className="min-h-[100px]">
        <ProductImage
          product={product}
          isWishlisted={isWishlisted}
          onToggleWishlist={onToggleWishlist}
          excludeTagNames={excludeTagNames}
        />
      </div>

      {/* Content slot */}
      <div className="mt-3 flex flex-col gap-2 min-h-[90px]">
        <ProductRating
          rating={product.rating ?? 0}
          reviewCount={product.review_count ?? 0}
        />

        <ProductTitle title={product.name || ""} />

        <ProductPrice
          product={product}
          isOutOfStock={isOutOfStock}
        />
      </div>

      {/* Actions always at bottom */}
      <div className="mt-auto pt-4">
        <ProductActions
          onBuyNow={onBuyNow}
          onAddToCart={onAddToCart}
          stockStatus={isOutOfStock ? "outOfStock" : undefined}
          loading={loading}
          buyLoading={buyLoading}
        />
      </div>
    </div>
  );
}