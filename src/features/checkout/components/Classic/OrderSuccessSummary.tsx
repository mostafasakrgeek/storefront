import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardTitle } from '@/shared/ui/card';
import { formatPriceFixed2 } from '@/shared/utils/formatPrice';
import { OrderSuccessSnapshot } from '../../types';

type OrderSuccessSummaryProps = {
  data: OrderSuccessSnapshot;
};

export function OrderSuccessSummary({ data }: OrderSuccessSummaryProps) {
  return (
    <Card className="h-fit rounded py-5">
      <CardContent className="space-y-4">
        <CardTitle className="mb-4 text-lg">Order Summary</CardTitle>

        <div className="space-y-3 text-sm">
          {data.items.map((it) => (
            <div key={it.id} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 gap-2">
                <Image
                  src={it.image || '/images/SummaryProduct.png'}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded border object-contain"
                />
                <div className="min-w-0">
                  <p className="wrap-break-word font-normal leading-5">{it.name}</p>
                  <p className="mt-1.5 font-normal text-primary/80">Quantity: {it.qty}</p>
                </div>
              </div>
              <p className="shrink-0 whitespace-nowrap text-right font-medium text-primary">
                {formatPriceFixed2(it.lineTotal, 'EGP')}
              </p>
            </div>
          ))}
        </div>

        <hr />

        <div className="flex flex-col gap-3">
          <Link
            href="/orders"
            className="flex h-11 py-6 w-full items-center justify-center rounded-md bg-black text-sm font-semibold uppercase text-white transition-opacity hover:opacity-90"
          >
            My orders
          </Link>
          <Link
            href="/"
            className="flex h-11 py-6 w-full items-center justify-center rounded-md border border-black bg-white text-sm font-medium text-black transition-colors hover:bg-gray-50"
          >
            Continue Shopping
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
