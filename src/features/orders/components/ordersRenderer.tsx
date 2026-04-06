'use client';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import Orders from './classic/Orders';

function OrdersRenderer() {
  const { config } = useMerchantConfig();
  const { themeId } = config;

  const OrdersThemes = {
    classic: Orders,
    minimal: Orders,
    modern: Orders,
    bold: Orders,
    elegant: Orders,
  };

  const SelectedOrdersTheme = OrdersThemes[themeId as keyof typeof OrdersThemes];

  if (!SelectedOrdersTheme) {
    return null;
  }

  return <SelectedOrdersTheme />;
}

export default OrdersRenderer;
