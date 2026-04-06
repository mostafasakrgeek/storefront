type CartSummaryItem = {
    label: string;
    value: number;
};

export type CartSummaryCardProps = {
    title?: string;
    items: CartSummaryItem[];
    totalAmount: number;
    currency?: string;
    itemsCount: number;
};