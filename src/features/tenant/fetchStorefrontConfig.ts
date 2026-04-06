/**
 * Fetch storefront configuration from Merchant Portal backend
 * Includes validation and fallback handling
 */

import type { MerchantThemeConfig } from '@/shared/config/merchantConfig';
import { serverGet, ServerFetchError } from '@/shared/lib/serverFetch';
import { env } from '@/shared/lib/env';
import { sanitizeMerchantConfig } from '@/shared/config/validation/merchantConfigSchema';
import { getDefaultConfig } from '@/shared/config/defaultConfig';
import { API_ROUTES } from '@/shared/constants/apiRoutes';

/**
 * Fetch configuration from backend API
 */
import type { ThemeApiResponse } from '@/features/theme/types/themeApiTypes';
import { transformThemeResponse } from '@/features/theme/utils/transformThemeResponse';

/**
 * Fetch configuration from backend API
 */
async function fetchConfigFromApi(tenantId: string): Promise<MerchantThemeConfig> {
  try {
    console.log(`[Server Fetch] Fetching active theme config for tenant: ${tenantId}`);
    const response = await serverGet<ThemeApiResponse>(API_ROUTES.THEME_ACTIVE, {
      auth: true, // Config is public
      tenantId, // Automatically sets X-Tenant header
    });

    console.log('[Server Fetch] RAW API RESPONSE:', JSON.stringify(response, null, 2));

    // Transform the raw API response to the frontend config structure
    const config = transformThemeResponse(response, tenantId);
    console.log('Transformed config:', JSON.stringify(config, null, 2));
    console.log('Home Transformed config:', JSON.stringify(config.sections.homepage, null, 2));
    // Validate response structure
    if (env.ENABLE_CONFIG_VALIDATION) {
      return sanitizeMerchantConfig(config);
    }

    return config;
  } catch (error) {
    if (error instanceof ServerFetchError) {
      // 404 means tenant doesn't exist - use default
      if (error.statusCode === 404) {
        throw error;
      }
      throw error;
    }
    throw error;
  }
}

/**
 * Main function to fetch storefront configuration
 *
 * Flow:
 * 1. Fetch from API
 * 2. Validate response
 * 3. Fallback to default config on error
 *
 * @param tenantId - The tenant identifier
 * @returns MerchantThemeConfig
 */
export async function fetchStorefrontConfig(tenantId: string): Promise<MerchantThemeConfig> {
  try {
    // Fetch from API
    const config = await fetchConfigFromApi(tenantId);

    // Ensure tenantId matches
    if (config.tenantId !== tenantId) {
      config.tenantId = tenantId; // Override with requested tenant
    }

    return config;
  } catch (error) {
    console.error(
      `[fetchStorefrontConfig] Failed to fetch config for tenant "${tenantId}", falling back to default.`,
      error
    );
    // Fallback to default config
    const defaultConfig = getDefaultConfig(tenantId);

    return defaultConfig;
  }
}
