import { API_ROUTES } from "@/shared/constants/apiRoutes";
import { axiosInstance } from "@/shared/lib/axios";
import type { CheckoutResponse } from "../types";

export const CHECKOUT_QUERY_KEY = ["checkout"] as const;

export const fetchCheckoutData = async (): Promise<CheckoutResponse> => {
  const url = API_ROUTES.CHECKOUT_CONTEXT;
  const response = await axiosInstance.get<CheckoutResponse>(url);
  return response.data;
};

export const checkoutQueryOptions = {
  queryKey: CHECKOUT_QUERY_KEY,
  queryFn: fetchCheckoutData,
  staleTime: 3000,
} as const;