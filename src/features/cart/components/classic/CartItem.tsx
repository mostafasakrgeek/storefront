'use client';

import Image from 'next/image';
import productImg from '@/assets/productImg.png';
import { CartItemProps } from '../../types/cartItem';
import { formatPrice } from '@/shared/utils/formatPrice';
import ConfirmDeleteProductDialog from './ConfirmDeleteProductDialog';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import Link from 'next/link';
import { WishlistButton } from '@/shared/ui/WishlistButton';

/**
 * CartItem displays a single cart product, allowing quantity adjustment,
 * wishlist toggling, and deletion. It emphasizes accessibility and clean code.
 */
export default function CartItem({ item, setShowSuccessDelete }: CartItemProps) {
  const {
    wishlisted,
    openDeleteConfirm,
    handleConfirmDelete,
    isDeleting,
    setShowConfirmDelete,
    showConfirmDelete,
    qty,
    incrementQty,
    decrementQty,
  } = useCart(item, setShowSuccessDelete);

  const price = item?.variant?.price || item?.product?.price;
  const discount_price = item?.variant?.discount_price || item?.product?.discount_price;
  const quantity = item?.variant?.quantity || item?.product?.quantity;
  const min_quantity = Number(item.product.min_qty);

  return (
    <>
      <div
        className={`w-full pt-6 flex flex-col md:flex-row gap-5 transition-all duration-300 ease-in-out`}
        aria-live="polite" // Announce changes dynamically for screen readers.
        role="group"
        aria-label={`Cart item: ${item?.product?.name}`}
      >
        {/* Product Image */}
        <Link
          href={`/products/${item?.product?.slug}`}
          className="shrink-0 w-full aspect-square md:w-40 h-40 rounded border overflow-hidden flex items-center justify-center p-4"
        >
          <Image
            src={item?.product?.thumbnail?.original_url ?? productImg}
            alt={item?.product?.name || 'Product image'}
            width={60}
            height={60}
            className="object-contain w-full h-full"
            priority={true}
          />
        </Link>

        {/* Product Info Section */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
          <div className="w-full flex flex-col lg:flex-row flex-wrap justify-between items-start gap-4">
            {/* Product name, with truncation and accessible tooltip */}
            <div className="flex flex-col justify-center items-start">
              <Link href={`/products/${item?.product?.slug}`}>
                <h4
                  className="font-medium text-lg lg:text-xl lg:max-w-[30ch] lg:truncate"
                  title={item?.product?.name || ''}
                  aria-label={item?.product?.name || ''}
                >
                  {item?.product?.name || ''}
                </h4>
              </Link>
              {item?.variant?.variant && (
                <div>
                  <span className="text-sm text-primary/80">{item?.variant?.variant}</span>
                </div>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="w-full lg:w-auto flex flex-row lg:flex-col items-center justify-between gap-1">
              <div
                className="flex border rounded w-35 h-11"
                role="group"
                aria-label={`Set quantity for ${item?.product?.name || ''}`}
              >
                <button
                  onClick={decrementQty}
                  className="h-11 w-11 flex items-center justify-center text-gray-800 disabled:text-gray-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Decrease quantity"
                  disabled={qty === 1}
                  type="button"
                >
                  <Minus size={16} />
                </button>

                {/* Quantity Display, visually formatted and accessible */}
                <span
                  className="h-11 w-13 flex items-center justify-center text-gray-800 font-medium text-sm text-center select-none"
                  aria-live="polite"
                  aria-atomic="true"
                  aria-label={`Quantity: ${qty}`}
                >
                  {String(qty).padStart(2, '0')}
                </span>

                <button
                  onClick={incrementQty}
                  className="h-11 w-11 flex items-center justify-center text-gray-800 disabled:text-gray-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Increase quantity"
                  disabled={quantity != null && qty >= quantity}
                  type="button"
                >
                  <Plus size={16} />
                </button>
              </div>
              {quantity <= min_quantity && (
                <span className="text-sm text-gray-400 whitespace-nowrap sm:mb-0 mb-2 leading-7 font-normal">
                  Only <span className="text-red-500 font-medium">{quantity} items</span> left in
                  stock
                </span>
              )}
            </div>
          </div>

          {/* Price Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-row lg:flex-col items-center lg:items-start gap-2 lg:gap-0 mt-1">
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
          {/* Actions: Wishlist and Delete */}
          <div className="w-full flex justify-between items-center gap-2 md:gap-3">
            {/* Wishlist Button */}
            <WishlistButton
              isWishlisted={item?.product?.is_wishlisted}
              productId={item?.product?.id}
              label={wishlisted ? 'Wishlisted' : 'Move to Wishlist'}
              className="flex items-center gap-1.5 w-auto text-xs md:text-sm leading-normal font-bold tracking-wide uppercase cursor-pointer"
              size={14}
            />

            {/* Delete Button */}
            <button
              onClick={openDeleteConfirm}
              className="flex items-center gap-1.5 text-red-500 text-xs md:text-sm leading-normal font-bold tracking-wide uppercase transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              aria-label={`Remove ${item?.product?.name || ''} from cart`}
              type="button"
            >
              {/* <Image src={trashIcon} alt='remove product' width={12.5} height={13.5} /> */}
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      </div>

      <ConfirmDeleteProductDialog
        handleConfirmDelete={handleConfirmDelete}
        isDeleting={isDeleting}
        setShowConfirmDelete={setShowConfirmDelete}
        showConfirmDelete={showConfirmDelete}
      />
    </>
  );
}
