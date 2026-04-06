// src/shared/config/merchantConfig.ts
import type { ThemeId } from './themeTypes';
import type { SectionConfig } from './sectionsTypes';

export type MerchantThemeConfig = {
    tenantId: string;
    themeId: ThemeId;
    colorOverrides?: Partial<{
        primary: string;
        secondary: string;
        background: string;
        surface: string;
        textPrimary: string;
        textSecondary?: string;
        textMuted?: string;
        lightGray?: string;
        red?: string;
        border: string;
        danger: string;
        success: string;
        warning: string;
        orange: string;
        grayFilled: string;
        wishListFilled: string;
        stockColor: string;
        darkGray: string;
        grayBackground: string;
        textGray: string;
        greyBorder: string;
        mdGray: string;
    }>;
    sections: {
        homepage: SectionConfig[];
        productsListingPage: SectionConfig[];
        // you can add other pages later: cart, checkout, etc.
    };
};
