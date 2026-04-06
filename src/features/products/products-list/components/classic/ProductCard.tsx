import { useThemeContext } from "@/features/theme/ThemeProvider";
import { ProductCardLayout, type ProductCardLayoutProps } from "./ProductCardLayout";
import { LinkWithLoading } from "@/shared/ui/LinkWithLoading";
import { productCardRegistry } from "@/features/products/registry/ProductCardRegistry";

export function ProductCard({
  product,
  onBuyNow,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  excludeTagNames,
  loading,
  buyLoading,
}: ProductCardLayoutProps) {
  const { themeId } = useThemeContext();
  const CardComponent = productCardRegistry[themeId] ?? ProductCardLayout;

  return (
    <LinkWithLoading
      href={`/products/${product.slug}`}
      className="relative block h-full"
    >
      <CardComponent
        product={product}
        onBuyNow={onBuyNow}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
        excludeTagNames={excludeTagNames}
        loading={loading}
        buyLoading={buyLoading}
      />
    </LinkWithLoading>
  );
}