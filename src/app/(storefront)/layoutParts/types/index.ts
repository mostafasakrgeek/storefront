export interface MenuItem {
  id: number;
  menu_id: number;
  title: string;
  slug: string;
  type: string;
  icon: string | null;
  target: string | null;
  created_at: string;
  updated_at: string;
}

export interface Menu {
  id: number;
  name: string;
  label: string;
  location: string;
  is_active: number;
  is_editable: number;
  created_at: string;
  updated_at: string;
  items: MenuItem[];
}

export interface MenusApiResponse {
  status: number;
  message: string;
  data: Menu[];
}
