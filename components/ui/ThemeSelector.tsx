/**
 * ThemeSelector Component
 * Displays all available DaisyUI themes with live preview
 */

'use client';

import React, { useState } from 'react';
import { useTheme, AVAILABLE_THEMES, type DaisyTheme } from '@/lib/context/ThemeContext';

export default function ThemeSelector() {
  const { currentTheme, setTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter themes based on search
  const filteredThemes = AVAILABLE_THEMES.filter(theme =>
    theme.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get theme category/description
  const getThemeDescription = (theme: DaisyTheme): string => {
    const descriptions: Record<string, string> = {
      light: 'Clean and bright default theme',
      dark: 'Dark purple modern theme',
      cupcake: 'Sweet and pastel colors',
      bumblebee: 'Energetic yellow accent',
      emerald: 'Fresh green vibes',
      corporate: 'Professional blue theme',
      synthwave: 'Retro 80s neon',
      retro: 'Vintage warm colors',
      cyberpunk: 'Futuristic neon pink',
      valentine: 'Romantic pink theme',
      halloween: 'Spooky orange and black',
      garden: 'Natural green tones',
      forest: 'Deep forest green',
      aqua: 'Cool water blue',
      lofi: 'Calm and minimal',
      pastel: 'Soft pastel rainbow',
      fantasy: 'Purple fantasy world',
      wireframe: 'Minimal black & white',
      black: 'Pure black theme',
      luxury: 'Elegant gold accents',
      dracula: 'Popular dark theme',
      cmyk: 'Print-inspired colors',
      autumn: 'Warm fall colors',
      business: 'Professional dark',
      acid: 'Bright lime green',
      lemonade: 'Fresh yellow theme',
      night: 'Deep night blue',
      coffee: 'Warm brown tones',
      winter: 'Cool icy blue',
      dim: 'Subtle dark theme',
      nord: 'Nordic blue palette',
      sunset: 'Warm sunset colors',
    };
    return descriptions[theme] || 'Custom theme';
  };

  // Check if theme is dark-based
  const isDarkTheme = (theme: DaisyTheme): boolean => {
    const darkThemes = ['dark', 'synthwave', 'halloween', 'forest', 'black', 'luxury', 'dracula', 'business', 'night', 'coffee', 'dim', 'sunset'];
    return darkThemes.includes(theme);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="form-control">
        <div className="input-group">
          <input
            type="text"
            placeholder="Search themes..."
            className="input input-bordered w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-square">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Current Theme Display */}
      <div className="alert alert-info">
        <svg
          className="w-6 h-6 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div>
          <h3 className="font-bold">Current Theme: {currentTheme}</h3>
          <div className="text-xs">{getThemeDescription(currentTheme)}</div>
        </div>
      </div>

      {/* Theme Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto p-2">
        {filteredThemes.map((theme) => (
          <button
            key={theme}
            onClick={() => setTheme(theme)}
            className={`card bg-base-100 shadow-md hover:shadow-xl transition-all duration-200 ${
              currentTheme === theme ? 'ring-2 ring-primary' : ''
            }`}
            data-theme={theme}
          >
            <div className="card-body p-4">
              {/* Theme Preview Colors */}
              <div className="flex gap-1 mb-2">
                <div className="w-4 h-8 bg-primary rounded"></div>
                <div className="w-4 h-8 bg-secondary rounded"></div>
                <div className="w-4 h-8 bg-accent rounded"></div>
                <div className="w-4 h-8 bg-neutral rounded"></div>
              </div>

              {/* Theme Info */}
              <div className="text-left">
                <h3 className="font-bold text-base-content capitalize flex items-center gap-2">
                  {theme}
                  {currentTheme === theme && (
                    <span className="badge badge-primary badge-sm">Active</span>
                  )}
                  {isDarkTheme(theme) && (
                    <svg
                      className="w-4 h-4 opacity-60"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </svg>
                  )}
                </h3>
                <p className="text-xs text-base-content/60 mt-1">
                  {getThemeDescription(theme)}
                </p>
              </div>

              {/* Sample Components Preview */}
              <div className="flex gap-2 mt-3 flex-wrap">
                <button className="btn btn-xs btn-primary">Button</button>
                <span className="badge badge-secondary badge-sm">Badge</span>
                <div className="w-12 h-2 bg-accent rounded-full"></div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* No Results Message */}
      {filteredThemes.length === 0 && (
        <div className="alert alert-warning">
          <svg
            className="w-6 h-6 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>No themes found matching &quot;{searchQuery}&quot;</span>
        </div>
      )}

      {/* Info Text */}
      <div className="text-sm text-base-content/60 text-center">
        {filteredThemes.length} of {AVAILABLE_THEMES.length} themes available
      </div>
    </div>
  );
}
