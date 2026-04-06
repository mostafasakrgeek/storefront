import { formatPrice, getDiscountPercent } from "@/shared/utils/formatPrice"
import type { Product } from "@/features/products/products-list/types";

type ProductPriceProps = {
  product: Product;
  isOutOfStock?: boolean;
};

export function ProductPrice({
  product,
  isOutOfStock,
}: ProductPriceProps) {

  const currentPrice = Number(product.price) || 0;
  const discountAmount = product.discount_price ? Number(product.discount_price) : 0;
  const currency = "EGP"; 


  const discountPercent = getDiscountPercent(discountAmount, currentPrice);
  const hasDiscount = discountPercent > 0;

  return (
    <div className="min-h-[48px] space-y-1">
      {isOutOfStock ? (
        <div className="text-[16px] text-[var(--color-darkGray)] opacity-70 font-semibold">
          {formatPrice(currentPrice, currency)}
        </div>
      ) : (
        <>
          {discountAmount === 0 || !product.is_discounted ? (
            <div className="text-[16px] font-semibold text-[var(--color-text-black)]">
              {formatPrice(currentPrice, currency)}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="text-[16px] font-semibold text-[var(--color-text-black)]">
                {formatPrice(discountAmount, currency)}
              </div>
            </div>
          )}  

          {discountAmount > 0 && product.is_discounted && (
            <div className="flex items-center gap-1 text-[14px] font-semibold">
              <div className="flex items-center gap-1 text-[var(--color-text-black)]">
                <span className="relative inline-block">
                  {currency}
                  <span className="absolute left-0 right-0 top-1/2 h-[1px] bg-black" />
                </span>
                
                <span className="relative inline-block">
                  {currentPrice.toLocaleString()}
                  <span className="absolute left-0 right-0 top-1/2 h-[1px] bg-black" />
                </span>
              </div>

              <span className="rounded-[var(--radius-sm)] bg-[var(--color-success)] px-2 py-1 text-[11px] text-white">
                {discountPercent}% OFF
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}


