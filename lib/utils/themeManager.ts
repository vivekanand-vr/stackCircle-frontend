/**
 * Theme Manager Utilities
 * Handles dynamic theme application and persistence
 */

import { ColorScheme, Theme, hexToRgb, DEFAULT_THEME } from '@/lib/constants/themes';

const CUSTOM_THEME_KEY = 'custom-theme';
const SELECTED_THEME_KEY = 'selected-theme-id';

export class ThemeManager {
  /**
   * Apply a color scheme to the document root
   */
  static applyColorScheme(scheme: ColorScheme): void {
    const root = document.documentElement;

    // Apply all color variables
    root.style.setProperty('--primary', hexToRgb(scheme.primary));
    root.style.setProperty('--secondary', hexToRgb(scheme.secondary));
    root.style.setProperty('--accent', hexToRgb(scheme.accent));
    root.style.setProperty('--bg-base', hexToRgb(scheme.bgBase));
    root.style.setProperty('--bg-secondary', hexToRgb(scheme.bgSecondary));
    root.style.setProperty('--bg-tertiary', hexToRgb(scheme.bgTertiary));
    root.style.setProperty('--text-base', hexToRgb(scheme.textBase));
    root.style.setProperty('--text-secondary', hexToRgb(scheme.textSecondary));
    root.style.setProperty('--border', hexToRgb(scheme.border));
    root.style.setProperty('--img-border', hexToRgb(scheme.imgBorder));
    root.style.setProperty('--success', hexToRgb(scheme.success));
    root.style.setProperty('--warning', hexToRgb(scheme.warning));
    root.style.setProperty('--error', hexToRgb(scheme.error));
    root.style.setProperty('--info', hexToRgb(scheme.info));
  }

  /**
   * Apply a theme based on current dark mode setting
   */
  static applyTheme(theme: Theme, isDark: boolean): void {
    const scheme = isDark ? theme.dark : theme.light;
    this.applyColorScheme(scheme);
  }

  /**
   * Save custom theme to localStorage
   */
  static saveCustomTheme(theme: Theme): void {
    try {
      localStorage.setItem(CUSTOM_THEME_KEY, JSON.stringify(theme));
    } catch (error) {
      console.error('Failed to save custom theme:', error);
    }
  }

  /**
   * Load custom theme from localStorage
   */
  static loadCustomTheme(): Theme | null {
    try {
      const stored = localStorage.getItem(CUSTOM_THEME_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load custom theme:', error);
    }
    return null;
  }

  /**
   * Save selected theme ID
   */
  static saveSelectedThemeId(themeId: string): void {
    try {
      localStorage.setItem(SELECTED_THEME_KEY, themeId);
    } catch (error) {
      console.error('Failed to save theme ID:', error);
    }
  }

  /**
   * Load selected theme ID
   */
  static loadSelectedThemeId(): string | null {
    try {
      return localStorage.getItem(SELECTED_THEME_KEY);
    } catch (error) {
      console.error('Failed to load theme ID:', error);
    }
    return null;
  }

  /**
   * Clear custom theme
   */
  static clearCustomTheme(): void {
    try {
      localStorage.removeItem(CUSTOM_THEME_KEY);
    } catch (error) {
      console.error('Failed to clear custom theme:', error);
    }
  }

  /**
   * Export theme as JSON
   */
  static exportTheme(theme: Theme): string {
    return JSON.stringify(theme, null, 2);
  }

  /**
   * Import theme from JSON
   */
  static importTheme(json: string): Theme | null {
    try {
      const theme = JSON.parse(json);
      // Validate theme structure
      if (
        theme.id &&
        theme.name &&
        theme.light &&
        theme.dark &&
        this.isValidColorScheme(theme.light) &&
        this.isValidColorScheme(theme.dark)
      ) {
        return theme;
      }
    } catch (error) {
      console.error('Failed to import theme:', error);
    }
    return null;
  }

  /**
   * Validate color scheme structure
   */
  private static isValidColorScheme(scheme: any): boolean {
    const requiredKeys = [
      'primary',
      'secondary',
      'accent',
      'bgBase',
      'bgSecondary',
      'bgTertiary',
      'textBase',
      'textSecondary',
      'border',
      'imgBorder',
      'success',
      'warning',
      'error',
      'info',
    ];

    return requiredKeys.every((key) => typeof scheme[key] === 'string');
  }

  /**
   * Generate a color variant (lighter/darker)
   */
  static adjustColor(hex: string, amount: number): string {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
    const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }

  /**
   * Get contrast color (black or white) based on background
   */
  static getContrastColor(hex: string): string {
    const rgb = parseInt(hex.replace('#', ''), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#000000' : '#ffffff';
  }
}
