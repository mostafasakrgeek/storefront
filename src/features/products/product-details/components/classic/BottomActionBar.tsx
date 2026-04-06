// src/features/productDetails/components/BottomActionBar.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/shared/ui/button';
import { ShoppingCart, ChevronUp } from 'lucide-react';
import { formatPrice } from '@/shared/utils/formatPrice';
import NotificationIcon from '@/assets/Notification.svg';
import { toast } from 'sonner';

interface BottomActionBarProps {
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  currency: string;
  hasDiscount: boolean;
  show?: boolean;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  addToCartDisabled?: boolean;
  addToCartLoading?: boolean;
  buyNowLoading?: boolean;
  isOutOfStock?: boolean;
}

export default function BottomActionBar({
  image,
  name,
  price,
  originalPrice,
  currency,
  hasDiscount,
  show = false,
  onAddToCart,
  onBuyNow,
  addToCartDisabled = false,
  addToCartLoading = false,
  buyNowLoading = false,
  isOutOfStock = false,
}: BottomActionBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleNotifyClick = () => {
    toast.info('This feature will be implemented soon');
  };

  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 z-50 
        w-full bg-[var(--color-surface)]
        transition-transform duration-300 ease-in-out
        ${show ? 'translate-y-0' : 'translate-y-full'}
      `}
    >
      <div className="w-full sm:px-3">
        <div
          className="
            mx-auto
            max-w-[1042px]
            bg-white
            rounded-t-lg
            sm:rounded-t-lg
            border
            border-b-0
            border-gray-100
          
            px-3
            py-3
            sm:px-4
            sm:py-2.5
            md:px-5
            md:py-2
          "
        >
          {/* Mobile View (< sm) */}
          <div className="sm:hidden ">
            {/* Collapsed State - Button + Expand Icon */}
            {!isExpanded && (
              <div className="flex items-center gap-2">
                {isOutOfStock ? (
                  <Button
                    variant="outline"
                    className="h-11 flex-1 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                    onClick={handleNotifyClick}
                  >
                    <Image src={NotificationIcon} alt="Notify Me" width={20} height={20} />
                    NOTIFY ME
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    className="h-11 flex-1 text-sm font-semibold flex items-center justify-center gap-2"
                    onClick={onAddToCart}
                    disabled={addToCartDisabled}
                    isLoading={addToCartLoading}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    ADD TO CART
                  </Button>
                )}

                <button
                  onClick={() => setIsExpanded(true)}
                  className="h-11 px-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200 active:scale-95 flex-shrink-0"
                  aria-label="Expand details"
                >
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}

            {/* Expanded State - Full Details */}
            {isExpanded && (
              <div className="space-y-3">
                {/* Close Button */}
                <div className="flex justify-end">
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 active:scale-95"
                    aria-label="Collapse"
                  >
                    <ChevronUp className="w-5 h-5 text-gray-600 transition-transform duration-300 rotate-180" />
                  </button>
                </div>

                {/* Product Image and Info */}
                <div className="flex items-center gap-3 pb-3 border-b border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  {image && (
                    <Image
                      src={image}
                      alt={name}
                      width={50}
                      height={50}
                      className="object-cover rounded-lg flex-shrink-0"
                    />
                  )}

                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-1">
                      {name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[var(--color-text-black)]">
                        {formatPrice(price, currency)}
                      </span>
                      {hasDiscount && originalPrice && (
                        <span className="text-[var(--color-light-gray)] line-through text-sm">
                          {formatPrice(originalPrice, currency)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Buttons - Stacked */}
                <div className="space-y-2.5">
                  {isOutOfStock ? (
                    <Button
                      variant="outline"
                      className="h-11 w-full text-sm font-bold flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300 delay-100"
                      onClick={handleNotifyClick}
                    >
                      <Image src={NotificationIcon} alt="Notify Me" width={20} height={20} />
                      NOTIFY ME
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="default"
                        className="h-11 w-full text-sm font-semibold flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300 delay-100"
                        onClick={onAddToCart}
                        disabled={addToCartDisabled}
                        isLoading={addToCartLoading}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        ADD TO CART
                      </Button>

                      <Button
                        variant="outline"
                        className="h-11 w-full text-sm font-semibold border-black flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300 delay-150"
                        onClick={onBuyNow}
                        isLoading={buyNowLoading}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        BUY NOW
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Tablet and Desktop View (>= sm) */}
          <div className="hidden sm:flex sm:flex-col md:flex-row items-center sm:justify-center md:justify-between gap-2.5 md:gap-4 lg:gap-6">
            {/* LEFT SIDE */}
            <div className="flex items-center gap-2.5 md:gap-3 w-full sm:w-auto md:flex-1 sm:justify-center md:justify-start lg:justify-start">
              {image && (
                <Image
                  src={image}
                  alt={name}
                  width={40}
                  height={40}
                  className="object-cover rounded-md flex-shrink-0 md:w-[45px] md:h-[45px]"
                />
              )}
              <div className="flex flex-col min-w-0 flex-1 sm:flex-initial sm:max-w-md md:max-w-xs lg:max-w-md">
                <span className="text-xs md:text-sm lg:text-base truncate text-[var(--color-text-secondary)]">
                  {name}
                </span>

                <div className="flex items-center gap-1.5 md:gap-2 mt-0.5">
                  <span className="text-base md:text-lg lg:text-xl font-semibold text-[var(--color-text-black)]">
                    {formatPrice(price, currency)}
                  </span>

                  {hasDiscount && originalPrice && (
                    <span className="text-[var(--color-light-gray)] line-through text-xs md:text-sm">
                      {formatPrice(originalPrice, currency)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE – STACKED BUTTONS */}
            <div className="flex flex-col gap-1.5 md:gap-2 w-full sm:w-auto sm:items-center md:items-end sm:flex-shrink-0">
              {isOutOfStock ? (
                <Button
                  variant="outline"
                  className="
                    h-9 md:h-10 lg:h-11
                    w-full sm:w-[260px] md:w-[240px] lg:w-[320px]
                    text-xs md:text-sm lg:text-base
                    font-semibold
                    flex items-center justify-center gap-1.5 md:gap-2
                  "
                  onClick={handleNotifyClick}
                >
                  <Image src={NotificationIcon} alt="Notify Me" width={20} height={20} />
                  NOTIFY ME
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="
                      h-9 md:h-10 lg:h-11
                      w-full sm:w-[260px] md:w-[240px] lg:w-[320px]
                      text-xs md:text-sm lg:text-base
                      font-semibold
                      border-black
                      flex items-center justify-center gap-1.5 md:gap-2
                    "
                    onClick={onAddToCart}
                    disabled={addToCartDisabled}
                    isLoading={addToCartLoading}
                  >
                    <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5" />
                    ADD TO CART
                  </Button>

                  <Button
                    variant="default"
                    className="
                      h-9 md:h-10 lg:h-11
                      w-full sm:w-[260px] md:w-[240px] lg:w-[320px]
                      text-xs md:text-sm lg:text-base
                      font-semibold
                      flex items-center justify-center gap-1.5 md:gap-2
                    "
                    onClick={onBuyNow}
                    isLoading={buyNowLoading}
                  >
                    <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5" />
                    BUY NOW
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
