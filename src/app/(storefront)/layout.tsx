import React from 'react';
import { headers } from 'next/headers';
import { StorefrontShell } from '@/features/layout/StorefrontShell';
import { fetchCart } from '@/features/cart/api/fetchCart';
import { CartStoreInitializer } from '@/features/cart/store/CartStoreInitializer';
import { Toaster } from '@/components/ui/sonner';
import { WishlistStoreInitializer } from '@/features/wishlist/store/WishlistStoreInitializer';
import { fetchWishlist } from '@/features/wishlist/api/fetchWishlist';
import Cookies from 'universal-cookie';

export const dynamic = 'force-dynamic';

type StorefrontLayoutProps = {
  children: React.ReactNode;
};

export default async function StorefrontLayout({ children }: StorefrontLayoutProps) {
  const cookieStore = await new Cookies();
  const token = cookieStore.get('accessToken')?.value;
  const headersList = await headers();
  const tenantId = headersList.get('X-Tenant') ?? 'store1.yalla.online';

  let initialCart = null;
  let initialWishlist = null;

  if (token) {
    try {
      initialCart = await fetchCart(tenantId);
    } catch (error) {
      // Swallow cart errors so the storefront still renders
      console.error('Failed to fetch initial cart:', error);
    }

    try {
      initialWishlist = await fetchWishlist(tenantId);
    } catch (error) {
      // Swallow cart errors so the storefront still renders
      console.error('Failed to fetch initial wishlist:', error);
    }
  }

  return (
    <>
      <StorefrontShell>
        <CartStoreInitializer initialCart={initialCart}>
          <WishlistStoreInitializer initialWishlist={initialWishlist}>
            {children}
          </WishlistStoreInitializer>
        </CartStoreInitializer>
      </StorefrontShell>
      <Toaster position="top-right" richColors closeButton={false} />
    </>
  );
}
