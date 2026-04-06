import type { ThemeId } from "@/shared/config/themeTypes";
import { Product } from "../products-list/types";
import { ProductCardLayout } from "../products-list/components/classic/ProductCardLayout";


export type ProductCardProps = {
  product: Product;
  onBuyNow?: () => void;
  onAddToCart?: () => void;
  onNotifyMe?: () => void;
  onToggleWishlist?: () => void;
  isWishlisted?: boolean;
  excludeTagNames?: string[];
  loading?: boolean;
  buyLoading?: boolean;
};

export const productCardRegistry: Record<
  ThemeId,
  React.ComponentType<ProductCardProps>
> = {
  classic: ProductCardLayout,
  modern: ProductCardLayout,
  minimal: ProductCardLayout,
  bold: ProductCardLayout,
  elegant: ProductCardLayout,
};
