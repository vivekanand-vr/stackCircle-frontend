/**
 * Theme Customizer Component
 * Advanced UI for customizing application colors and themes
 */

'use client';

import { ColorScheme } from '@/lib/constants/themes';
import { Button } from '@/components/ui/Button';
import { Palette, RotateCcw, Check, Copy, Upload, X, Sparkles, Sun, Moon } from 'lucide-react';

interface ThemeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: 'presets' | 'custom';
  setActiveTab: (tab: 'presets' | 'custom') => void;
  editingTheme: any;
  editMode: 'light' | 'dark';
  setEditMode: (mode: 'light' | 'dark') => void;
  colorTheme: any;
  presetThemes: any[];
  isCustomTheme: boolean;
  handlePresetSelect: (theme: any) => void;
  handleColorChange: (key: keyof ColorScheme, value: string) => void;
  handleApplyCustom: () => void;
  handleReset: () => void;
}

export default function ThemeCustomizer({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  editingTheme,
  editMode,
  setEditMode,
  colorTheme,
  presetThemes,
  isCustomTheme,
  handlePresetSelect,
  handleColorChange,
  handleApplyCustom,
  handleReset,
}: ThemeCustomizerProps) {
  if (!isOpen) return null;

  const ColorInput = ({ label, value, onChange }: any) => (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full border-2 border-base-300 cursor-pointer hover:scale-105 transition-transform"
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
          className="w-full px-2 py-1 text-xs bg-base-200 border border-base-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-4xl bg-base-100 rounded-2xl shadow-2xl z-50 max-h-[90vh] flex flex-col overflow-hidden border border-base-300">
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-5 border-b border-base-300 bg-linear-to-r from-primary/10 to-accent/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Palette className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-base-content">Theme Customizer</h2>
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
        <div className="flex gap-2 p-3 sm:p-4 bg-base-200/50 mx-auto">
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex items-center text-sm sm:text-base gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-medium transition-all ${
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
            className={`flex items-center text-sm sm:text-base gap-2 px-3 py-1 sm:px-4 sm:py-2 rounded-lg font-medium transition-all ${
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
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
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
                  <h3 className="font-bold sm:text-lg mb-1 text-base-content">{theme.name}</h3>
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
                  className={`flex items-center text-sm sm:text-base gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-medium transition-all ${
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
                  className={`flex items-center text-sm sm:text-base gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-medium transition-all ${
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
          <Button variant="ghost" onClick={handleReset} className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>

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
                Apply
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
