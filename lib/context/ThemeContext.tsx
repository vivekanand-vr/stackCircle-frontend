/**
 * Theme Context
 * 
 * Provides theme state and functions to manage light/dark themes and color customization
 */

'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { STORAGE_KEYS } from '@/config/env';
import { Theme as ColorTheme, PRESET_THEMES, DEFAULT_THEME } from '@/lib/constants/themes';
import { ThemeManager } from '@/lib/utils/themeManager';

// Available themes
export const AVAILABLE_THEMES = ['light', 'dark'] as const;

export type Theme = typeof AVAILABLE_THEMES[number];

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  availableThemes: readonly Theme[];
  // Color theme management
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
  presetThemes: ColorTheme[];
  isCustomTheme: boolean;
  resetToDefault: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
}

export function ThemeProvider({ children, defaultTheme = 'dark' }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(DEFAULT_THEME);
  const [isCustomTheme, setIsCustomTheme] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    setMounted(true);
    
    const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME) as Theme | null;
    if (storedTheme && AVAILABLE_THEMES.includes(storedTheme)) {
      setCurrentTheme(storedTheme);
    }

    // Load color theme
    const customTheme = ThemeManager.loadCustomTheme();
    if (customTheme) {
      setColorThemeState(customTheme);
      setIsCustomTheme(true);
    } else {
      const themeId = ThemeManager.loadSelectedThemeId();
      const selectedTheme = PRESET_THEMES.find((t) => t.id === themeId) || DEFAULT_THEME;
      setColorThemeState(selectedTheme);
      setIsCustomTheme(false);
    }
  }, []);

  // Update theme when it changes
  useEffect(() => {
    if (!mounted) return;

    // Apply theme to document
    const root = document.documentElement;
    root.setAttribute('data-theme', currentTheme);
    
    // Add/remove dark class for Tailwind dark mode
    if (currentTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Apply color theme
    ThemeManager.applyTheme(colorTheme, currentTheme === 'dark');

    // Update meta theme-color based on theme
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      const bgColor = currentTheme === 'dark' ? colorTheme.dark.bgBase : colorTheme.light.bgBase;
      metaThemeColor.setAttribute('content', bgColor);
    }
  }, [currentTheme, colorTheme, mounted]);

  const setTheme = useCallback((newTheme: Theme) => {
    setCurrentTheme(newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  }, [currentTheme, setTheme]);

  const setColorTheme = useCallback((theme: ColorTheme) => {
    setColorThemeState(theme);
    
    // Check if it's a custom theme (not in preset themes)
    const isPreset = PRESET_THEMES.some((t) => t.id === theme.id);
    setIsCustomTheme(!isPreset);
    
    if (!isPreset) {
      // Save as custom theme
      ThemeManager.saveCustomTheme(theme);
    } else {
      // Save theme ID and clear custom theme
      ThemeManager.saveSelectedThemeId(theme.id);
      ThemeManager.clearCustomTheme();
    }
  }, []);

  const resetToDefault = useCallback(() => {
    setColorThemeState(DEFAULT_THEME);
    setIsCustomTheme(false);
    ThemeManager.clearCustomTheme();
    ThemeManager.saveSelectedThemeId(DEFAULT_THEME.id);
  }, []);

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    toggleTheme,
    availableThemes: AVAILABLE_THEMES,
    colorTheme,
    setColorTheme,
    presetThemes: PRESET_THEMES,
    isCustomTheme,
    resetToDefault,
  };

  // Prevent flash of unstyled content
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to use theme context
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
