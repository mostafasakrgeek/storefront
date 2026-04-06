import { create } from 'zustand';
import {
  Address,
  CheckoutItem,
  CheckoutResponse,
  DeliveryOption,
  PaymentMethod,
  CheckoutTotals,
  CheckoutCounts,
} from '../types';

type CheckoutState = {
  items: CheckoutItem[];
  deliveryOptions: DeliveryOption[];
  addresses: Address[];
  payments: PaymentMethod[];
  counts: CheckoutCounts | null;
  totals: CheckoutTotals | null;
  selectedDelivery: { id: number; price: number } | null; // Changed id to number
  selectedAddress: { id: number; shippingSurcharge: number } | null; // Changed id to number
  selectedPayment: { id: string; transactionFee: number } | null; // Keeping id as string for payment
  selectDelivery: (payload: number | { id: number; price: number }) => void; // Changed to number
  selectAddress: (payload: number | { id: number; shippingSurcharge: number }) => void; // Changed to number
  selectPayment: (payload: string | { id: string; transactionFee: number }) => void; // Keeping as string
  setupCheckoutData: (payload: CheckoutResponse) => void;
  taxes: number;
};

export const useCheckoutStore = create<CheckoutState>((set, get) => ({
  items: [],
  deliveryOptions: [],
  selectedDelivery: null,
  addresses: [],
  payments: [],
  counts: null,
  totals: null,
  selectedAddress: null,
  selectedPayment: null,
  taxes: 0,

  selectDelivery(payload: number | { id: number; price: number }) {
    if (typeof payload === 'number') {
      const { deliveryOptions } = get();
      const found = deliveryOptions.find((d) => String(d.id) === String(payload));
      if (found) {
        set({
          selectedDelivery: { id: Number(found.id), price: found.price },
        });
      }
    } else {
      set({ selectedDelivery: { id: payload.id, price: payload.price } });
    }
  },

  selectAddress(payload: number | { id: number; shippingSurcharge: number }) {
    if (typeof payload === 'number') {
      const { addresses } = get();
      const found = addresses.find((a) => a.id === payload);
      if (found) {
        set({
          selectedAddress: { id: found.id, shippingSurcharge: found.shippingSurcharge },
        });
      }
    } else {
      set({
        selectedAddress: { id: payload.id, shippingSurcharge: payload.shippingSurcharge },
      });
    }
  },

  selectPayment(payload: string | { id: string; transactionFee: number }) {
    if (typeof payload === 'string') {
      const { payments } = get();
      const found = payments.find((p) => p.id === payload);
      if (found) {
        set({ selectedPayment: { id: found.id, transactionFee: found.transactionFee } });
      }
    } else {
      set({ selectedPayment: { id: payload.id, transactionFee: payload.transactionFee } });
    }
  },

  setupCheckoutData(payload: CheckoutResponse) {
    const prev = get();

    const defaultAddress =
      payload.data.addresses.find((a) => a.isDefault) || payload.data.addresses[0] || null;
    const defaultPayment =
      payload.data.paymentMethods.find((p) => p.isDefault) ||
      payload.data.paymentMethods[0] ||
      null;
    const options = payload.data.deliveryOptions;
    const defaultDelivery = options.find((d) => d.enabled) || options[0] || null;

    // Keep user choice across React Query refetches (otherwise every refetch resets to default).
    const preserved =
      prev.selectedDelivery != null
        ? options.find((d) => String(d.id) === String(prev.selectedDelivery!.id))
        : undefined;

    const selectedDelivery = preserved
      ? { id: Number(preserved.id), price: preserved.price }
      : defaultDelivery
        ? { id: Number(defaultDelivery.id), price: defaultDelivery.price }
        : null;

    set({
      items: payload.data.items,
      deliveryOptions: options,
      addresses: payload.data.addresses,
      payments: payload.data.paymentMethods,
      counts: payload.data.counts,
      totals: payload.data.totals,
      selectedAddress: defaultAddress
        ? {
            id: defaultAddress.id,
            shippingSurcharge: defaultAddress.shippingSurcharge,
          }
        : null,
      selectedPayment: defaultPayment
        ? {
            id: defaultPayment.id,
            transactionFee: defaultPayment.transactionFee,
          }
        : null,
      selectedDelivery,
      taxes: payload.data.totals.taxTotal,
    });
  },
}));

export default useCheckoutStore;
