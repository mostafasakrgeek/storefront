'use client';

import { OrderDetailsInfo } from '@/features/orders/components/classic/OrderDetailsInfo';
import { OrderDetailsSummarySidebar } from '@/features/orders/components/classic/OrderDetailsSummarySidebar';
import AppBreadcrumb from '@/shared/ui/AppBreadcrumb';

type ClassicOrderDetailsProps = {
  params?: { id?: string };
};

export default function ClassicOrderDetails({ params }: ClassicOrderDetailsProps) {
  const header = {
    orderNumber: 'ORD-2024-001',
    status: 'Confirmed',
    placedAt: '2024-02-15, 12:30 PM',
    deliveredOn: '2024-02-20',
    trackingNumber: 'TRK-548291034',
    ...(params?.id ? { orderNumber: params.id } : null),
  };

  const shippingAddress = {
    type: 'Home',
    street: '6, tarik EL Marsa, les oudayas Rabat',
    phone: '+20 1111 666 7883',
  };

  const payment = {
    method: 'Cash on Delivery',
    extraFeesNote: 'Extra fees applied',
  };

  const items = [
    {
      id: 1,
      name: 'Decorated vase with roses from Moroccan decor',
      quantity: 1,
      lineTotal: 600,
    },
    {
      id: 2,
      name: 'Flax seed oil',
      quantity: 2,
      lineTotal: 140,
    },
  ];

  const subtotal = 670;
  const shipping = 20;
  const taxes = 5;
  const codFees = 10;
  const total = subtotal + shipping + taxes + codFees;

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-12">
      <div className="mb-6">
        <AppBreadcrumb
          items={[{ title: 'My Orders', href: '/orders' }, { title: 'Order Details' }]}
        />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <OrderDetailsInfo header={header} shippingAddress={shippingAddress} payment={payment} />
        <OrderDetailsSummarySidebar
          items={items}
          subtotal={subtotal}
          shipping={shipping}
          taxes={taxes}
          codFees={codFees}
          total={total}
        />
      </div>
    </div>
  );
}
