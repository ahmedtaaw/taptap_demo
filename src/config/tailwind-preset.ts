/**
 * Tailwind Preset - Injects TapTap design tokens into Tailwind
 * This preset can be imported by any project using this design system
 */

import { colors, typography, spacing, sizing, borderRadius, borderWidth } from './tokens';

const preset = {
  theme: {
    extend: {
      colors: {
        black: colors.black,
        white: colors.white,
        neutral: colors.neutral,
        primary: colors.primary,
        auxiliary: colors.auxiliary,
        danger: colors.danger,
        warning: colors.warning,
        success: colors.success,
        info: colors.info,
      },

      fontFamily: {
        sans: typography.fontFamily.sans,
        mono: typography.fontFamily.mono,
      },

      fontSize: {
        h1: typography.fontSize.h1,
        h2: typography.fontSize.h2,
        h3: typography.fontSize.h3,
        title: typography.fontSize.title,
        subtitle: typography.fontSize.subtitle,
        body: typography.fontSize.body,
        caption: typography.fontSize.caption,
      },

      fontWeight: {
        regular: typography.fontWeight.regular,
        medium: typography.fontWeight.medium,
      },

      spacing: spacing,

      width: sizing,
      height: sizing,
      minWidth: sizing,
      minHeight: sizing,

      borderRadius: borderRadius,
      borderWidth: borderWidth,
    },
  },
};

module.exports = preset;
export default preset;
