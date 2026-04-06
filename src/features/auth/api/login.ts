import { axiosInstance } from '@/shared/lib/axios';
import type { LoginRequest, LoginResponse } from '../types';
import { API_ROUTES } from '@/shared/constants/apiRoutes';

export async function login(payload: LoginRequest) {
  const url = API_ROUTES.LOGIN;
  return axiosInstance.post<LoginResponse>(url, payload);
}
