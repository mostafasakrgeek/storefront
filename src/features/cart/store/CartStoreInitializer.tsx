'use client';

import React, { useEffect } from 'react';
import { useCartStore } from './cartStore';
import { CartResponseData } from '../types/cart';

type CartStoreInitializerProps = {
  initialCart: CartResponseData | null;
  children: React.ReactNode;
};

export function CartStoreInitializer({ initialCart, children }: CartStoreInitializerProps) {
  const setCart = useCartStore((state) => state.setCart);

  useEffect(() => {
    if (initialCart) {
      setCart(initialCart);
    }
  }, [initialCart, setCart]);

  return <>{children}</>;
}

