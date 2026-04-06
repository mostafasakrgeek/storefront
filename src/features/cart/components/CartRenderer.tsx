'use client';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';
import Cart from './classic/Cart';
import { useCart } from '../hooks/useCart';
import { AuthGuard } from '@/components/ui/AuthGuard';

function CartRenderer() {
  const { items, subtotal, itemsCount } = useCart();
  const { config } = useMerchantConfig();
  const { themeId } = config;

  const CartThemes = {
    classic: Cart,
    minimal: Cart,
    modern: Cart,
    bold: Cart,
    elegant: Cart,
  };

  const SelectedCartTheme = CartThemes[themeId as keyof typeof CartThemes];

  if (!SelectedCartTheme) {
    return null;
  }

  const cartSummaryItems = [
    { label: 'Subtotal', value: subtotal ?? 0 },
    // You can extend this with shipping, tax, etc. when backend supports it
  ];

  return (
    <AuthGuard>
      <SelectedCartTheme
        cartItems={items}
        cartSummaryItems={cartSummaryItems}
        totalAmount={subtotal}
        itemsCount={itemsCount}
      />
    </AuthGuard>
  );
}

export default CartRenderer;
