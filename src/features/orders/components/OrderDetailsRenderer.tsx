'use client';

import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import ClassicOrderDetails from './classic/OrderDetails';

type OrderDetailsRendererProps = {
  params?: { id?: string };
};

export default function OrderDetailsRenderer({ params }: OrderDetailsRendererProps) {
  const { config } = useMerchantConfig();
  const { themeId } = config;

  const OrderDetailsThemes = {
    classic: ClassicOrderDetails,
    minimal: ClassicOrderDetails,
    modern: ClassicOrderDetails,
    bold: ClassicOrderDetails,
    elegant: ClassicOrderDetails,
  };

  const SelectedOrderDetails = OrderDetailsThemes[themeId as keyof typeof OrderDetailsThemes];

  if (!SelectedOrderDetails) {
    return null;
  }

  return <SelectedOrderDetails params={params} />;
}
