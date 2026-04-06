import OrderDetailsRenderer from '@/features/orders/components/OrderDetailsRenderer';

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  return <OrderDetailsRenderer params={params} />;
}
