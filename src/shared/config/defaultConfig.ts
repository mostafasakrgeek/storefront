/**
 * Default/Fallback merchant configuration
 * Used when:
 * - Backend is unavailable
 * - Config fetch fails
 * - Validation fails
 * - Development/testing without backend
 */

import type { MerchantThemeConfig } from './merchantConfig';

/**
 * Default configuration for any tenant
 */
export function getDefaultConfig(tenantId: string = 'default'): MerchantThemeConfig {
    return {
        tenantId,
        themeId: 'classic',
        // colorOverrides: {
        //     primary: '#346EF1',
        //     secondary: '#64748B',
        // },
        sections: {
           homepage: [],
           productsListingPage: [],
        },
    };
    
}

/**
 * Preset configurations for different themes
 * Can be used as starting templates
 */
export const themePresets: Record<string, Partial<MerchantThemeConfig>> = {
    classic: {
        themeId: 'classic',
        // colorOverrides: {
        //     primary: '#346EF1',
        //     secondary: '#64748B',
        // },
    },
    minimal: {
        themeId: 'minimal',
        colorOverrides: {
            primary: '#000000',
            secondary: '#6B7280',
            background: '#FFFFFF',
        },
    },
    modern: {
        themeId: 'modern',
        colorOverrides: {
            primary: '#8B5CF6',
            secondary: '#EC4899',
        },
    },
    bold: {
        themeId: 'bold',
        colorOverrides: {
            primary: '#EF4444',
            secondary: '#F59E0B',
        },
    },
    elegant: {
        themeId: 'elegant',
        colorOverrides: {
            primary: '#92400E',
            secondary: '#A78BFA',
        },
    },
};

