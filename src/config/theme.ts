/**
 * Theme - Semantic mapping of design tokens
 * Maps raw tokens to meaningful semantic names
 */

import { colors, typography, spacing, sizing, borderRadius } from './tokens';

export const theme = {
  colors: {
    // Base colors
    black: colors.black,
    white: colors.white,
    transparent: 'transparent',
    current: 'currentColor',

    // Neutral scale
    neutral: colors.neutral,

    // Brand colors
    primary: colors.primary,
    auxiliary: colors.auxiliary,

    // Semantic colors
    danger: colors.danger,
    warning: colors.warning,
    success: colors.success,
    info: colors.info,

    // Semantic aliases for common use cases
    text: {
      primary: colors.neutral[700],
      secondary: colors.neutral[600],
      tertiary: colors.neutral[500],
      disabled: colors.neutral[400],
      inverse: colors.white,
    },

    background: {
      primary: colors.white,
      secondary: colors.neutral[50],
      tertiary: colors.neutral[100],
      inverse: colors.neutral[700],
    },

    border: {
      default: colors.neutral[300],
      light: colors.neutral[200],
      dark: colors.neutral[400],
    },
  },

  typography,
  spacing,
  sizing,
  borderRadius,
} as const;

export type Theme = typeof theme;
