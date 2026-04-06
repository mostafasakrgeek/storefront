import axios from "axios";
import {
  CheckoutBody,
  PlaceOrderSuccessResponse,
  PlaceOrderTotalsMismatchError,
  SubmitCheckoutResult,
} from "../types";
import { axiosInstance } from "@/shared/lib/axios";
import { API_ROUTES } from "@/shared/constants/apiRoutes";

const generateIdempotencyKey = () => {
  const ts = Date.now().toString(36);
  const rand = Math.random()
  return `${ts}-${rand}`;
};

export const submitCheckout = async (
  data: CheckoutBody,
): Promise<SubmitCheckoutResult> => {
  const url = API_ROUTES.PLACE_ORDER;
  const idempotencyKey = generateIdempotencyKey();

  try {
    const response = await axiosInstance.post<PlaceOrderSuccessResponse>(
      url,
      data,
      {
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
      }
    );

    return { success: true, data: response.data };
  } catch (err: unknown) {
    if (axios.isAxiosError<PlaceOrderTotalsMismatchError>(err)) {
      const status = err.response?.status;
      const errorData = err.response?.data;
      const message =
        errorData?.message ?? err.message ?? "Request failed";

      return {
        success: false,
        error: String(message),
        status,
        details: errorData,
      };
    }

    const fallbackMessage =
      err instanceof Error ? err.message : "Unknown error";

    return { success: false, error: fallbackMessage };
  }
};