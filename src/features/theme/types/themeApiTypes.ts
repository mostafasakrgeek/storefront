// src/features/theme/types/themeApiTypes.ts

/**
 * Type definitions for the Theme API response
 * Endpoint: /api/store/theme/active
 */

export type ImageValue = {
  id: number | null;
  original_url: string;
  thumb_url: string;
  medium_url: string;
  large_url: string;
};

export type GalleryValue = ImageValue[];

export type ThemeSetting = {
  id: number;
  theme_id: number;
  section_id: number;
  key: string;
  label: string;
  type: 'text' | 'url' | 'image' | 'gallery' | 'number' | 'boolean';
  placeholder: string | null;
  value: string | ImageValue | GalleryValue;
  options: Record<string, unknown> | null;
  is_required: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type ThemeSection = {
  id: number;
  theme_id: number;
  name: string;
  slug: string;
  page_slug: string | null;
  type: string | null;
  is_active: 0 | 1;
  sort_order: number;
  created_at: string;
  updated_at: string;
  settings: ThemeSetting[];
};

export type Theme = {
  id: number;
  name: string;
  status: number;
  created_at: string;
  updated_at: string;
  sections: ThemeSection[];
};

export type ThemeApiResponse = {
  status: number;
  message: string;
  data: {
    theme: Theme;
  };
};
