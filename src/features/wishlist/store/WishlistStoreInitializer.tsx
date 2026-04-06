'use client';

import React, { useEffect } from 'react';
import { useWishlistStore } from './wishlistStore';
import { WishlistResponseData } from '../types/wishlist';

type WishlistStoreInitializerProps = {
  initialWishlist: WishlistResponseData | null;
  children: React.ReactNode;
};

export function WishlistStoreInitializer({
  initialWishlist,
  children,
}: WishlistStoreInitializerProps) {
  const setWishlist = useWishlistStore((state) => state.setWishlist);

  useEffect(() => {
    if (initialWishlist) {
      setWishlist(initialWishlist);
    }
  }, [initialWishlist, setWishlist]);

  return <>{children}</>;
}
