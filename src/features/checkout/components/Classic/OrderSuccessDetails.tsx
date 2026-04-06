'use client';

import { formatPriceFixed2 } from '@/shared/utils/formatPrice';
import { OrderSuccessSnapshot } from '../../types';

type OrderSuccessDetailsProps = {
  data: OrderSuccessSnapshot;
};

export function OrderSuccessDetails({ data }: OrderSuccessDetailsProps) {
  const deliveryDisplay = [data.deliveryLabel, data.deliveryDate].filter(Boolean).join(' - ');

  return (
    <div className="lg:col-span-2 rounded border border-border bg-background">
      <div>
        <h3 className="px-6 py-2 pt-5 text-lg font-semibold">Shipping details</h3>
        <div className="space-y-2 p-6 pt-2 text-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <span className="text-primary/80">Delivery option</span>
            <span className="font-medium sm:max-w-[70%] sm:text-right">{deliveryDisplay}</span>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <span className="text-primary/80">Address</span>
            <span className="font-medium sm:max-w-[70%] sm:text-right">{data.addressLine}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="px-6 py-2 text-lg font-semibold">Payment details</h3>
        <div className="space-y-2 p-6 pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-primary/80">Payment method</span>
            <span className="font-medium text-primary">{data.paymentMethodLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-primary/80">Sub Total</span>
            <span className="font-medium text-primary">
              {formatPriceFixed2(data.subtotal, 'EGP')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-primary/80">Shipping</span>
            <span className="font-medium text-primary">
              {formatPriceFixed2(data.shipping, 'EGP')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-primary/80">Taxes</span>
            <span className="font-medium text-primary">{formatPriceFixed2(data.taxes, 'EGP')}</span>
          </div>
          <hr className="border-border" />
          <div className="flex justify-between font-semibold">
            <span className="text-primary/90 text-base">Total</span>
            <span className="font-bold text-primary/90">
              {formatPriceFixed2(data.total, 'EGP')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
