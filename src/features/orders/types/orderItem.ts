export type OrderStatus = 'confirmed' | 'cancelled';

export interface OrderMock {
  id: string;
  orderNumber: string;
  placedAt: string;
  totalAmount: string;
  deliveredOn?: string;
  status: OrderStatus;
  itemsCount: number;
  trackingNumber: string;
}
