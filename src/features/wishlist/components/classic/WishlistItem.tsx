'use client';

import Image from 'next/image';
import { WishlistItemProps } from '../../types/WishlistItem';
import { formatPrice } from '@/shared/utils/formatPrice';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';
import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { useCartStore } from '@/features/cart/store/cartStore';
import NotificationIcon from '@/assets/Notification.svg';
import { toast } from 'sonner';

/**
 * WishlistItem displays a single cart product, allowing quantity adjustment,
 * wishlist toggling, and deletion. It emphasizes accessibility and clean code.
 */
export default function WishlistItem({ item }: WishlistItemProps) {
  const { handleConfirmDelete, isDeleting } = useWishlist(item);
  const addToCartStore = useCartStore((state) => state.addToCart);

  const price = item?.product?.price;
  const discount_price = item?.product?.discount_price;
  const quantity = item?.product?.quantity;
  const min_quantity = Number(item.product.min_qty);

  const handleNotifyClick = () => {
    toast.info('This feature will be implemented soon');
  };

  return (
    <>
      <div
        className={`w-full pt-6 flex flex-col md:flex-row gap-5 transition-all duration-300 ease-in-out`}
        aria-live="polite" // Announce changes dynamically for screen readers.
        role="group"
        aria-label={`Wishlist item: ${item?.product?.name}`}
      >
        {/* Product Image */}
        <Link
          href={`/products/${item?.product?.slug}`}
          className="shrink-0 w-full aspect-square md:w-40 h-40 rounded border overflow-hidden flex items-center justify-center p-4"
        >
          <Image
            src={item?.product?.thumbnail?.original_url || item?.product?.thumbnail_url}
            alt={item?.product?.name || 'Product image'}
            width={60}
            height={60}
            className="object-contain w-full h-full"
            priority={true}
          />
        </Link>

        {/* Product Info Section */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            {/* Product name, with truncation and accessible tooltip */}
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex flex-col items-start">
                <Link href={`/products/${item?.product?.slug}`}>
                  <h4
                    className="font-medium text-lg lg:text-xl lg:max-w-[30ch] lg:truncate"
                    title={item?.product?.name || ''}
                    aria-label={item?.product?.name || ''}
                  >
                    {item?.product?.name || ''}
                  </h4>
                </Link>
                {/* {item?.variant?.variant && (
                  <div>
                    <span className="text-base text-primary/80">{item?.variant?.variant}</span>
                  </div>
                )} */}
              </div>
              {quantity <= min_quantity && quantity !== 0 && (
                <span className="text-sm text-gray-400 whitespace-nowrap sm:mb-0 mb-2 leading-7 font-normal">
                  Only <span className="text-red-500 font-medium">{quantity} items</span> left in
                  stock
                </span>
              )}
              {quantity === 0 && (
                <span className="inline-block bg-[#929FA5] rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Price Section */}
            <div className="flex flex-col items-start mt-1">
              <span
                className="font-bold text-base"
                aria-label={`Price: ${formatPrice(discount_price ? discount_price : price, 'EGP')}`}
              >
                {formatPrice(discount_price ? discount_price : price, 'EGP')}
              </span>
              {discount_price !== null && discount_price > 0 && (
                <span
                  className="text-primary/30 line-through text-sm"
                  aria-label={`Original price: ${formatPrice(price, 'EGP')}`}
                >
                  {formatPrice(price, 'EGP')}
                </span>
              )}
            </div>
          </div>

          {/* Actions: Add To Cart and Delete */}
          <div className="w-full flex justify-between items-center gap-2 md:gap-3">
            {/* Add To Cart Button */}
            {quantity !== 0 && (
              <Button
                onClick={() => addToCartStore(item?.product?.id, item?.product?.default_variant_id)}
                type="button"
                className="h-12 w-48 lg:w-64"
              >
                <ShoppingCart size={16} />
                ADD TO CART
              </Button>
            )}

            {quantity === 0 && (
              <Button
                variant="outline"
                className="h-12 w-48 lg:w-64 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                onClick={handleNotifyClick}
              >
                <Image src={NotificationIcon} alt="Notify Me" width={20} height={20} />
                NOTIFY ME
              </Button>
            )}

            {/* Delete Button */}
            <button
              onClick={handleConfirmDelete}
              className="flex items-center gap-1.5 text-red-500 leading-normal font-bold tracking-wide uppercase transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              aria-label={`Remove ${item?.product?.name || ''} from cart`}
              type="button"
            >
              <Trash2 size={16} />
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
