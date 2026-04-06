'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import useCheckoutStore from '@/features/checkout/store/checkoutStore';
import { useOrderSuccessStore } from '@/features/checkout/store/orderSuccessStore';
import { submitCheckout } from '@/features/checkout/api/submitCheckout';
import { fetchCheckoutData } from '@/features/checkout/api/fetchCheckoutData';
import { CheckoutBody, SubmitCheckoutResult } from '../types';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/features/cart/store/cartStore';
import { mapOrderLinesToSummaryItems } from '../utils/helpers';

export function useOrderSummary() {
  const items = useCheckoutStore((s) => s.items);
  const deliveryOptions = useCheckoutStore((s) => s.deliveryOptions);
  const addresses = useCheckoutStore((s) => s.addresses);
  const payments = useCheckoutStore((s) => s.payments);
  const selectedDelivery = useCheckoutStore((s) => s.selectedDelivery);
  const selectedAddress = useCheckoutStore((s) => s.selectedAddress);
  const selectedPayment = useCheckoutStore((s) => s.selectedPayment);
  const setupCheckoutData = useCheckoutStore((s) => s.setupCheckoutData);
  const taxes = useCheckoutStore((s) => s.taxes);
  const setCart = useCartStore((s) => s.setCart);
  const setOrderSnapshot = useOrderSuccessStore((s) => s.setSnapshot);
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((acc, it) => acc + it.price * it.qty, 0);
  const shipping = (selectedDelivery?.price ?? 0) + (selectedAddress?.shippingSurcharge ?? 0);
  const codFees = selectedPayment?.transactionFee ?? 0;

  const total = Math.round((subtotal + shipping + taxes + codFees) * 100) / 100;
  const itemCount = items.reduce((a, i) => a + i.qty, 0);

  async function handleProceed() {
    const missing: string[] = [];

    if (!selectedDelivery) missing.push('Delivery option');
    if (!selectedAddress) missing.push('Address');
    if (!selectedPayment) missing.push('Payment method');

    if (missing.length > 0) {
      toast.error(`Please select: ${missing.join(', ')}`);
      return;
    }

    if (!selectedDelivery || !selectedAddress || !selectedPayment) return;

    const payload: CheckoutBody = {
      address_id: selectedAddress.id,
      delivery_option_id: selectedDelivery.id,
      payment_method: selectedPayment.id,
      client_totals: {
        subtotal: Math.round(subtotal * 100) / 100,
        shipping_fee: Math.round(shipping * 100) / 100,
        tax_total: Math.round(taxes * 100) / 100,
        cod_fee: Math.round(codFees * 100) / 100,
        total: Math.round(total * 100) / 100,
      },
    };

    setLoading(true);

    try {
      const result: SubmitCheckoutResult = await submitCheckout(payload);

      if (result.success) {
        const d = result.data.data;
        const deliveryMeta = deliveryOptions.find((o) => o.id === selectedDelivery.id);
        const addressRow = addresses.find((a) => a.id === selectedAddress.id);
        const paymentRow = payments.find((p) => p.id === selectedPayment.id);

        setOrderSnapshot({
          orderId: d.order_id,
          orderCode: d.order_code,
          deliveryLabel: deliveryMeta?.label ?? d.delivery_option.label,
          deliveryDate: deliveryMeta?.date,
          addressLine: addressRow?.addressLine ?? '',
          paymentMethodLabel: paymentRow?.type ?? d.payment_method,
          subtotal: d.totals.subtotal,
          shipping: d.fees.shippingFee,
          taxes: d.fees.taxTotal,
          codFees: d.fees.codFee,
          total: d.totals.total,
          items: mapOrderLinesToSummaryItems(d.items, items),
        });

        toast.success('Order placed successfully');
        setCart(null);
        router.replace('/checkout/success');
        return;
      }

      if (result.status === 409) {
        const checkoutData = await fetchCheckoutData();
        setupCheckoutData(checkoutData);
        toast.error(result.error || 'Checkout totals changed. Please review and try again.');
        return;
      }

      toast.error(result.error || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  }

  return {
    items,
    subtotal,
    shipping,
    taxes,
    codFees,
    total,
    itemCount,
    loading,
    handleProceed,
  };
}
