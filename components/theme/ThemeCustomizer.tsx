/**
 * Theme Customizer Component
 * Advanced UI for customizing application colors and themes
 */

'use client';

import { useState } from 'react';
import { useTheme } from '@/lib/context/ThemeContext';
import { Theme as ColorTheme, ColorScheme } from '@/lib/constants/themes';
import { ThemeManager } from '@/lib/utils/themeManager';
import { Button } from '@/components/ui/Button';
import {
  Palette,
  Download,
  Upload,
  RotateCcw,
  Check,
  Copy,
  X,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react';
import { toast } from '@/lib/utils/toast';

interface ThemeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ThemeCustomizer({ isOpen, onClose }: ThemeCustomizerProps) {
  const { currentTheme, colorTheme, setColorTheme, presetThemes, isCustomTheme, resetToDefault } =
    useTheme();
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [editingTheme, setEditingTheme] = useState<ColorTheme>(colorTheme);
  const [editMode, setEditMode] = useState<'light' | 'dark'>('light');

  if (!isOpen) return null;

  const handlePresetSelect = (theme: ColorTheme) => {
    setEditingTheme(theme);
    setColorTheme(theme);
    toast.success('Theme applied', `${theme.name} theme has been applied successfully!`);
  };

  const handleColorChange = (key: keyof ColorScheme, value: string) => {
    const updatedTheme = {
      ...editingTheme,
      [editMode]: {
        ...editingTheme[editMode],
        [key]: value,
      },
    };
    setEditingTheme(updatedTheme);
  };

  const handleApplyCustom = () => {
    const customTheme: ColorTheme = {
      ...editingTheme,
      id: 'custom-' + Date.now(),
      name: 'Custom Theme',
      description: 'Your custom color scheme',
    };
    setColorTheme(customTheme);
    toast.success('Custom theme applied', 'Your custom colors have been applied!');
  };

  const handleExport = () => {
    const json = ThemeManager.exportTheme(colorTheme);
    navigator.clipboard.writeText(json);
    toast.success('Theme exported', 'Theme configuration copied to clipboard!');
  };

  const handleImport = () => {
    navigator.clipboard.readText().then((text) => {
      const imported = ThemeManager.importTheme(text);
      if (imported) {
        setEditingTheme(imported);
        setColorTheme(imported);
        toast.success('Theme imported', 'Theme has been imported successfully!');
      } else {
        toast.error('Import failed', 'Invalid theme format. Please check the JSON data.');
      }
    });
  };

  const handleReset = () => {
    resetToDefault();
    setEditingTheme(colorTheme);
    toast.success('Theme reset', 'Theme has been reset to default!');
  };

  const ColorInput = ({ label, value, onChange }: any) => (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-lg border-2 border-base-300 cursor-pointer hover:scale-105 transition-transform"
        style={{ backgroundColor: value }}
        onClick={() => document.getElementById(`color-${label}`)?.click()}
      />
      <div className="flex-1">
        <label className="block text-xs font-medium text-base-content/70 mb-1">{label}</label>
        <input
          id={`color-${label}`}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-2 py-1 text-xs bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-4xl bg-base-100 rounded-2xl shadow-2xl z-50 max-h-[90vh] flex flex-col overflow-hidden border border-base-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-base-300 bg-linear-to-r from-primary/10 to-accent/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Palette className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-base-content">Theme Customizer</h2>
              <p className="text-sm text-base-content/60">
                {isCustomTheme ? 'Custom Theme Active' : `${colorTheme.name}`}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-base-200 rounded-lg transition-colors">
            <X className="w-5 h-5 text-base-content/60" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-4 border-b border-base-300 bg-base-200/50">
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'presets'
                ? 'bg-primary text-primary-content shadow-lg'
                : 'bg-base-100 text-base-content/70 hover:bg-base-300'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Preset Themes
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'custom'
                ? 'bg-primary text-primary-content shadow-lg'
                : 'bg-base-100 text-base-content/70 hover:bg-base-300'
            }`}
          >
            <Palette className="w-4 h-4" />
            Custom Colors
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'presets' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {presetThemes.map((theme) => (
                <div
                  key={theme.id}
                  onClick={() => handlePresetSelect(theme)}
                  className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-lg ${
                    colorTheme.id === theme.id
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-base-300 hover:border-primary/50'
                  }`}
                >
                  {colorTheme.id === theme.id && (
                    <div className="absolute top-3 right-3 p-1 bg-primary rounded-full">
                      <Check className="w-4 h-4 text-primary-content" />
                    </div>
                  )}
                  <h3 className="font-bold text-lg mb-1 text-base-content">{theme.name}</h3>
                  <p className="text-sm text-base-content/60 mb-3">{theme.description}</p>

                  {/* Color Preview */}
                  <div className="flex gap-2">
                    <div className="flex-1 space-y-2">
                      <div className="text-xs font-medium text-base-content/70 mb-1">Light</div>
                      <div className="flex gap-1">
                        {['primary', 'secondary', 'accent'].map((key) => (
                          <div
                            key={key}
                            className="h-8 flex-1 rounded border border-base-300"
                            style={{
                              backgroundColor: theme.light[key as keyof ColorScheme],
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="text-xs font-medium text-base-content/70 mb-1">Dark</div>
                      <div className="flex gap-1">
                        {['primary', 'secondary', 'accent'].map((key) => (
                          <div
                            key={key}
                            className="h-8 flex-1 rounded border border-base-300"
                            style={{
                              backgroundColor: theme.dark[key as keyof ColorScheme],
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'custom' && (
            <div className="space-y-6">
              {/* Mode Toggle */}
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => setEditMode('light')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    editMode === 'light'
                      ? 'bg-primary text-primary-content'
                      : 'bg-base-200 text-base-content/70'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  Light Mode
                </button>
                <button
                  onClick={() => setEditMode('dark')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    editMode === 'dark'
                      ? 'bg-primary text-primary-content'
                      : 'bg-base-200 text-base-content/70'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  Dark Mode
                </button>
              </div>

              {/* Color Editors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Primary Colors */}
                <div className="space-y-4">
                  <h3 className="font-bold text-base-content flex items-center gap-2">
                    <div className="w-1 h-6 bg-primary rounded-full" />
                    Primary Colors
                  </h3>
                  <ColorInput
                    label="Primary"
                    value={editingTheme[editMode].primary}
                    onChange={(v: string) => handleColorChange('primary', v)}
                  />
                  <ColorInput
                    label="Secondary"
                    value={editingTheme[editMode].secondary}
                    onChange={(v: string) => handleColorChange('secondary', v)}
                  />
                  <ColorInput
                    label="Accent"
                    value={editingTheme[editMode].accent}
                    onChange={(v: string) => handleColorChange('accent', v)}
                  />
                </div>

                {/* Background Colors */}
                <div className="space-y-4">
                  <h3 className="font-bold text-base-content flex items-center gap-2">
                    <div className="w-1 h-6 bg-secondary rounded-full" />
                    Background Colors
                  </h3>
                  <ColorInput
                    label="Base Background"
                    value={editingTheme[editMode].bgBase}
                    onChange={(v: string) => handleColorChange('bgBase', v)}
                  />
                  <ColorInput
                    label="Secondary Background"
                    value={editingTheme[editMode].bgSecondary}
                    onChange={(v: string) => handleColorChange('bgSecondary', v)}
                  />
                  <ColorInput
                    label="Tertiary Background"
                    value={editingTheme[editMode].bgTertiary}
                    onChange={(v: string) => handleColorChange('bgTertiary', v)}
                  />
                </div>

                {/* Text Colors */}
                <div className="space-y-4">
                  <h3 className="font-bold text-base-content flex items-center gap-2">
                    <div className="w-1 h-6 bg-accent rounded-full" />
                    Text Colors
                  </h3>
                  <ColorInput
                    label="Base Text"
                    value={editingTheme[editMode].textBase}
                    onChange={(v: string) => handleColorChange('textBase', v)}
                  />
                  <ColorInput
                    label="Secondary Text"
                    value={editingTheme[editMode].textSecondary}
                    onChange={(v: string) => handleColorChange('textSecondary', v)}
                  />
                  <ColorInput
                    label="Border"
                    value={editingTheme[editMode].border}
                    onChange={(v: string) => handleColorChange('border', v)}
                  />
                </div>

                {/* Status Colors */}
                <div className="space-y-4">
                  <h3 className="font-bold text-base-content flex items-center gap-2">
                    <div className="w-1 h-6 bg-success rounded-full" />
                    Status Colors
                  </h3>
                  <ColorInput
                    label="Success"
                    value={editingTheme[editMode].success}
                    onChange={(v: string) => handleColorChange('success', v)}
                  />
                  <ColorInput
                    label="Warning"
                    value={editingTheme[editMode].warning}
                    onChange={(v: string) => handleColorChange('warning', v)}
                  />
                  <ColorInput
                    label="Error"
                    value={editingTheme[editMode].error}
                    onChange={(v: string) => handleColorChange('error', v)}
                  />
                  <ColorInput
                    label="Info"
                    value={editingTheme[editMode].info}
                    onChange={(v: string) => handleColorChange('info', v)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-t border-base-300 bg-base-200/50">
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleExport} className="flex items-center gap-2">
              <Copy className="w-4 h-4" />
              Export
            </Button>
            <Button variant="ghost" onClick={handleImport} className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Import
            </Button>
            <Button variant="ghost" onClick={handleReset} className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            {activeTab === 'custom' && (
              <Button
                variant="primary"
                onClick={handleApplyCustom}
                className="flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                Apply Custom Theme
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
