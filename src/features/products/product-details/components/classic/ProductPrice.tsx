import { formatPrice, getDiscountPercent, formatNumber } from '@/shared/utils/formatPrice';

interface ProductPriceProps {
  price: number;
  discountPrice?: number;
  isDiscounted?: boolean;
  quantity: number;
  currency?: string;
  minQuantity?: number | null;
}

function ProductPrice({
  price,
  discountPrice,
  isDiscounted,
  quantity,
  minQuantity,
  currency = 'EGP',
}: ProductPriceProps) {
  // Use discount price if product is discounted
  const displayPrice = isDiscounted && discountPrice ? discountPrice : price;
  const originalPrice = isDiscounted && discountPrice ? price : undefined;

  const discountPercent = getDiscountPercent(displayPrice, originalPrice);
  const hasDiscount = discountPercent > 0;

  const isLowStock = minQuantity ? quantity <= minQuantity && quantity > 0 : false;

  return (
    <div className="flex flex-col gap-3">
      {/* Prices Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
        {/* LEFT: Prices */}
        <div className="flex items-center gap-2">
          {/* Current Price */}
          <span className="text-[18px] font-bold text-[var(--color-text-black)]">
            {formatPrice(displayPrice, currency)}
          </span>

          {/* Original Price */}
          {hasDiscount && originalPrice && (
            <span className="flex items-center gap-1 text-[14px]">
              <span className="line-through text-gray-400">{currency}</span>

              <span className="line-through text-gray-400">{formatNumber(originalPrice)}</span>

              <span className="ml-1 rounded-md bg-[#D2FBD0] px-2 py-[2px] text-[11px] text-[var(--color-success)] font-semibold">
                {discountPercent}% off
              </span>
            </span>
          )}
        </div>

        {/* RIGHT: Stock Status */}
        {isLowStock && (
          <span className="text-[14px] " style={{ color: '#929FA5' }}>
            Only <span className="text-[#9E1B1BCC]">{quantity}</span> item{quantity > 1 ? 's' : ''}{' '}
            left in stock
          </span>
        )}
      </div>
    </div>
  );
}

export default ProductPrice;
