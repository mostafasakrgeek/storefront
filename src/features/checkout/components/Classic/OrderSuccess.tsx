'use client';

import Image from 'next/image';
import { OrderSuccessDetails } from './OrderSuccessDetails';
import { OrderSuccessSummary } from './OrderSuccessSummary';
import { OrderSuccessSnapshot } from '../../types';

type OrderSuccessProps = {
  data: OrderSuccessSnapshot;
};

export function OrderSuccess({ data }: OrderSuccessProps) {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-12">
      <header className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex items-center justify-center">
          <Image
            src="/images/Validated.svg"
            alt=""
            width={100}
            height={100}
            className="h-25 w-25 object-contain"
          />
        </div>
        <h1 className="text-lg font-semibold text-foreground sm:text-xl">
          Your order has been placed successfully
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Thank you. Here is the summary of your order number{' '}
          <span className="font-medium text-foreground">#{data.orderCode}</span>
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <OrderSuccessDetails data={data} />
        <OrderSuccessSummary data={data} />
      </div>
    </div>
  );
}
