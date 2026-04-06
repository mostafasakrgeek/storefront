import { Button } from '@/shared/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

import EmptyWishlistImage from '@public/images/cart-empty.svg';

const EmptyWishlist = () => {
  return (
    <div className="mx-auto w-full h-full max-w-7xl px-4 py-6 md:px-6 flex flex-col gap-4 items-center">
      <Image src={EmptyWishlistImage} alt="cart epmpty image" width={300} height={400} />
      <h6 className="font-semibold text-xl md:text-2xl">You haven&apos;t added any products yet</h6>
      <div className="flex flex-col md:flex-row items-center gap-4 pt-4">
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
    </div>
  );
};

export default EmptyWishlist;
