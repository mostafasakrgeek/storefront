import type { Product } from '@/features/products/product-details/types';
import {
  filterSpecialTags,
  getTagBgColor,
  normalizeTagName,
} from '@/features/products/utils/tagUtils';

interface ProductInfoProps {
  showTags?: boolean;
  productData?: Product;
  variantName?: string;
}

function ProductInfo({ showTags = true, productData, variantName }: ProductInfoProps) {
  if (!productData) return null;

  // Get New Arrival tag from special tags filter
  const tags = productData.tags || [];
  const { newArrival } = filterSpecialTags(tags);

  const FullName = productData.name || variantName;

  return (
    <div className="flex flex-col ">
      {/* Brand and Tag Row */}
      <div className="flex items-center gap-2 pb-5">
        {productData.brand && (
          <h3 className="text-[16px] font-bold underline">{productData.brand}</h3>
        )}
        {showTags && newArrival && (
          <span
            className="text-xs font-semibold text-white px-3 py-1 rounded w-fit"
            style={{ backgroundColor: getTagBgColor(normalizeTagName(newArrival.name)) }}
          >
            {normalizeTagName(newArrival.name)}
          </span>
        )}
      </div>
      {/* Product Name */}
      <h2 className="text-[20px]">{FullName}</h2>
      {/* Description */}
      <p className="text-[14px] text-[var(--color-textGray)] line-clamp-1">
        {productData.description}
      </p>
    </div>
  );
}

export default ProductInfo;
