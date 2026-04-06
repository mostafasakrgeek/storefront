'use client';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { WishlistListProps } from '../../types/WishlistList';
import { WishlistItemType } from '../../types/wishlist';
import WishlistItem from './WishlistItem';
import { ArrowLeft } from 'lucide-react';
import EmptyWishlist from './EmptyWishlist';

/**
 * WishlistList component displays a list of wishlist items with a header, item count, and an informational note.
 * - Utilizes semantic roles and ARIA attributes for accessibility.
 * - Provides a prominent "Continue Shopping" button.
 *
 * @param items - Array of wishlist items to render in the wishlist
 */
const WishlistList: React.FC<WishlistListProps> = ({ items, itemsCount }) => {
  return (
    <>
      {/* Main container for the wishlist information panel */}

      <div className="border rounded space-y-4" aria-label="Cart information">
        {/* Cart Header & List of Items */}
        <div className="p-4 md:p-6 space-y-4">
          {/* Wishlist title with items count, using role="heading" for accessibility */}
          <h2 className="font-medium text-lg" id="wishlist-header">
            Wishlist{' '}
            <span
              className="text-primary/50"
              aria-label={`contains ${itemsCount} item${itemsCount !== 1 ? 's' : ''}`}
            >
              ({itemsCount})
            </span>
          </h2>

          {itemsCount === 0 && <EmptyWishlist />}

          {/* List of wishlist items, using a semantic list for assistive tech */}
          {itemsCount !== 0 && (
            <ul className="space-y-6" aria-labelledby="wishlist-header" role="list">
              {items.map((item: WishlistItemType) => (
                <li key={item?.id} role="listitem" className="not-first:border-t">
                  <WishlistItem item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Continue shopping button & informational note */}
        {itemsCount !== 0 && (
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 md:p-6 border-t">
            <Link
              href="/"
              className="w-full md:w-auto"
              aria-label="Continue shopping and return to products page"
            >
              {/* Outline style, full width on mobile, accessible SVG icon */}
              <Button
                variant="outline"
                className="w-full md:w-auto flex items-center gap-2"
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
    </>
  );
};

export default WishlistList;
