'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { CartListProps } from '../../types/CartList';
import SuccessDeleteDialog from './SuccessDeleteDialog';
import { CartItemType } from '../../types/cart';
import CartItem from './CartItem';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import EmptyCart from './EmptyCart';

/**
 * CartList component displays a list of cart items with a header, item count, and an informational note.
 * - Utilizes semantic roles and ARIA attributes for accessibility.
 * - Provides a prominent "Continue Shopping" button.
 *
 * @param items - Array of cart items to render in the cart
 */
const CartList: React.FC<CartListProps> = ({ items }) => {
  const [showSuccessDelete, setShowSuccessDelete] = useState(false);

  const { cart } = useCart();

  return (
    <>
      {/* Main container for the cart information panel */}
      <div className="border rounded space-y-4" aria-label="Cart information">
        {/* Cart Header & List of Items */}
        <div className="p-4 md:p-6 space-y-4">
          {/* Cart title with items count, using role="heading" for accessibility */}
          <h2 className="font-medium text-lg" id="cart-header">
            Cart{' '}
            <span
              className="text-primary/50"
              aria-label={`contains ${items.length} item${items.length !== 1 ? 's' : ''}`}
            >
              ({cart?.total_quantity || 0})
            </span>
          </h2>

          {items.length === 0 && <EmptyCart />}

          {/* List of cart items, using a semantic list for assistive tech */}
          {items.length !== 0 && (
            <ul className="space-y-6" aria-labelledby="cart-header" role="list">
              {items.map((item: CartItemType) => (
                <li key={item?.id} role="listitem" className="not-first:border-t">
                  <CartItem
                    item={item}
                    setShowSuccessDelete={setShowSuccessDelete}
                    onWishlist={() => {}}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Continue shopping button & informational note */}
        {items.length !== 0 && (
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 md:p-6 border-t">
            <Link
              href="/"
              className="w-full md:w-auto"
              aria-label="Continue shopping and return to products page"
            >
              {/* Outline style, full width on mobile, accessible SVG icon */}
              <Button
                variant="outline"
                className="w-full md:w-auto flex items-center gap-2 uppercase"
                aria-label="Continue shopping"
              >
                <ArrowLeft size={20} />
                <span>Continue shopping</span>
              </Button>
            </Link>

            {/* Informational note about cart reservation policy */}
            <p className="text-sm text-justify" id="cart-info-note">
              Placing a product in the cart or wishlist does not reserve the product or its price.{' '}
              <br /> We only reserve the product once order is confirmed
            </p>
          </div>
        )}
      </div>

      <SuccessDeleteDialog
        setShowSuccessDelete={setShowSuccessDelete}
        showSuccessDelete={showSuccessDelete}
      />
    </>
  );
};

export default CartList;
