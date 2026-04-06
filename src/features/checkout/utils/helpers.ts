import { CheckoutItem, OrderSuccessItem, PlaceOrderSuccessResponse } from '../types';

export function mapOrderLinesToSummaryItems(
  apiItems: PlaceOrderSuccessResponse['data']['items'],
  checkoutItems: CheckoutItem[]
): OrderSuccessItem[] {
  return apiItems.map((line, idx) => {
    const match = checkoutItems.find(
      (it) =>
        it.product_id === line.product_id && (it.variant_id ?? null) === (line.variant_id ?? null)
    );
    return {
      id: match?.id ?? line.product_id * 10_000 + idx,
      name: match?.name ?? 'Product',
      image: match?.image ?? '',
      qty: line.qty,
      lineTotal: line.line_total,
    };
  });
}
