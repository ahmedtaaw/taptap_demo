/**
 * Design Tokens - Raw values extracted from TapTap Design System
 * DO NOT modify these values - they come directly from Figma
 */

export const colors = {
  // Black & White
  black: '#000000',
  white: '#FFFFFF',

  // Neutral Colors
  neutral: {
    700: '#1F1F1F',
    600: '#4B4B4B',
    500: '#8E8E8E',
    400: '#CACACA',
    300: '#E1E1E1',
    200: '#EEEEEE',
    100: '#F5F5F5',
    50: '#FAFAFA',
  },

  // Primary Colors
  primary: {
    700: '#00ABB6',
    600: '#15C5CE',
    500: '#47CFD6',
    400: '#7DDDE1',
    300: '#B0EBEC',
    200: '#DFF7F7',
    100: '#EEFCFC',
    50: '#F9FFFF',
  },

  // Auxiliary Colors
  auxiliary: {
    700: '#FE632F',
    600: '#FF8156',
    500: '#FFA487',
    400: '#FFC8B6',
    300: '#FFE1D6',
    200: '#FFF2EE',
    100: '#FFF6F3',
    50: '#FFFCFC',
  },

  // Semantic Colors - Danger
  danger: {
    700: '#EC2D30',
    600: '#F64C4C',
    500: '#EB6F70',
    400: '#F49898',
    300: '#FFCCD2',
    200: '#FFEBEE',
    100: '#FEF2F2',
    50: '#FFFBFB',
  },

  // Semantic Colors - Warning
  warning: {
    700: '#FE9B0E',
    600: '#FFAD0D',
    500: '#FFC62B',
    400: '#FFDD82',
    300: '#FFEAB3',
    200: '#FFF7E1',
    100: '#FFF9EE',
    50: '#FFFDFA',
  },

  // Semantic Colors - Success
  success: {
    700: '#0C9D61',
    600: '#47B881',
    500: '#6BC497',
    400: '#97D4B4',
    300: '#C0E5D1',
    200: '#E5F5EC',
    100: '#F2FAF6',
    50: '#FBFEFC',
  },

  // Semantic Colors - Info
  info: {
    700: '#3A70E2',
    600: '#3B82F6',
    500: '#4BA1FF',
    400: '#93C8FF',
    300: '#BDDDFF',
    200: '#E4F2FF',
    100: '#F1F8FF',
    50: '#F8FCFF',
  },
} as const;

export const typography = {
  // Font families
  fontFamily: {
    sans: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Helvetica',
      '"PingFang SC"',
      '"Hiragino Sans GB"',
      '"Microsoft YaHei"',
      'SimSun',
      'sans-serif',
    ].join(', '),
    mono: ['Consolas', 'monospace'].join(', '),
  },

  // Font sizes with line heights
  fontSize: {
    h1: ['30px', '38px'],
    h2: ['24px', '32px'],
    h3: ['20px', '28px'],
    title: ['18px', '26px'],
    subtitle: ['16px', '24px'],
    body: ['14px', '22px'],
    caption: ['12px', '18px'],
  },

  // Font weights
  fontWeight: {
    regular: '400',
    medium: '500',
  },
} as const;

export const spacing = {
  // ONLY values documented in button specs from PDF
  0: '0px',
  1: '4px',   // Small button padding (from spec)
  2: '8px',   // Medium/Large button padding (from spec)
  10: '40px', // Large button height (from spec)
} as const;

export const sizing = {
  // Button heights from specs
  'button-sm': '24px',
  'button-md': '36px',
  'button-lg': '40px',

  // Icon sizes from specs
  'icon-sm': '14px',
  'icon-md': '16px',
  'icon-lg': '18px',

  // Button min-widths from specs
  'button-min-sm': '54px',
  'button-min-md': '82px',
  'button-min-lg': '90px',
} as const;

// Border radius - NOT DOCUMENTED IN DESIGN SYSTEM PDF
// These are placeholders pending official design specification
// DO NOT USE in production without confirming with design team
export const borderRadius = {
  // Placeholder values - AWAITING DESIGN SPEC
  none: '0px',
  DEFAULT: '4px',  // Temporary - needs confirmation
  full: '9999px',
} as const;

export const borderWidth = {
  DEFAULT: '1px',
  0: '0px',
  2: '2px',
} as const;
