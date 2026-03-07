# Theme Customization System

## Overview

The application now features a comprehensive theme customization system that allows users to:

- Choose from 7 beautiful preset themes
- Create custom color schemes
- Switch between light and dark modes
- Export and import themes
- Real-time preview of changes

## Features

### 🎨 Preset Themes

1. **Royal Purple** (Default) - Elegant monochromatic purple palette
2. **Ocean Blue** - Calm and professional blue tones
3. **Forest Green** - Natural and refreshing green palette
4. **Sunset Orange** - Warm and energetic orange hues
5. **Rose Pink** - Elegant and modern pink tones
6. **Midnight** - Deep and sophisticated dark blues
7. **Monochrome** - Classic black and white

### 🛠️ Custom Colors

Users can customize every aspect of the color scheme:

- **Primary Colors**: Primary, Secondary, Accent
- **Background Colors**: Base, Secondary, Tertiary
- **Text Colors**: Base text, Secondary text, Borders
- **Status Colors**: Success, Warning, Error, Info
- **Separate customization** for both light and dark modes

### 💾 Persistence

- Theme preferences are saved in localStorage
- Custom themes are automatically persisted
- Theme state survives page refreshes

## Usage

### For Users

#### Accessing the Theme Customizer

1. Click the **Palette icon** (🎨) in the navbar (next to the theme toggle)
2. The Theme Customizer modal will open

#### Selecting a Preset Theme

1. Open the Theme Customizer
2. Browse the preset themes in the "Preset Themes" tab
3. Click on any theme card to apply it instantly
4. Visual preview shows both light and dark mode colors

#### Creating a Custom Theme

1. Open the Theme Customizer
2. Switch to the "Custom Colors" tab
3. Toggle between Light Mode and Dark Mode
4. Click on any color square to open the color picker
5. Adjust colors as desired
6. Click "Apply Custom Theme" to save your changes

#### Exporting/Importing Themes

- **Export**: Click the "Export" button to copy the theme JSON to clipboard
- **Import**: Copy a theme JSON, click "Import", and it will be pasted automatically
- **Reset**: Click "Reset" to return to the default Royal Purple theme

### For Developers

#### Theme Configuration

All theme configurations are defined in `/lib/constants/themes.ts`:

```typescript
import { PRESET_THEMES, DEFAULT_THEME, getThemeById } from '@/lib/constants/themes';
```

#### Using the Theme Context

```typescript
import { useTheme } from '@/lib/context/ThemeContext';

function MyComponent() {
  const {
    currentTheme, // 'light' | 'dark'
    colorTheme, // Current color theme object
    setColorTheme, // Function to change color theme
    presetThemes, // Array of all preset themes
    isCustomTheme, // Boolean indicating if current theme is custom
    resetToDefault, // Function to reset to default theme
  } = useTheme();

  // ...
}
```

#### Theme Manager Utilities

```typescript
import { ThemeManager } from '@/lib/utils/themeManager';

// Apply a color scheme
ThemeManager.applyColorScheme(colorScheme);

// Export/Import themes
const json = ThemeManager.exportTheme(theme);
const imported = ThemeManager.importTheme(jsonString);

// Color manipulation
const lighter = ThemeManager.adjustColor('#523f9e', 20);
const contrast = ThemeManager.getContrastColor('#523f9e');
```

#### Creating a New Preset Theme

Add your theme to `/lib/constants/themes.ts`:

```typescript
export const MY_THEME: Theme = {
  id: 'my-theme',
  name: 'My Theme',
  description: 'Description of my theme',
  light: {
    primary: '#hexcolor',
    secondary: '#hexcolor',
    // ... rest of color scheme
  },
  dark: {
    primary: '#hexcolor',
    secondary: '#hexcolor',
    // ... rest of color scheme
  },
};

// Add to PRESET_THEMES array
export const PRESET_THEMES: Theme[] = [
  PURPLE_THEME,
  MY_THEME, // Add your theme here
  // ...
];
```

## Architecture

### File Structure

```
lib/
├── constants/
│   └── themes.ts              # Theme definitions and presets
├── utils/
│   └── themeManager.ts        # Theme application utilities
└── context/
    └── ThemeContext.tsx        # Theme state management

components/
└── theme/
    └── ThemeCustomizer.tsx    # Theme customization UI

app/
└── globals.css                # CSS variables (auto-managed)
```

### How It Works

1. **Theme Definition**: Themes are defined in TypeScript with type safety
2. **Application**: ThemeManager converts hex colors to RGB and applies to CSS variables
3. **Persistence**: Theme choices are saved to localStorage
4. **Real-time Updates**: CSS variables update immediately when theme changes
5. **Context**: ThemeContext provides theme state to all components

### CSS Variables

The system manages these CSS variables automatically:

- `--primary`, `--secondary`, `--accent`
- `--bg-base`, `--bg-secondary`, `--bg-tertiary`
- `--text-base`, `--text-secondary`
- `--border`, `--img-border`
- `--success`, `--warning`, `--error`, `--info`

## Benefits

### For Users

- ✨ Beautiful preset themes to choose from
- 🎨 Full color customization
- 👀 Real-time preview
- 💾 Themes persist across sessions
- 📤 Share themes via export/import

### For Developers

- 🔧 Easy to maintain (centralized theme configuration)
- 🛡️ Type-safe theme definitions
- ♻️ Reusable theme utilities
- 📦 Easy to add new preset themes
- 🎯 Consistent color usage across the app

## Future Enhancements

Potential improvements:

- [ ] Theme marketplace for sharing user-created themes
- [ ] AI-powered color palette generation
- <[ ] Accessibility contrast checker
- [ ] More granular control (fonts, spacing, etc.)
- [ ] Theme categories (Professional, Playful, Minimal, etc.)
- [ ] Color blindness-friendly presets
