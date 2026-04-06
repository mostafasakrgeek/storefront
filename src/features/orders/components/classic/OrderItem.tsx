import checkIcon from '@public/icons/check-icon.svg';
import Image from 'next/image';
import productImage from '@public/ProductDetailsImages/productDetails1.svg';
import { Button } from '@/shared/ui/button';
import Link from 'next/link';
import { OrderMock, OrderStatus } from '@/features/orders/types/orderItem';
import { toast } from 'sonner';

const statusUi: Record<
  OrderStatus,
  { label: string; badgeClassName: string; textClassName: string; showCheckIcon: boolean }
> = {
  confirmed: {
    label: 'Confirmed',
    badgeClassName: 'bg-green-50 border border-green-100',
    textClassName: 'text-green-700',
    showCheckIcon: true,
  },
  cancelled: {
    label: 'Cancelled',
    badgeClassName: 'bg-red-50 border border-red-100',
    textClassName: 'text-red-700',
    showCheckIcon: false,
  },
};

const handleCancelOrder = () => {
  toast.info('This feature will be implemented soon');
};

const OrderItem = ({ order }: { order: OrderMock }) => {
  const ui = statusUi[order.status];
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden font-sans">
      {/* Top Header Section */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap-reverse justify-between items-center gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-600">
          <div className="space-y-1">
            <p className="uppercase text-xs font-medium text-gray-400">Order Number</p>
            <p className="font-medium">{order.orderNumber}</p>
          </div>
          <div className="space-y-1">
            <p className="uppercase text-xs font-medium text-gray-400">Placed At</p>
            <p className="font-medium">{order.placedAt}</p>
          </div>
          <div className="space-y-1">
            <p className="uppercase text-xs font-medium text-gray-400">Total Amount</p>
            <p className="font-medium">{order.totalAmount}</p>
          </div>
          <div className="space-y-1">
            <p className="uppercase text-xs font-medium text-gray-400">Delivered On</p>
            <p className="font-medium">{order.deliveredOn ?? '-'}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-3">
          {ui.showCheckIcon && <Image alt="check icon" src={checkIcon} width={20} height={20} />}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-md ${ui.badgeClassName}`}>
            <span className={`${ui.textClassName} font-medium text-sm`}>{ui.label}</span>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 bg-white">
        <div className="flex items-center gap-4">
          <Image
            src={productImage} // Replace with your phone image
            alt="Product image"
            className="w-20 h-20 rounded-md object-contain border border-gray-100 p-1"
          />
          <div>
            <h3 className="font-medium">{order.itemsCount} items</h3>
            <p className="text-xs text-gray-500 mt-1">
              Tracking: <span className="font-medium text-primary">{order.trackingNumber}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Link href={`/orders/${order.id}`}>
            <Button className="w-32">View Details</Button>
          </Link>
          {order.status !== 'cancelled' && (
            <Button
              className="w-32 border border-[#EB001B] text-[#EB001B]"
              variant="danger"
              onClick={handleCancelOrder}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderItem;
