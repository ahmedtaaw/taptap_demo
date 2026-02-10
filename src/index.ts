/**
 * TapTap Design System
 * Public API - This is what users and AI tools import
 */

// Export design tokens
export { colors, typography, spacing, sizing, borderRadius, borderWidth } from './config/tokens';

// Export theme
export { theme } from './config/theme';
export type { Theme } from './config/theme';

// Export Tailwind preset
export { default as tailwindPreset } from './config/tailwind-preset';

// Export components
export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize, ButtonIntent } from './components/Button';

export { IconButton } from './components/IconButton';
export type {
  IconButtonProps,
  IconButtonVariant,
  IconButtonSize,
  IconButtonShape,
  IconButtonIntent,
} from './components/IconButton';
