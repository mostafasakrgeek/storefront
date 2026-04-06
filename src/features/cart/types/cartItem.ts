import { CartItemType } from "./cart";

export interface CartItemProps {
    item: CartItemType;
    onDelete?: () => void | Promise<void>;
    setShowSuccessDelete: (prev: boolean) => void;
    onWishlist: () => void;
}