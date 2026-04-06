import { Button } from '@/shared/ui/button';
import Image from 'next/image';
import cartIcon from '@/assets/ShoppingCart.svg';
import NotificationIcon from '@/assets/Notification.svg';
import { useCart } from '@/features/cart/hooks/useCart';

type ProductActionsProps = {
  onBuyNow?: () => void;
  onAddToCart?: () => void;
  stockStatus?: string;
  loading?: boolean;
  productId?: number;
  buyLoading?: boolean;
};

export function ProductActions({
  onBuyNow,
  onAddToCart,
  stockStatus,
  // loading,
  buyLoading,
}: ProductActionsProps) {
  const isOutOfStock = stockStatus === 'outOfStock';

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onBuyNow?.();
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.();
  };

  const { handleNotifyMeClick } = useCart();

  const handleNotify = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleNotifyMeClick();
  };

  return (
    <div className="space-y-2 ">
      {isOutOfStock ? (
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="h-11 w-full text-sm font-bold  flex items-center justify-center gap-2 cursor-pointer"
            onClick={handleNotify}
          >
            <Image src={NotificationIcon} alt="Notify Me" width={20} height={20} />
            NOTIFY ME
          </Button>
        </div>
      ) : (
        <>
          <Button
            variant="default"
            className="h-10 w-full text-sm font-bold uppercase tracking-wide cursor-pointer bg-[#1A1A1A] hover:bg-black text-white"
            onClick={handleBuyNow}
            isLoading={buyLoading}
          >
            BUY NOW
          </Button>

          <Button
            variant="outline"
            className="h-10 w-full text-sm font-bold uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer border-black text-black hover:bg-gray-50"
            onClick={handleAddToCart}
            // isLoading={loading}
          >
            <Image src={cartIcon} alt="" width={18} height={18} />
            ADD TO CART
          </Button>
        </>
      )}
    </div>
  );
}
