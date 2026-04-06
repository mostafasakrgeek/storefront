export type OrderDetailsLineItem = {
  id: number;
  name: string;
  quantity: number;
  lineTotal: number;
  image?: string;
};

export type OrderDetailsAddress = {
  type: string;
  street: string;
  phone: string;
};

export type OrderDetailsHeader = {
  orderNumber: string;
  status: string;
  placedAt: string;
  deliveredOn: string;
  trackingNumber: string;
};

export type OrderDetailsPayment = {
  method: string;
  extraFeesNote?: string;
};
