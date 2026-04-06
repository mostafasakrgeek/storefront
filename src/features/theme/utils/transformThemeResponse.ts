/* eslint-disable @typescript-eslint/no-explicit-any */
// src/features/theme/utils/transformThemeResponse.ts

import type {
  ThemeApiResponse,
  ThemeSection,
  ThemeSetting,
  ImageValue,
  GalleryValue,
} from '../types/themeApiTypes';
import type { MerchantThemeConfig } from '@/shared/config/merchantConfig';
import type { SectionConfig } from '@/shared/config/sectionsTypes';

/**
 * Transform the theme API response to the frontend's expected structure
 *
 * Converts:
 * - sections[] with nested settings[] → sections.homepage[] with flat settings object
 * - slug → slot
 * - is_active → enabled
 * - sort_order → order
 */

export function transformThemeResponse(
  apiResponse: ThemeApiResponse,
  tenantId: string
): MerchantThemeConfig {
  const { theme } = apiResponse.data;

  // Transform sections
  const homepageSections: SectionConfig[] = theme.sections
    .map((section) => transformSection(section))
    .filter((section): section is SectionConfig => section !== null);

  return {
    tenantId,
    themeId: 'classic', // The API indicates this is the classic theme
    sections: {
      homepage: homepageSections,
      productsListingPage: [
        {
          slot: 'productListing',
          enabled: true,
          order: 0,
          variant: 'default',
          settings: {},
        },
      ],
    },
  };
}

/**
 * Transform a single section from API format to frontend format
 */
function transformSection(section: ThemeSection): SectionConfig | null {
  // Map section slug to slot
  const slot = mapSlugToSlot(section.slug);

  if (!slot) {
    console.warn(`Unknown section slug: ${section.slug}`);
    return null;
  }

  // Convert settings array to settings object
  const settings = transformSettings(section.settings, section.slug);

  return {
    slot: slot as SectionConfig['slot'],
    enabled: section.is_active === 1,
    order: section.sort_order,
    variant: 'default',
    settings,
  };
}

/**
 * Map API section slug to frontend slot name
 */

function mapSlugToSlot(slug: string): string | null {
  const mapping: Record<string, string> = {
    hero: 'hero',
    banner: 'banner',
    banner2: 'banner',
    banner3: 'banner',
    banner4: 'banner',
    bestSeller: 'bestSeller',
    hotdeals: 'hotdeals',
    newArrival: 'newArrival',
    categories: 'categories',
  };

  return mapping[slug] || null;
}

/**
 * Transform settings array to settings object
 */
function transformSettings(settings: ThemeSetting[], sectionSlug: string): Record<string, any> {
  const settingsObject: Record<string, any> = {};

  settings.forEach((setting) => {
    const key = setting.key;
    let value = setting.value;

    // Handle different setting types
    switch (setting.type) {
      case 'image':
        // For promotional_banner, use specialized parser
        if (key === 'promotional_banner') {
          settingsObject[key] = value;
          settingsObject.bannerImages = parsePromotionalBanner(value);
        } else {
          // Extract original_url from object for other images
          if (typeof value === 'object' && value !== null && 'original_url' in value) {
            const imageValue = value as ImageValue;
            value = imageValue.original_url;
          }
          settingsObject[key] = value;
        }
        break;

      case 'gallery':
        // Extract original_url from gallery array
        if (Array.isArray(value)) {
          const galleryValue = value as GalleryValue;
          settingsObject[key] = galleryValue.map((img) => img.original_url);
        } else {
          settingsObject[key] = [];
        }
        break;

      case 'number':
        // Convert string to number
        settingsObject[key] = typeof value === 'string' ? parseInt(value, 10) : value;
        break;

      case 'boolean':
        // Convert string to boolean
        if (typeof value === 'string') {
          settingsObject[key] = value === 'true';
        } else if (typeof value === 'boolean') {
          settingsObject[key] = value;
        } else {
          settingsObject[key] = false;
        }
        break;

      default:
        // Text, URL, and other types
        settingsObject[key] = value;
    }
  });

  // Special handling for banner sections
  if (sectionSlug.startsWith('banner')) {
    // Map banner_images to images for compatibility
    if (settingsObject.banner_images) {
      settingsObject.images = settingsObject.banner_images;
      delete settingsObject.banner_images;
    }
  }

  // Special handling for hero section
  if (sectionSlug === 'hero') {
    // Map image_url to imageUrl for compatibility
    if (settingsObject.image_url) {
      settingsObject.imageUrl = settingsObject.image_url;
      delete settingsObject.image_url;
    }
    // Map cta_label to ctaLabel
    if (settingsObject.cta_label) {
      settingsObject.ctaLabel = settingsObject.cta_label;
      delete settingsObject.cta_label;
    }
    // Map cta_href to ctaHref
    if (settingsObject.cta_href) {
      settingsObject.ctaHref = settingsObject.cta_href;
      delete settingsObject.cta_href;
    }
  }

  return settingsObject;
}

/**
 * Parses the promotional banner value from the backend.
 * Extracts original_url from the backend response.
 */
function parsePromotionalBanner(value: any): string[] {
  if (!value) return [];

  // Case 1: Array of image objects (Gallery)
  if (Array.isArray(value)) {
    return value.map((img) => img?.original_url || '').filter(Boolean);
  }

  // Case 2: Object with URL (Image)
  if (typeof value === 'object') {
    const originalUrl = (value as any).original_url || '';
    return originalUrl ? [originalUrl] : [];
  }

  return [];
}
