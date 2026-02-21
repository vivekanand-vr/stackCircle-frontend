/**
 * Theme Context
 * 
 * Provides theme state and functions to manage DaisyUI themes
 */

'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { STORAGE_KEYS } from '@/config/env';

// All available DaisyUI themes
export const AVAILABLE_THEMES = [
  'light',
  'dark',
  'cupcake',
  'bumblebee',
  'emerald',
  'corporate',
  'synthwave',
  'retro',
  'cyberpunk',
  'valentine',
  'halloween',
  'garden',
  'forest',
  'aqua',
  'lofi',
  'pastel',
  'fantasy',
  'wireframe',
  'black',
  'luxury',
  'dracula',
  'cmyk',
  'autumn',
  'business',
  'acid',
  'lemonade',
  'night',
  'coffee',
  'winter',
  'dim',
  'nord',
  'sunset',
] as const;

export type DaisyTheme = typeof AVAILABLE_THEMES[number];

interface ThemeContextType {
  currentTheme: DaisyTheme;
  setTheme: (theme: DaisyTheme) => void;
  availableThemes: readonly DaisyTheme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: DaisyTheme;
}

export function ThemeProvider({ children, defaultTheme = 'dark' }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<DaisyTheme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    setMounted(true);
    
    const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME) as DaisyTheme | null;
    if (storedTheme && AVAILABLE_THEMES.includes(storedTheme)) {
      setCurrentTheme(storedTheme);
    }
  }, []);

  // Update theme when it changes
  useEffect(() => {
    if (!mounted) return;

    // Apply theme to document for DaisyUI
    const root = document.documentElement;
    root.setAttribute('data-theme', currentTheme);

    // Update meta theme-color based on theme
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      const darkThemes = ['dark', 'synthwave', 'halloween', 'forest', 'black', 'luxury', 'dracula', 'business', 'night', 'coffee', 'dim'];
      const isDark = darkThemes.includes(currentTheme);
      metaThemeColor.setAttribute(
        'content',
        isDark ? '#0f0b17' : '#ffffff'
      );
    }
  }, [currentTheme, mounted]);

  const setTheme = useCallback((newTheme: DaisyTheme) => {
    setCurrentTheme(newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  }, []);

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    availableThemes: AVAILABLE_THEMES,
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
