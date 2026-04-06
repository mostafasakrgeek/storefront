import { API_ROUTES } from '@/shared/constants/apiRoutes';
import { serverGet } from '@/shared/lib/serverFetch';
import { Menu, MenusApiResponse } from '../types';

export async function fetchFooterItems(tenantId?: string): Promise<Menu[]> {
  const url = API_ROUTES.MENUS('footer');
  const response = await serverGet<MenusApiResponse>(url, {
    auth: true, // Menus are public
    tenantId,
  });

  return response.data;
}

export async function fetchHeaderItems(tenantId?: string): Promise<Menu[]> {
  const url = API_ROUTES.MENUS('header');

  const response = await serverGet<MenusApiResponse>(url, {
    auth: true, // Menus are public
    tenantId,
  });

  return response.data;
}
