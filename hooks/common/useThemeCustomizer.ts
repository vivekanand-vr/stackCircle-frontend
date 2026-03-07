/**
 * useThemeCustomizer Hook
 * Manages theme customizer state and logic
 */

import { useState, useCallback } from 'react';
import { useTheme } from '@/lib/context/ThemeContext';
import { Theme as ColorTheme, ColorScheme } from '@/lib/constants/themes';
import { ThemeManager } from '@/lib/utils/themeManager';
import { toast } from '@/lib/utils/toast';

export const useThemeCustomizer = () => {
  const { currentTheme, colorTheme, setColorTheme, presetThemes, isCustomTheme, resetToDefault } =
    useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [editingTheme, setEditingTheme] = useState<ColorTheme>(colorTheme);
  const [editMode, setEditMode] = useState<'light' | 'dark'>('light');

  const openCustomizer = useCallback(() => {
    setEditingTheme(colorTheme);
    setIsOpen(true);
  }, [colorTheme]);

  const closeCustomizer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handlePresetSelect = useCallback(
    (theme: ColorTheme) => {
      setEditingTheme(theme);
      setColorTheme(theme);
      toast.success('Theme applied', `${theme.name} theme has been applied successfully!`);
    },
    [setColorTheme]
  );

  const handleColorChange = useCallback(
    (key: keyof ColorScheme, value: string) => {
      setEditingTheme((prev) => ({
        ...prev,
        [editMode]: {
          ...prev[editMode],
          [key]: value,
        },
      }));
    },
    [editMode]
  );

  const handleApplyCustom = useCallback(() => {
    const customTheme: ColorTheme = {
      ...editingTheme,
      id: 'custom-' + Date.now(),
      name: 'Custom Theme',
      description: 'Your custom color scheme',
    };
    setColorTheme(customTheme);
    toast.success('Custom theme applied', 'Your custom colors have been applied!');
  }, [editingTheme, setColorTheme]);

  const handleReset = useCallback(() => {
    resetToDefault();
    setEditingTheme(colorTheme);
    toast.success('Theme reset', 'Theme has been reset to default!');
  }, [resetToDefault, colorTheme]);

  return {
    // State
    isOpen,
    activeTab,
    editingTheme,
    editMode,
    currentTheme,
    colorTheme,
    presetThemes,
    isCustomTheme,
    // Actions
    openCustomizer,
    closeCustomizer,
    setActiveTab,
    setEditMode,
    handlePresetSelect,
    handleColorChange,
    handleApplyCustom,
    handleReset,
  };
};
