'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/shared/ui/card';
import Image from 'next/image';
import { useOrderSummary } from '../../hooks/useOrderSummary';
import { formatPriceFixed2 } from '@/shared/utils/formatPrice';

export default function OrderSummary() {
  const { items, subtotal, shipping, taxes, codFees, total, itemCount, loading, handleProceed } =
    useOrderSummary();

  return (
    <Card className="h-fit rounded py-5">
      <CardContent className="space-y-4">
        <CardTitle className="text-lg mb-4">Order Summary</CardTitle>

        <div className="space-y-3 text-sm">
          {items.map((it) => (
            <div key={it.id} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 gap-2">
                <Image
                  src={it.image ?? '/images/SummaryProduct.png'}
                  alt={it.id.toString()}
                  width={48}
                  height={48}
                  className="object-contain w-12 h-12 shrink-0 border rounded"
                />
                <div className="min-w-0">
                  <p className="font-normal wrap-break-word leading-5">{it.name}</p>
                  <p className="text-primary/80 font-normal mt-1.5">Quantity: {it.qty}</p>
                </div>
              </div>

              <p className="shrink-0 text-right whitespace-nowrap">
                {formatPriceFixed2(Number(it.price * it.qty), 'EGP')}
              </p>
            </div>
          ))}
        </div>

        <hr />

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-primary/80 font-normal">Sub Total</span>
            <span className="text-primary font-medium">{formatPriceFixed2(subtotal, 'EGP')}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-primary/80 font-normal">Shipping</span>
            <span className="text-primary font-medium">{formatPriceFixed2(shipping, 'EGP')}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-primary/80 font-normal">Taxes</span>
            <span className="text-primary font-medium">{formatPriceFixed2(taxes, 'EGP')}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-primary/80 font-normal">Cash on delivery (COD)</span>
            <span className="text-primary font-medium">{formatPriceFixed2(codFees, 'EGP')}</span>
          </div>
        </div>

        <hr />

        <div className="flex justify-between font-semibold">
          <span className="text-primary/90 font-normal">Total</span>
          <span className="text-primary/90 font-bold">{formatPriceFixed2(total, 'EGP')}</span>
        </div>

        <Button
          className="w-full py-4.5 text-primary/50 text-sm rounded-md cursor-pointer select-none mt-2"
          onClick={handleProceed}
          disabled={loading}
        >
          {loading ? 'PROCESSING...' : `PROCEED TO PAYMENT (${itemCount} ITEMS)`}
        </Button>
      </CardContent>
    </Card>
  );
}
