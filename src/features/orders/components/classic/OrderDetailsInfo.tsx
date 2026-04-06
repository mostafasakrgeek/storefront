'use client';

import { CircleAlert, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { OrderDetailsAddress, OrderDetailsHeader, OrderDetailsPayment } from '../../types';
import { OrderStatusBadge } from './OrderStatusBadge';
import Image from 'next/image';

type OrderDetailsInfoProps = {
  header: OrderDetailsHeader;
  shippingAddress: OrderDetailsAddress;
  payment: OrderDetailsPayment;
};

export function OrderDetailsInfo({ header, shippingAddress, payment }: OrderDetailsInfoProps) {
  return (
    <div className="lg:col-span-2 rounded border border-border bg-background">
      <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <h1 className="text-[24px] font-semibold text-foreground">Order Details</h1>
          <p className="mt-1 text-sm text-muted-foreground">Track and manage your order</p>
        </div>
        <div className="shrink-0">
          <OrderStatusBadge status={header.status} />
        </div>
      </div>

      <div>
        <h3 className="bg-muted px-6 py-2 text-sm font-semibold">Order Information</h3>
        <div className="grid grid-cols-1 gap-6 p-6 text-sm sm:grid-cols-2">
          <div>
            <p className="mb-1 text-primary/80 text-[12px]">Order Number</p>
            <p className="font-medium text-primary">{header.orderNumber}</p>
          </div>
          <div>
            <p className="mb-1 text-primary/80 text-[12px]">Placed at</p>
            <p className="font-medium text-primary">{header.placedAt}</p>
          </div>
          <div>
            <p className="mb-1 text-primary/80 text-[12px]">Delivered On</p>
            <p className="font-medium text-primary">{header.deliveredOn}</p>
          </div>
          <div>
            <p className="mb-1 text-primary/80 text-[12px]">Tracking Number</p>
            <p className="font-medium text-primary">{header.trackingNumber}</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="bg-muted px-6 py-2 text-sm font-semibold">Shipping Address</h3>
        <div className="flex gap-3 p-6">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-primary">{shippingAddress.type}</span>
              <Badge variant="secondary" className="text-[9px] font-normal">
                {shippingAddress.type}
              </Badge>
            </div>
            <p className="text-sm leading-relaxed text-primary">{shippingAddress.street}</p>
            <div className="flex items-center gap-2 text-sm text-primary/70">
              <span>{shippingAddress.phone}</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="bg-muted px-6 py-2 text-sm font-semibold">Payment Method</h3>
        <div className="flex items-start gap-3 p-6">
          <Image
            src="/images/COD.svg"
            alt={'Method'}
            width={32}
            height={32}
            className="object-contain"
          />
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-medium text-primary">{payment.method}</p>
            {payment.extraFeesNote ? (
              <p className="flex items-center gap-1 text-xs text-primary/70">
                <CircleAlert size={12} />
                {payment.extraFeesNote}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
