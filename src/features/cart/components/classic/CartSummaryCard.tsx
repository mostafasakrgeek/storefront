'use client';

import { Button } from '@/shared/ui/button';
import { CartSummaryCardProps } from '@/features/cart/types/CartSummaryCard';
import { useCart } from '@/features/cart/hooks/useCart';

/**
 * CartSummaryCard displays a summary of the cart totals and checkout option.
 * - Shows each cost breakdown (subtotal, shipping, taxes, etc).
 * - Shows the order total.
 * - Provides a checkout button.
 * - Accessibility and semantic HTML are prioritized.
 *
 * @param title        - Title for the summary panel.
 * @param items        - Array of cart summary breakdown (e.g. subtotal, shipping).
 * @param totalAmount        - totalAmount value (sum).
 * @param currency     - Currency symbol or label.
 * @param itemsCount   - Number of items in the cart.
 */
export default function CartSummaryCard({
  title = 'Order summary',
  items,
  totalAmount,
  currency = 'EGP',
  itemsCount,
}: CartSummaryCardProps) {
  const { proceedToCheckout, isProceedingToCheckout } = useCart();
  return (
    <div className="border rounded p-4 md:p-6 space-y-6" aria-label={title}>
      {/* Section heading */}
      <h2 className="text-lg font-medium" id="cart-summary-title">
        {title}
      </h2>

      <div className="space-y-4">
        {/* Cost breakdown list */}
        <ul className="space-y-4" aria-labelledby="cart-summary-title">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-center justify-between gap-4"
              aria-label={`${item.label}: ${currency} ${item.value.toFixed(2)}`}
              tabIndex={0}
            >
              <span className="text-primary/80 text-sm">{item.label}</span>
              <span className="text-sm" aria-label={`${item.label} amount`}>
                {currency} {item.value.toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        {/* Total line */}
        <div
          className="flex items-center justify-between gap-4 py-4 border-t"
          role="region"
          aria-labelledby="cart-summary-total"
        >
          <span className="text-sm font-medium" id="cart-summary-total">
            Total
          </span>
          <span
            className="text-sm font-bold"
            aria-label={`Total amount: ${currency} ${totalAmount.toFixed(2)}`}
          >
            {currency} {totalAmount.toFixed(2)}
          </span>
        </div>

        {/* Checkout button with accessible label */}
        {/* Using as='a' for correct semantics in Next.js */}
        <Button
          size="lg"
          className="w-full h-13"
          aria-label={`Proceed to checkout with ${itemsCount} item${itemsCount !== 1 ? 's' : ''}`}
          onClick={proceedToCheckout}
          disabled={isProceedingToCheckout}
          isLoading={isProceedingToCheckout}
        >
          PROCEED TO CHECKOUT ({itemsCount} {itemsCount === 1 ? 'ITEM' : 'ITEMS'})
        </Button>
      </div>
    </div>
  );
}
