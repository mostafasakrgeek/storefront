// src/features/theme/buildTheme.ts
import type { ThemeId, ThemeTokens, ThemeOverrides } from '@/shared/config/themeTypes';
import { themes } from './baseThemes';

export function buildTheme(themeId: ThemeId, overrides?: ThemeOverrides): ThemeTokens {
  const base = themes[themeId];

  if (!overrides) {
    return base;
  }

  // Simple, predictable merge – extend if needed
  return {
    ...base,
    colors: {
      ...base.colors,
      ...(overrides.colors ?? {}),
    },
    radius: {
      ...base.radius,
      ...(overrides.radius ?? {}),
    },
    spacing: {
      ...base.spacing,
      ...(overrides.spacing ?? {}),
    },
    typography: {
      ...base.typography,
      ...(overrides.typography ?? {}),
    },
  };
}

