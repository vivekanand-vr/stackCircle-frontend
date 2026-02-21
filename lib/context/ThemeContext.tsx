/**
 * Theme Context
 * 
 * Provides theme state and functions to manage light/dark themes
 */

'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { STORAGE_KEYS } from '@/config/env';

// Available themes
export const AVAILABLE_THEMES = ['light', 'dark'] as const;

export type Theme = typeof AVAILABLE_THEMES[number];

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  availableThemes: readonly Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
}

export function ThemeProvider({ children, defaultTheme = 'dark' }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    setMounted(true);
    
    const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME) as Theme | null;
    if (storedTheme && AVAILABLE_THEMES.includes(storedTheme)) {
      setCurrentTheme(storedTheme);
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

    // Update meta theme-color based on theme
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        currentTheme === 'dark' ? '#0f0b17' : '#ffffff'
      );
    }
  }, [currentTheme, mounted]);

  const setTheme = useCallback((newTheme: Theme) => {
    setCurrentTheme(newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  }, [currentTheme, setTheme]);

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    toggleTheme,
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
