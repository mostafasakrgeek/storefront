'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { OrderSuccess } from '@/features/checkout/components/Classic/OrderSuccess';
import { useOrderSuccessStore } from '@/features/checkout/store/orderSuccessStore';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import CheckoutSuccessSkeleton from './Classic/CheckoutSuccessSkeleton';

export default function CheckoutSuccessRenderer() {
  const router = useRouter();
  const { config } = useMerchantConfig();
  const { themeId } = config;
  const snapshot = useOrderSuccessStore((s) => s.snapshot);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void Promise.resolve(useOrderSuccessStore.persist.rehydrate()).finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!snapshot) {
      router.replace('/');
    }
  }, [hydrated, snapshot, router]);

  if (!hydrated || !snapshot) {
    return <CheckoutSuccessSkeleton />;
  }

  const CheckoutSuccessThemes = {
    classic: OrderSuccess,
    minimal: OrderSuccess,
    modern: OrderSuccess,
    bold: OrderSuccess,
    elegant: OrderSuccess,
  };

  const SelectedSuccess = CheckoutSuccessThemes[themeId as keyof typeof CheckoutSuccessThemes];

  if (!SelectedSuccess) return null;

  return <SelectedSuccess data={snapshot} />;
}
