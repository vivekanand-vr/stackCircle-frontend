/**
 * Environment Configuration
 * 
 * Centralized configuration for environment variables and app settings
 * 
 * Notification System:
 * - Primary: WebSocket for real-time updates (configurable via SOCKET_CONFIG)
 * - Fallback: Smart polling when WebSocket is disabled/disconnected (NOTIFICATION_POLLING_CONFIG)
 * - Smart polling features:
 *   • Only active when WebSocket is unavailable
 *   • Pauses when browser tab is hidden (saves resources)
 *   • Resumes and refetches when tab becomes visible
 *   • Default interval: 3 minutes (configurable)
 * 
 * WebSocket Configuration:
 * - To disable WebSocket: Set NEXT_PUBLIC_SOCKET_ENABLED=false in .env.local
 * - To change socket URL: Set NEXT_PUBLIC_SOCKET_URL in .env.local
 * - Default behavior: WebSocket is ENABLED and attempts 3 reconnections before stopping
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api',
  TIMEOUT: 30000, // 30 seconds
  VERSION: 'v1',
} as const;

// WebSocket Configuration
export const SOCKET_CONFIG = {
  ENABLED: process.env.NEXT_PUBLIC_SOCKET_ENABLED !== 'false', // Set to 'false' to disable
  URL: process.env.NEXT_PUBLIC_SOCKET_URL || 
       (process.env.NEXT_PUBLIC_API_BASE_URL?.replace('/api', '') || 'http://localhost:8000'),
  RECONNECTION: true,
  RECONNECTION_DELAY: 2000, // 2 seconds
  RECONNECTION_DELAY_MAX: 10000, // 10 seconds max
  RECONNECTION_ATTEMPTS: 3, // Only 3 attempts to avoid excessive requests
  TIMEOUT: 10000, // 10 seconds connection timeout
  TRANSPORTS: ['websocket', 'polling'] as const,
} as const;

// Notification Polling Configuration (Fallback when WebSocket is disabled/disconnected)
export const NOTIFICATION_POLLING_CONFIG = {
  ENABLED: true, // Smart polling - only active when WebSocket is off
  INTERVAL: 3 * 60 * 1000, // 3 minutes (in milliseconds)
  PAUSE_WHEN_HIDDEN: true, // Pause polling when tab is hidden (Page Visibility API)
  REFETCH_ON_VISIBLE: true, // Refetch immediately when tab becomes visible
} as const;

// App Configuration
export const APP_CONFIG = {
  NAME: process.env.NEXT_PUBLIC_APP_NAME || 'StackCircle',
  URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  DESCRIPTION: 'Technical discussion platform for developers',
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'codediscuss_access_token',
  REFRESH_TOKEN: 'codediscuss_refresh_token',
  USER_DATA: 'codediscuss_user',
  THEME: 'codediscuss_theme',
  REMEMBER_ME: 'codediscuss_remember_me',
} as const;

// Cookie Configuration
export const COOKIE_CONFIG = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  MAX_AGE: {
    ACCESS_TOKEN: 15 * 60, // 15 minutes in seconds
    REFRESH_TOKEN: 7 * 24 * 60 * 60, // 7 days in seconds
  },
  OPTIONS: {
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
  },
} as const;

// API Rate Limiting
export const RATE_LIMIT = {
  MAX_REQUESTS: 100,
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  LIMIT_OPTIONS: [10, 20, 50, 100],
  MAX_LIMIT: 100,
} as const;

// File Upload
export const UPLOAD_CONFIG = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_FILE_SIZE: 25 * 1024 * 1024, // 25MB
  MAX_IMAGES_PER_POST: 10,
  MAX_FILES_PER_POST: 5,
  ALLOWED_IMAGE_TYPES: ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'],
  ALLOWED_FILE_TYPES: ['application/pdf', 'application/zip', 'text/plain', 'text/markdown'],
} as const;

// Validation
export const VALIDATION = {
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 30,
    PATTERN: /^[a-zA-Z0-9_-]+$/,
    PATTERN_STRICT: /^[a-zA-Z0-9]([a-zA-Z0-9_-]{1,28}[a-zA-Z0-9])?$/,
  },
  PASSWORD: {
    MIN_LENGTH: 8,
    MAX_LENGTH: 128,
    PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  },
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  FULL_NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 50,
    PATTERN: /^[a-zA-Z\s'\-]+$/,
  },
  POST: {
    TITLE: {
      MIN_LENGTH: 10,
      MAX_LENGTH: 300,
    },
    CONTENT: {
      MIN_LENGTH: 50,
      MAX_LENGTH: 50000,
    },
    TAGS: {
      MAX_COUNT: 5,
      MIN_LENGTH: 1,
      MAX_LENGTH: 30,
    },
  },
  COMMENT: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 10000,
  },
  ANNOUNCEMENT: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 500,
  },
} as const;

// Mention Input Configuration
export const MENTION_INPUT_CONFIG = {
  MIN_CHARS: 2, // Minimum characters to trigger mention dropdown
  MAX_SUGGESTIONS: 5, // Maximum number of user suggestions to display
  DEBOUNCE_DELAY: 300, // Debounce delay in milliseconds
  DROPDOWN_WIDTH: 256, // Width of the mention dropdown in pixels
  VERTICAL_OFFSET: 0, // Vertical offset for dropdown positioning
} as const;

//
export const DURATIONS_CONFIG = {
  DEBOUNCE: 500, // 500ms
  TOAST: 4000, // 4 seconds
} as const;

// Feature Flags
export const FEATURES = {
  OAUTH_ENABLED: true,
  TWO_FACTOR_AUTH: false,
  EMAIL_VERIFICATION: true,
  PUSH_NOTIFICATIONS: false,
  WEBSOCKET_NOTIFICATIONS: SOCKET_CONFIG.ENABLED, // Real-time notifications via WebSocket
} as const;
