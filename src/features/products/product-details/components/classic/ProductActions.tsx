import { ShoppingCart, Share2 } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import Image from 'next/image';
import NotificationIcon from '@/assets/Notification.svg';
import React, { useState } from 'react';
import ShareProductDialog from './Dialogs/ShareProductDialog';
import { WishlistButton } from '@/shared/ui/WishlistButton';
import { useCart } from '@/features/cart/hooks/useCart';
import type { Product, ProductVariation } from '../../types';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';
import { toast } from 'sonner';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

interface ProductActionsProps {
  product: Product;
  matchedVariation: ProductVariation | null;
  selectionComplete: boolean;
  currentVariantStock: number;
}

function ProductActions({
  product,
  matchedVariation,
  selectionComplete,
  currentVariantStock,
}: ProductActionsProps) {
  // Check if out of stock:
  // - If variant is selected: check variant's quantity
  // - If no variant: check product's quantity
  const isOutOfStock = currentVariantStock === 0;
  const [shareOpen, setShareOpen] = useState(false);
  const productUrl =
    typeof window !== 'undefined' && product?.name
      ? `${window.location.origin}/product/${product.name.replace(/\s+/g, '-').toLowerCase()}`
      : '';

  // re-calculate selectedVariantId every render (after any selection/variant change)
  const selectedVariantId = matchedVariation?.id || null;
  const { addToCart, loading, handleNotifyMeClick } = useCart();
  const { buyNow, isLoading: isBuyNowLoading } = useCheckout();
  const { addToWishlist } = useWishlist();

  const handleAddToCart = async (e: React.MouseEvent) => {
    const productId = product?.id;

    await addToCart({
      productId,
      variantId: selectedVariantId,
      quantity: 1,
      requireVariant: !!product?.is_variant,
    });
  };

  const handleToggleWishlist = () => {
    const productId = product?.id;

    addToWishlist({
      productId,
    });
  };

  const handleBuyNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!product) return;

    void buyNow({
      productId: product.id,
      variantId: selectedVariantId,
      requireVariant: !!product.is_variant,
    });
  };

  const handleNotify = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleNotifyMeClick();
  };

  return (
    <>
      <ShareProductDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        productUrl={productUrl}
      />
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full mt-2">
        {/* Share + Wishlist (side by side on small/md screens) */}
        <div className="flex gap-2 mr-auto">
          <button
            className="inline-flex h-12 items-center justify-center rounded border border-gray-200 bg-[var(--color-grayBgackground)] px-3 hover:bg-gray-200 cursor-pointer"
            onClick={() => setShareOpen(true)}
          >
            <Share2 className="w-5 h-5 text-gray-700" />
          </button>
          {/* Wishlist for small/md screens - beside share button */}
          <WishlistButton
            isWishlisted={product?.is_wishlisted}
            productId={product?.id}
            wrapperClassName="lg:hidden inline-flex h-12 w-full max-w-[48px] items-center justify-center rounded border border-gray-200 bg-[var(--color-grayBgackground)] px-3 hover:bg-gray-200 cursor-pointer"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {isOutOfStock ? (
            <>
              <Button
                variant="outline"
                className="h-12 w-full sm:w-[325px] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                onClick={handleNotify}
              >
                <Image src={NotificationIcon} alt="Notify Me" width={20} height={20} />
                NOTIFY ME
              </Button>
              {/* Wishlist */}
              <WishlistButton
                isWishlisted={product?.is_wishlisted}
                productId={product?.id}
                wrapperClassName="hidden lg:inline-flex h-12 w-full max-w-[48px] items-center justify-center rounded border border-gray-200 bg-[var(--color-grayBgackground)] px-3 hover:bg-gray-200 cursor-pointer"
              />
            </>
          ) : (
            <>
              {/* Buy Now */}
              <Button
                variant="default"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded bg-black px-4 text-white text-sm hover:bg-gray-900 cursor-pointer"
                onClick={handleBuyNow}
                isLoading={isBuyNowLoading}
              >
                <ShoppingCart className="w-5 h-5" />
                BUY NOW
              </Button>

              {/* Add to Cart */}
              <Button
                variant="outline"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded border border-black bg-white px-4 text-black text-sm hover:bg-gray-100 cursor-pointer"
                onClick={handleAddToCart}
                isLoading={loading && !isBuyNowLoading}
              >
                <ShoppingCart className="w-5 h-5" />
                ADD TO CART
              </Button>

              {/* Wishlist */}
              <WishlistButton
                isWishlisted={product?.is_wishlisted}
                productId={product?.id}
                wrapperClassName="hidden lg:inline-flex h-12 w-full max-w-[48px] items-center justify-center rounded border border-gray-200 bg-[var(--color-grayBgackground)] px-3 hover:bg-gray-200 cursor-pointer"
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductActions;
