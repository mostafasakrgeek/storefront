'use client';

import { useState, useCallback } from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';
import { toast } from 'sonner';

type WishlistButtonProps = {
  isWishlisted: boolean;
  productId: number;
  label?: string;
  wrapperClassName?: string;
  size?: number;
  className?: string;
};

export function WishlistButton({
  isWishlisted,
  productId,
  label,
  wrapperClassName,
  size = 24,
  className,
}: WishlistButtonProps) {
  const [isActive, setIsActive] = useState(isWishlisted);

  const { addToWishlist, confirmDeleteItem } = useWishlist();

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();

      try {
        if (isActive) {
          await confirmDeleteItem(productId);
          setIsActive(false);
        } else {
          await addToWishlist({ productId });
          setIsActive(true);
        }
      } catch (error) {}
    },
    [isActive, productId, addToWishlist, confirmDeleteItem]
  );

  const baseClass = 'flex h-8 w-8 items-center justify-center';
  const buttonClass = wrapperClassName ?? baseClass;

  const textlabel = isActive ? 'Remove from wishlist' : 'Add to wishlist';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${buttonClass} cursor-pointer ${isActive ? 'text-red-600' : 'text-primary'} ${className}`}
      aria-label={textlabel}
      title={textlabel}
    >
      <Heart size={size} fill={`${isActive ? '#EB001B' : 'transparent'}`} />
      {label}
    </button>
  );
}
