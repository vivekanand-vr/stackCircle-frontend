/**
 * Theme Configuration System
 * Centralized color management for the application
 */

export interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  bgBase: string;
  bgSecondary: string;
  bgTertiary: string;
  textBase: string;
  textSecondary: string;
  border: string;
  imgBorder: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  light: ColorScheme;
  dark: ColorScheme;
}

// Convert hex to RGB string for CSS variables
export const hexToRgb = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0 0 0';
  return `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`;
};

// Default Purple Theme (Original)
export const PURPLE_THEME: Theme = {
  id: 'purple',
  name: 'Royal Purple',
  description: 'Elegant monochromatic purple palette',
  light: {
    primary: '#523f9e',
    secondary: '#7465b1',
    accent: '#978bc4',
    bgBase: '#ffffff',
    bgSecondary: '#faf9fd',
    bgTertiary: '#f5f3fa',
    textBase: '#1f193e',
    textSecondary: '#523f9e',
    border: '#ebe8f5',
    imgBorder: '#523f9e',
    success: '#22c55e',
    warning: '#fb923c',
    error: '#ef4444',
    info: '#7465b1',
  },
  dark: {
    primary: '#978bc4',
    secondary: '#7465b1',
    accent: '#523f9e',
    bgBase: '#140f23',
    bgSecondary: '#1f1932',
    bgTertiary: '#2d2346',
    textBase: '#f5f3fa',
    textSecondary: '#978bc4',
    border: '#413264',
    imgBorder: '#978bc4',
    success: '#22c55e',
    warning: '#fb923c',
    error: '#ef4444',
    info: '#3b82f6',
  },
};

// Ocean Blue Theme
export const OCEAN_THEME: Theme = {
  id: 'ocean',
  name: 'Ocean Blue',
  description: 'Calm and professional blue tones',
  light: {
    primary: '#0ea5e9',
    secondary: '#38bdf8',
    accent: '#7dd3fc',
    bgBase: '#ffffff',
    bgSecondary: '#f0f9ff',
    bgTertiary: '#e0f2fe',
    textBase: '#0c4a6e',
    textSecondary: '#0369a1',
    border: '#bae6fd',
    imgBorder: '#0ea5e9',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9',
  },
  dark: {
    primary: '#38bdf8',
    secondary: '#0ea5e9',
    accent: '#075985',
    bgBase: '#0c1821',
    bgSecondary: '#164e63',
    bgTertiary: '#155e75',
    textBase: '#f0f9ff',
    textSecondary: '#7dd3fc',
    border: '#0e7490',
    imgBorder: '#38bdf8',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#38bdf8',
  },
};

// Forest Green Theme
export const FOREST_THEME: Theme = {
  id: 'forest',
  name: 'Forest Green',
  description: 'Natural and refreshing green palette',
  light: {
    primary: '#059669',
    secondary: '#10b981',
    accent: '#34d399',
    bgBase: '#ffffff',
    bgSecondary: '#f0fdf4',
    bgTertiary: '#dcfce7',
    textBase: '#064e3b',
    textSecondary: '#047857',
    border: '#bbf7d0',
    imgBorder: '#059669',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#06b6d4',
  },
  dark: {
    primary: '#34d399',
    secondary: '#10b981',
    accent: '#047857',
    bgBase: '#0a1f19',
    bgSecondary: '#14532d',
    bgTertiary: '#166534',
    textBase: '#f0fdf4',
    textSecondary: '#6ee7b7',
    border: '#15803d',
    imgBorder: '#34d399',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#06b6d4',
  },
};

// Sunset Orange Theme
export const SUNSET_THEME: Theme = {
  id: 'sunset',
  name: 'Sunset Orange',
  description: 'Warm and energetic orange hues',
  light: {
    primary: '#ea580c',
    secondary: '#f97316',
    accent: '#fb923c',
    bgBase: '#ffffff',
    bgSecondary: '#fff7ed',
    bgTertiary: '#ffedd5',
    textBase: '#7c2d12',
    textSecondary: '#c2410c',
    border: '#fed7aa',
    imgBorder: '#ea580c',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  dark: {
    primary: '#fb923c',
    secondary: '#f97316',
    accent: '#c2410c',
    bgBase: '#1c1410',
    bgSecondary: '#431407',
    bgTertiary: '#7c2d12',
    textBase: '#fff7ed',
    textSecondary: '#fdba74',
    border: '#9a3412',
    imgBorder: '#fb923c',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
};

// Rose Pink Theme
export const ROSE_THEME: Theme = {
  id: 'rose',
  name: 'Rose Pink',
  description: 'Elegant and modern pink tones',
  light: {
    primary: '#e11d48',
    secondary: '#f43f5e',
    accent: '#fb7185',
    bgBase: '#ffffff',
    bgSecondary: '#fff1f2',
    bgTertiary: '#ffe4e6',
    textBase: '#881337',
    textSecondary: '#be123c',
    border: '#fecdd3',
    imgBorder: '#e11d48',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#ec4899',
  },
  dark: {
    primary: '#fb7185',
    secondary: '#f43f5e',
    accent: '#be123c',
    bgBase: '#1a0c12',
    bgSecondary: '#4c0519',
    bgTertiary: '#881337',
    textBase: '#fff1f2',
    textSecondary: '#fda4af',
    border: '#9f1239',
    imgBorder: '#fb7185',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#ec4899',
  },
};

// Midnight Theme (Dark Blue/Purple)
export const MIDNIGHT_THEME: Theme = {
  id: 'midnight',
  name: 'Midnight',
  description: 'Deep and sophisticated dark blues',
  light: {
    primary: '#4338ca',
    secondary: '#6366f1',
    accent: '#818cf8',
    bgBase: '#ffffff',
    bgSecondary: '#eef2ff',
    bgTertiary: '#e0e7ff',
    textBase: '#1e1b4b',
    textSecondary: '#3730a3',
    border: '#c7d2fe',
    imgBorder: '#4338ca',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#6366f1',
  },
  dark: {
    primary: '#818cf8',
    secondary: '#6366f1',
    accent: '#3730a3',
    bgBase: '#0f0e1e',
    bgSecondary: '#1e1b4b',
    bgTertiary: '#312e81',
    textBase: '#eef2ff',
    textSecondary: '#a5b4fc',
    border: '#4338ca',
    imgBorder: '#818cf8',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#818cf8',
  },
};

// Monochrome Theme
export const MONOCHROME_THEME: Theme = {
  id: 'monochrome',
  name: 'Monochrome',
  description: 'Classic black and white',
  light: {
    primary: '#18181b',
    secondary: '#3f3f46',
    accent: '#71717a',
    bgBase: '#ffffff',
    bgSecondary: '#fafafa',
    bgTertiary: '#f4f4f5',
    textBase: '#09090b',
    textSecondary: '#27272a',
    border: '#e4e4e7',
    imgBorder: '#18181b',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  dark: {
    primary: '#e4e4e7',
    secondary: '#a1a1aa',
    accent: '#71717a',
    bgBase: '#09090b',
    bgSecondary: '#18181b',
    bgTertiary: '#27272a',
    textBase: '#fafafa',
    textSecondary: '#d4d4d8',
    border: '#3f3f46',
    imgBorder: '#e4e4e7',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
};

// All available themes
export const PRESET_THEMES: Theme[] = [
  PURPLE_THEME,
  OCEAN_THEME,
  FOREST_THEME,
  SUNSET_THEME,
  ROSE_THEME,
  MIDNIGHT_THEME,
  MONOCHROME_THEME,
];

// Get theme by ID
export const getThemeById = (id: string): Theme | undefined => {
  return PRESET_THEMES.find((theme) => theme.id === id);
};

// Default theme
export const DEFAULT_THEME = PURPLE_THEME;
