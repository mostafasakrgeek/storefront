'use client';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import Wishlist from './classic/Wishlist';
import { useWishlist } from '../hooks/useWishlist';
import { AuthGuard } from '@/components/ui/AuthGuard';

function WishlistRenderer() {
  const { items, itemsCount } = useWishlist();
  const { config } = useMerchantConfig();
  const { themeId } = config;

  const WishlistThemes = {
    classic: Wishlist,
    minimal: Wishlist,
    modern: Wishlist,
    bold: Wishlist,
    elegant: Wishlist,
  };

  const SelectedWishlistTheme = WishlistThemes[themeId as keyof typeof WishlistThemes];

  if (!SelectedWishlistTheme) {
    return null;
  }

  return (
    <AuthGuard>
      <SelectedWishlistTheme wishlistItems={items} itemsCount={itemsCount} />
    </AuthGuard>
  );
}

export default WishlistRenderer;
