// src/shared/config/themeTypes.ts
export type ThemeId = 'classic' | 'minimal' | 'modern' | 'bold' | 'elegant';

export type ThemeTokens = {
    colors: {
        primary: string;
        secondary: string;
        background: string;
        surface: string;
        textPrimary: string;
        textSecondary?: string;
        textMuted?: string;
        lightGray?: string;
        neutral?: string;
        red?: string;
        border: string;
        danger: string;
        success: string;
        warning: string;
        orange?: string;
        grayFilled?:string;
        wishListFilled?:string;
        darkGray?:string;
        mdGray?:string;
        stockColor?:string;
        grayBackground?:string;
        textGray?:string;
        gray600?:string;
        gray500?:string;
        black?:string;
        grayBgackground?:string;
        greyBorder?:string;
        
        
        
    };
    radius: {
        sm: string;
        md: string;
        lg: string;
        pill: string;
    };
    spacing: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
    typography: {
        fontFamily: string;
        fontFamilyHeading: string;
        headingWeight: number;
        bodyWeight: number;
        lineHeight: number;
    };
};

export type ThemeOverrides = {
    colors?: Partial<ThemeTokens['colors']>;
    radius?: Partial<ThemeTokens['radius']>;
    spacing?: Partial<ThemeTokens['spacing']>;
    typography?: Partial<ThemeTokens['typography']>;
};