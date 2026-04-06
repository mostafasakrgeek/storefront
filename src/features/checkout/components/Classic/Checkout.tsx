import CheckoutAddresses from '@/features/checkout/components/Classic/CheckoutAddreses';
import CheckoutDelivery from '@/features/checkout/components/Classic/CheckoutDelivery';
import CheckoutPayment from '@/features/checkout/components/Classic/CheckoutPayment';
import OrderSummary from '@/features/checkout/components/Classic/OrderSummary';
import { useOrderSummary } from '@/features/checkout/hooks/useOrderSummary';

export default function Checkout() {
  const { itemCount } = useOrderSummary();
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="lg:col-span-2 rounded border border-border bg-background">
          <h1 className="text-lg font-semibold py-5 px-6">Checkout ({itemCount})</h1>

          <CheckoutDelivery />
          <CheckoutAddresses />
          <CheckoutPayment />
        </div>

        {/* RIGHT */}
        <OrderSummary />
      </div>
    </div>
  );
}
