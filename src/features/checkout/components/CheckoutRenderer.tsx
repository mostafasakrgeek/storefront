'use client';

import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import { useEffect } from 'react';
import useCheckoutStore from '../store/checkoutStore';
import ClassicCheckout from './Classic/Checkout';
import { useQuery } from '@tanstack/react-query';
import { checkoutQueryOptions } from '../api/fetchCheckoutData';

function CheckoutRenderer() {
  const { config } = useMerchantConfig();
  const { themeId } = config;
  const { setupCheckoutData } = useCheckoutStore();

  const { data: checkoutData } = useQuery(checkoutQueryOptions);

  const CheckoutThemes = {
    classic: ClassicCheckout,
    minimal: ClassicCheckout,
    modern: ClassicCheckout,
    bold: ClassicCheckout,
    elegant: ClassicCheckout,
  };

  const SelectedCheckout = CheckoutThemes[themeId as keyof typeof CheckoutThemes];

  useEffect(() => {
    if (checkoutData) {
      setupCheckoutData(checkoutData);
    }
  }, [checkoutData, setupCheckoutData]);

  if (!SelectedCheckout || !checkoutData) {
    return null;
  }

  return <SelectedCheckout />;
}

export default CheckoutRenderer;
