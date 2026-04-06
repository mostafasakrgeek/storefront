import type { MerchantThemeConfig } from '../merchantConfig';
import type { ThemeId } from '../themeTypes';
import { validateHomepageSections } from './sectionsSchema';

const VALID_THEME_IDS: ThemeId[] = ['classic','modern', 'minimal',  'bold', 'elegant'];

function isValidThemeId(themeId: unknown): themeId is ThemeId {
    return typeof themeId === 'string' && VALID_THEME_IDS.includes(themeId as ThemeId);
}

function isValidColor(color: unknown): color is string {
    if (typeof color !== 'string') return false;
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

function validateColorOverrides(overrides: unknown): boolean {
    if (overrides === undefined || overrides === null) {
        return true; 
    }

    if (typeof overrides !== 'object') {
        return false;
    }

    const validKeys = [
        'primary',
        'secondary',
        'background',
        'surface',
        'textPrimary',
        'textSecondary',
        'textMuted',
        'lightGray',
        'red',
        'border',
        'danger',
        'success',
        'warning',
        
    ];

    const colorObj = overrides as Record<string, unknown>;

    for (const key of Object.keys(colorObj)) {
        if (!validKeys.includes(key)) {
            return false;
        }

        if (!isValidColor(colorObj[key])) {
            return false;
        }
    }

    return true;
}

function validateSectionsStructure(sections: unknown): boolean {
    if (!sections || typeof sections !== 'object') {
        return false;
    }

    const s = sections as Record<string, unknown>;

    if (!s.homepage || !validateHomepageSections(s.homepage)) {
        return false;
    }

    return true;
}

export function validateMerchantConfig(config: unknown): config is MerchantThemeConfig {
    if (!config || typeof config !== 'object') {
        return false;
    }

    const c = config as Record<string, unknown>;

    // Validate required fields
    if (typeof c.tenantId !== 'string' || !c.tenantId) {
        return false;
    }

    if (!isValidThemeId(c.themeId)) {
        return false;
    }

    // Validate optional color overrides
    if (!validateColorOverrides(c.colorOverrides)) {
        return false;
    }

    // Validate sections structure
    if (!validateSectionsStructure(c.sections)) {
        return false;
    }

    return true;
}

export function sanitizeMerchantConfig(config: unknown): MerchantThemeConfig {
    if (!validateMerchantConfig(config)) {
        throw new Error('Invalid merchant configuration structure');
    }
    return config;
}

