/**
 * Color Palette for CodeDiscuss
 * 
 * Purple Neon Theme - Inspired by modern tech/gaming aesthetics
 * Perfect for technical discussion platform with vibrant, eye-catching design
 */

export const colors = {
  // Primary Brand Colors - Vibrant Purple/Violet (Main brand)
  primary: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6', // Main vibrant purple
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
  },

  // Secondary Colors - Hot Pink/Magenta (Neon accent)
  secondary: {
    50: '#fdf4ff',
    100: '#fae8ff',
    200: '#f5d0fe',
    300: '#f0abfc',
    400: '#e879f9',
    500: '#d946ef', // Neon pink
    600: '#c026d3',
    700: '#a21caf',
    800: '#86198f',
    900: '#701a75',
  },

  // Success Colors - Electric Green (Neon accent)
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e', // Bright green
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },

  // Error/Danger Colors - Hot Red/Pink (Neon style)
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444', // Vibrant red
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },

  // Warning Colors - Electric Orange/Yellow
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b', // Bright orange
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },

  // Info Colors - Electric Cyan/Blue
  info: {
    50: '#ecfeff',
    100: '#cffafe',
    200: '#a5f3fc',
    300: '#67e8f9',
    400: '#22d3ee',
    500: '#06b6d4', // Bright cyan
    600: '#0891b2',
    700: '#0e7490',
    800: '#155e75',
    900: '#164e63',
  },

  // Neutral/Gray Colors - Purple-tinted for neon aesthetic
  gray: {
    50: '#faf9fb', // Very light purple tint
    100: '#f3f1f7',
    200: '#e8e4f0',
    300: '#d0cbe0',
    400: '#9d95b5',
    500: '#6e6687',
    600: '#4f4763',
    700: '#3a334a',
    800: '#2a2438', // Dark purple-gray
    900: '#1c1726', // Very dark purple
    950: '#0f0b17', // Near black with purple tint
  },

  // Special Colors
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
} as const;

/**
 * Light Mode Theme Configuration
 */
export const lightTheme = {
  // Background colors
  background: {
    primary: colors.white,
    secondary: colors.gray[50],
    tertiary: colors.gray[100],
    elevated: colors.white, // For cards, modals
  },

  // Text colors
  text: {
    primary: colors.gray[900],
    secondary: colors.gray[600],
    tertiary: colors.gray[500],
    disabled: colors.gray[400],
    inverse: colors.white,
  },

  // Border colors
  border: {
    primary: colors.gray[200],
    secondary: colors.gray[300],
    focus: colors.primary[500],
    error: colors.error[500],
  },

  // Brand colors
  primary: colors.primary[500],
  primaryHover: colors.primary[600],
  primaryActive: colors.primary[700],
  primaryLight: colors.primary[100],

  secondary: colors.secondary[500],
  secondaryHover: colors.secondary[600],
  secondaryActive: colors.secondary[700],
  secondaryLight: colors.secondary[100],

  // Status colors
  success: colors.success[500],
  successLight: colors.success[100],
  successDark: colors.success[700],

  error: colors.error[500],
  errorLight: colors.error[100],
  errorDark: colors.error[700],

  warning: colors.warning[500],
  warningLight: colors.warning[100],
  warningDark: colors.warning[700],

  info: colors.info[500],
  infoLight: colors.info[100],
  infoDark: colors.info[700],

  // Interactive elements
  hover: colors.gray[100],
  active: colors.gray[200],
  focus: colors.primary[100],
  disabled: colors.gray[200],

  // Specific component colors
  card: {
    background: colors.white,
    border: colors.gray[200],
    shadow: 'rgba(0, 0, 0, 0.1)',
  },

  input: {
    background: colors.white,
    border: colors.gray[300],
    placeholder: colors.gray[400],
    disabled: colors.gray[100],
  },

  button: {
    primary: colors.primary[500],
    primaryHover: colors.primary[600],
    primaryText: colors.white,
  },

  // Code syntax highlighting (light)
  code: {
    background: colors.gray[100],
    text: colors.gray[800],
    comment: colors.gray[500],
    keyword: colors.primary[600],
    string: colors.success[600],
    number: colors.warning[600],
    function: colors.secondary[600],
  },
} as const;

/**
 * Dark Mode Theme Configuration - Purple Neon Edition
 */
export const darkTheme = {
  // Background colors - Deep purple/navy with neon accents
  background: {
    primary: colors.gray[950], // Very dark purple-black
    secondary: colors.gray[900], // Dark purple
    tertiary: colors.gray[800], // Medium dark purple-gray
    elevated: '#1a1524', // Slightly elevated cards (between 900 and 800)
  },

  // Text colors - High contrast for neon aesthetic
  text: {
    primary: colors.gray[50], // Almost white, very readable
    secondary: colors.gray[300], // Light gray with purple tint
    tertiary: colors.gray[400], // Medium gray
    disabled: colors.gray[600], // Muted
    inverse: colors.gray[900], // Dark text on light backgrounds
  },

  // Border colors - Subtle purple glow
  border: {
    primary: colors.gray[700], // Subtle purple border
    secondary: colors.gray[600], // Slightly lighter
    focus: colors.primary[500], // Vibrant purple glow on focus
    error: colors.error[500], // Bright red error
  },

  // Brand colors - Bright neon for dark mode
  primary: colors.primary[500], // Vibrant purple (#8b5cf6)
  primaryHover: colors.primary[400], // Brighter on hover
  primaryActive: colors.primary[600], // Deeper on active
  primaryLight: colors.primary[900], // Very dark purple for backgrounds

  secondary: colors.secondary[500], // Neon pink (#d946ef)
  secondaryHover: colors.secondary[400], // Brighter pink on hover
  secondaryActive: colors.secondary[600], // Deeper pink on active
  secondaryLight: colors.secondary[900], // Very dark pink for backgrounds

  // Status colors - Bright neon for visibility
  success: colors.success[500], // Bright green
  successLight: colors.success[900],
  successDark: colors.success[400],

  error: colors.error[500], // Vibrant red
  errorLight: colors.error[900],
  errorDark: colors.error[400],

  warning: colors.warning[500], // Bright orange
  warningLight: colors.warning[900],
  warningDark: colors.warning[400],

  info: colors.info[500], // Electric cyan
  infoLight: colors.info[900],
  infoDark: colors.info[400],

  // Interactive elements - Neon glow effects
  hover: 'rgba(139, 92, 246, 0.1)', // Purple glow on hover
  active: 'rgba(139, 92, 246, 0.2)', // Stronger purple glow
  focus: colors.primary[500], // Bright purple focus
  disabled: colors.gray[800],

  // Specific component colors - Neon style
  card: {
    background: colors.gray[900], // Dark purple background
    border: colors.gray[700], // Subtle purple border
    shadow: 'rgba(139, 92, 246, 0.3)', // Purple shadow/glow
  },

  input: {
    background: colors.gray[800], // Slightly lighter than card
    border: colors.gray[700], // Purple-tinted border
    placeholder: colors.gray[500], // Readable placeholder
    disabled: colors.gray[800],
  },

  button: {
    primary: colors.primary[500], // Vibrant purple button
    primaryHover: colors.primary[400], // Brighter on hover
    primaryText: colors.white, // High contrast text
  },

  // Code syntax highlighting - Neon colors
  code: {
    background: colors.gray[900],
    text: colors.gray[100],
    comment: colors.gray[500],
    keyword: colors.primary[400], // Purple keywords
    string: colors.success[400], // Green strings
    number: colors.warning[400], // Orange numbers
    function: colors.secondary[400], // Pink functions
  },
} as const;

/**
 * Theme type definition - union of light and dark themes
 */
export type LightTheme = typeof lightTheme;
export type DarkTheme = typeof darkTheme;
export type Theme = LightTheme | DarkTheme;
export type ThemeMode = 'light' | 'dark';

/**
 * Get theme by mode
 */
export function getTheme(mode: ThemeMode): Theme {
  return mode === 'light' ? lightTheme : darkTheme;
}
