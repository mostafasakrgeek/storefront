/**
 * Validation for section configurations
 */

import type { SectionConfig, HomepageSectionSlot } from '../sectionsTypes';

const HOMEPAGE_SLOTS: HomepageSectionSlot[] = [
    'hero',
    'banner',
    'featuredProducts',
    'categories',
    'instagramFeed',
    'bestSeller',
    'hotdeals',
    'newArrival',
];

/**
 * Validate section configuration
 */
export function validateSectionConfig(section: unknown): section is SectionConfig {
    if (!section || typeof section !== 'object') {
        return false;
    }

    const s = section as Record<string, unknown>;

    // Check required fields
    if (typeof s.slot !== 'string' || !s.slot) {
        return false;
    }

    if (typeof s.enabled !== 'boolean') {
        return false;
    }

    if (typeof s.order !== 'number' || s.order < 0) {
        return false;
    }

    // Variant is optional
    if (s.variant !== undefined && typeof s.variant !== 'string') {
        return false;
    }

    // Settings should be an object if present
    if (s.settings !== undefined && (typeof s.settings !== 'object' || s.settings === null)) {
        return false;
    }

    return true;
}

/**
 * Validate array of sections
 */
export function validateSections(sections: unknown): sections is SectionConfig[] {
    if (!Array.isArray(sections)) {
        return false;
    }

    return sections.every(validateSectionConfig);
}

/**
 * Validate homepage sections
 */
export function validateHomepageSections(sections: unknown): sections is SectionConfig[] {
    if (!validateSections(sections)) {
        return false;
    }

    // Check that all slots are valid homepage slots
    return sections.every(s => HOMEPAGE_SLOTS.includes(s.slot as HomepageSectionSlot));
}



