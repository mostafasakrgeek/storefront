/**
 * Configuration module exports
 * Central export point for all configuration-related types and utilities
 */

// Types
export type { MerchantThemeConfig } from './merchantConfig';
export type { ThemeId, ThemeTokens, ThemeOverrides } from './themeTypes';
export type {
    SectionConfig,
    HomepageSectionSlot,
    GenericSectionSlot,
} from './sectionsTypes';

// Validation
export {
    validateMerchantConfig,
    sanitizeMerchantConfig,
} from './validation/merchantConfigSchema';

export {
    validateSectionConfig,
    validateSections,
    validateHomepageSections,
} from './validation/sectionsSchema';

// Defaults
export { getDefaultConfig, themePresets } from './defaultConfig';

