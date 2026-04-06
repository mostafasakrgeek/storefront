// src/features/sections/homepage/hero/HeroProps.ts
import type { SectionConfig } from '@/shared/config/sectionsTypes';

export type HeroSettings = {
    title: string;
    subtitle?: string;
    ctaLabel?: string;
    ctaHref?: string;
    imageUrl?: string;
};

export function parseHeroSettings(config: SectionConfig): HeroSettings {
    const s = config.settings as Partial<HeroSettings>;

    return {
        title: s.title ?? 'Welcome to our store',
        subtitle: s.subtitle ?? '',
        ctaLabel: s.ctaLabel ?? 'Shop now',
        ctaHref: s.ctaHref ?? '/products',
        imageUrl: s.imageUrl,
    };
}

