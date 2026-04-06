export type CheckoutResponse = {
  status: number;
  message: string;
  data: {
    deliveryOptions: DeliveryOption[];
    addresses: Address[];
    paymentMethods: PaymentMethod[];
    items: CheckoutItem[];
    counts: CheckoutCounts;
    totals: CheckoutTotals;
  };
};

export type DeliveryOption = {
  id: number;
  label: string;
  date: string;
  price: number;
  enabled: boolean;
};

export type Address = {
  id: number; // Changed from string to number
  type: 'Default' | 'Home' | 'Work' | string; // Added "Default" as possible type
  addressLine: string;
  phone: string;
  isDefault: boolean;
  shippingSurcharge: number;
};

export type PaymentMethod = {
  id: string;
  type: 'Cash On Delivery' | 'VISA' | 'Master Card' | 'Wallet' | string;
  isDefault: boolean;
  transactionFee: number;
  imageUrl: string;
  subtitle: string;
};

export type CheckoutItem = {
  id: number; // Changed from string to number
  product_id: number; // Added product_id
  variant_id: number | null; // Added variant_id
  name: string;
  price: number;
  qty: number;
  image: string;
  total: number;
};

export type CheckoutCounts = {
  itemCount: number;
  totalQuantity: number;
};

export type CheckoutTotals = {
  subtotal: number;
  shippingFee: number;
  taxTotal: number;
  codFee: number;
  total: number;
};

export type CheckoutServerTotals = {
  subtotal: number;
  shipping_fee: number;
  tax_total: number;
  cod_fee: number;
  total: number;
};

export type CheckoutBody = {
  address_id: number;
  delivery_option_id: number;
  payment_method: string;
  client_totals: CheckoutServerTotals;
};

export type PlaceOrderSuccessResponse = {
  status: number;
  message: string;
  data: {
    order_id: number;
    order_code: string;
    status: string;
    payment_method: string;
    delivery_option: {
      id: number;
      label: string;
      fee: number;
    };
    fees: {
      shippingFee: number;
      codFee: number;
      taxTotal: number;
    };
    totals: {
      subtotal: number;
      total: number;
    };
    items: {
      product_id: number;
      variant_id: number | null;
      qty: number;
      unit_price: number;
      line_total: number;
    }[];
  };
};

export type PlaceOrderTotalsMismatchError = {
  status: 409;
  message: string;
  errors: {
    code: string;
    details: {
      client: CheckoutServerTotals;
      server: CheckoutServerTotals;
    };
  };
  data: {
    summary: {
      totals: CheckoutTotals;
    };
  };
};

export type SubmitCheckoutResult =
  | { success: true; data: PlaceOrderSuccessResponse }
  | {
      success: false;
      error: string;
      status?: number;
      details?: PlaceOrderTotalsMismatchError | unknown;
    };

export type OrderSuccessItem = {
  id: number;
  name: string;
  image: string;
  qty: number;
  lineTotal: number;
};

export type OrderSuccessSnapshot = {
  orderId: number;
  orderCode: string;
  deliveryLabel: string;
  deliveryDate?: string;
  addressLine: string;
  paymentMethodLabel: string;
  subtotal: number;
  shipping: number;
  taxes: number;
  codFees: number;
  total: number;
  items: OrderSuccessItem[];
};

export type OrderSuccessState = {
  snapshot: OrderSuccessSnapshot | null;
  setSnapshot: (snapshot: OrderSuccessSnapshot) => void;
  clearSnapshot: () => void;
};
