// src/features/theme/ThemeProvider.tsx
'use client';

import React, {
    createContext,
    useContext,
    useMemo,
    PropsWithChildren,
} from 'react';
import type { ThemeId, ThemeOverrides } from '@/shared/config/themeTypes';
import { buildTheme } from './buildTheme';

type ThemeContextValue = {
    themeId: ThemeId;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = PropsWithChildren<{
    themeId: ThemeId;
    overrides?: ThemeOverrides;
}>;

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
    themeId,
    overrides,
    children,
}) => {
    const tokens = useMemo(() => buildTheme(themeId, overrides), [themeId, overrides]);

    const cssVars = {
        // Colors
        '--color-primary': tokens.colors.primary,
        '--color-secondary': tokens.colors.secondary,
        '--color-background': tokens.colors.background,
        '--color-surface': tokens.colors.surface,
        '--color-text-primary': tokens.colors.textPrimary,
        '--color-text-secondary': tokens.colors.textSecondary,
        '--color-red': tokens.colors.red,
        '--color-text-muted': tokens.colors.textMuted,
        '--color-light-gray': tokens.colors.lightGray,
        '--color-neutral': tokens.colors.neutral,
        '--color-border': tokens.colors.border,
        '--color-danger': tokens.colors.danger,
        '--color-success': tokens.colors.success,
        '--color-warning': tokens.colors.warning,
        '--color-orange': tokens.colors.orange,
        '--color-stockColor': tokens.colors.stockColor,
        '--color-darkGray': tokens.colors.darkGray,
        '--color-grayBackground': tokens.colors.grayBackground,
        '--color-textGray': tokens.colors.textGray,
        '--color-gray-filled': tokens.colors.grayFilled,
        '--color-gray600': tokens.colors.gray600,
        '--color-gray500': tokens.colors.gray500,
        '--color-black': tokens.colors.black,
        '--color-grayBgackground': tokens.colors.grayBgackground,
        '--color-greyBorder': tokens.colors.greyBorder,
        '--color-mdGray': tokens.colors.mdGray,
        
        

        // Radius
        '--radius-sm': tokens.radius.sm,
        '--radius-md': tokens.radius.md,
        '--radius-lg': tokens.radius.lg,
        '--radius-pill': tokens.radius.pill,

        // Spacing
        '--space-xs': tokens.spacing.xs,
        '--space-sm': tokens.spacing.sm,
        '--space-md': tokens.spacing.md,
        '--space-lg': tokens.spacing.lg,
        '--space-xl': tokens.spacing.xl,

        // Typography
        '--font-family-body': tokens.typography.fontFamily,
        '--font-family-heading': tokens.typography.fontFamilyHeading,
        '--font-weight-heading': tokens.typography.headingWeight.toString(),
        '--font-weight-body': tokens.typography.bodyWeight.toString(),
        '--line-height-body': tokens.typography.lineHeight.toString(),
    } as React.CSSProperties;

    return (
        <ThemeContext.Provider value={{ themeId }}>
            <div style={cssVars}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

export const useThemeContext = (): ThemeContextValue => {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error('useThemeContext must be used within <ThemeProvider>');
    }
    return ctx;
};

