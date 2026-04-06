'use client';

import Image from 'next/image';
import { toast } from 'sonner';
import { Card, CardContent, CardTitle } from '@/shared/ui/card';
import { formatPriceFixed2 } from '@/shared/utils/formatPrice';
import type { OrderDetailsLineItem } from '../../types';

type OrderDetailsSummarySidebarProps = {
  items: OrderDetailsLineItem[];
  subtotal: number;
  shipping: number;
  taxes: number;
  codFees: number;
  total: number;
};

export function OrderDetailsSummarySidebar({
  items,
  subtotal,
  shipping,
  taxes,
  codFees,
  total,
}: OrderDetailsSummarySidebarProps) {
  function handleCancelOrder() {
    toast.info('This feature will be implemented soon');
  }

  return (
    <Card className="h-fit rounded py-5">
      <CardContent className="space-y-4">
        <CardTitle className="mb-4 text-lg">Order summary</CardTitle>

        <div className="space-y-3 text-sm">
          {items.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 gap-2">
                <Image
                  src={item.image ?? '/images/SummaryProduct.png'}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded border object-contain"
                />
                <div className="min-w-0">
                  <p className="wrap-break-word font-normal leading-5 text-primary">{item.name}</p>
                  <p className="mt-1.5 font-normal text-primary/80">Quantity: {item.quantity}</p>
                </div>
              </div>
              <p className="shrink-0 whitespace-nowrap text-right font-medium text-primary">
                {formatPriceFixed2(item.lineTotal, 'EGP')}
              </p>
            </div>
          ))}
        </div>

        <hr className="border-border" />

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="font-normal text-primary/80">Sub Total</span>
            <span className="font-medium text-primary">{formatPriceFixed2(subtotal, 'EGP')}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-normal text-primary/80">Shipping</span>
            <span className="font-medium text-primary">{formatPriceFixed2(shipping, 'EGP')}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-normal text-primary/80">Taxes</span>
            <span className="font-medium text-primary">{formatPriceFixed2(taxes, 'EGP')}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-normal text-primary/80">Cash on delivery (COD) Fees</span>
            <span className="font-medium text-primary">{formatPriceFixed2(codFees, 'EGP')}</span>
          </div>
        </div>

        <hr className="border-border" />

        <div className="flex justify-between text-base font-semibold">
          <span className="font-normal text-primary/90">Total</span>
          <span className="font-bold text-primary/90">{formatPriceFixed2(total, 'EGP')}</span>
        </div>

        <button
          type="button"
          onClick={handleCancelOrder}
          className="w-full rounded-md bg-[#e30613] py-3.5 text-sm font-semibold  tracking-wide text-white transition-colors hover:bg-[#c50511] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e30613]"
        >
          Cancel Order
        </button>
      </CardContent>
    </Card>
  );
}
