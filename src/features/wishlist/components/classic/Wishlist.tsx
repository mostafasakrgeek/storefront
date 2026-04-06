import React from 'react';
import WishlistList from '@/features/wishlist/components/classic/WishlistList';
import { WishlistPageProps } from '../../types/wishlist';

/**
 * WishlistPage
 * -----------
 * Displays the entire wishlist experience, including the list of items (left/primary panel)
 * and the summary/order details (right/secondary panel). It utilizes semantic regions,
 * accessible labeling, and responsive layout for optimal UX and accessibility.
 *
 * @param wishlistItems - Array of wishlist items to display in WishlistList component
 * @param itemsCount - Number of items in the wishlist
 */
const WishlistPage: React.FC<WishlistPageProps> = ({ wishlistItems, itemsCount }) => {
  return (
    // Main layout container, defines responsive 2:1 column split on large screens.
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-6 md:py-8">
      {/* Wishlist item information panel - takes 2 columns on desktop.
          Use landmark 'region' for assistive navigation. */}
      <section aria-label="wishlistList items and information">
        <WishlistList items={wishlistItems} itemsCount={itemsCount} />
      </section>
    </div>
  );
};

export default WishlistPage;
