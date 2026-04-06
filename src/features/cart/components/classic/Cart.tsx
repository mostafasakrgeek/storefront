import React from 'react';
import CartList from '@/features/cart/components/classic/CartList';
import CartSummaryCard from '@/features/cart/components/classic/CartSummaryCard';
import { CartPageProps } from '../../types/cart';

/**
 * CartPage
 * -----------
 * Displays the entire cart experience, including the list of items (left/primary panel)
 * and the summary/order details (right/secondary panel). It utilizes semantic regions,
 * accessible labeling, and responsive layout for optimal UX and accessibility.
 *
 * @param cartItems - Array of cart items to display in CartList component
 * @param cartSummaryItems - Array of items (e.g. subtotal, shipping) for summary in CartSummaryCard
 * @param total - Total order amount
 * @param itemsCount - Number of items in the cart
 */
const CartPage: React.FC<CartPageProps> = ({
  cartItems,
  cartSummaryItems,
  totalAmount,
  itemsCount,
}) => {
  return (
    // Main layout container, defines responsive 2:1 column split on large screens.
    <div
      className={`mx-auto w-full max-w-7xl px-4 py-6 md:px-6 md:py-8 grid ${itemsCount === 0 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'} gap-4 md:gap-6`}
    >
      {/* Cart item information panel - takes 2 columns on desktop.
          Use landmark 'region' for assistive navigation. */}
      <section className="col-span-1 lg:col-span-2" aria-label="Cart items and information">
        <CartList items={cartItems} />
      </section>

      {/* Order summary panel - sidebar or column (always 1 col).
          Isolated as a region for clarity/accessibility. */}
      {itemsCount !== 0 && (
        <aside className="col-span-1" aria-label="Order summary" role="complementary">
          <CartSummaryCard
            items={cartSummaryItems}
            totalAmount={totalAmount}
            itemsCount={itemsCount}
          />
        </aside>
      )}
    </div>
  );
};

export default CartPage;
