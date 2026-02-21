/**
 * Constants
 * 
 * Application-wide constants and enums
 */

import type { PostSortBy, CommentSortBy } from '@/lib/types/common.types';

/**
 * Post Types
 */
export const POST_TYPES = {
  QUESTION: 'QUESTION',
  PROBLEM: 'PROBLEM',
  IDEA: 'IDEA',
  TUTORIAL: 'TUTORIAL',
  DISCUSSION: 'DISCUSSION',
  SHOWCASE: 'SHOWCASE',
  ANNOUNCEMENT: 'ANNOUNCEMENT',
} as const;

export const POST_TYPE_LABELS: Record<string, string> = {
  QUESTION: 'Question',
  PROBLEM: 'Problem',
  IDEA: 'Idea',
  TUTORIAL: 'Tutorial',
  DISCUSSION: 'Discussion',
  SHOWCASE: 'Showcase',
  ANNOUNCEMENT: 'Announcement',
};

/**
 * Post Sort Options
 */
export const POST_SORT_OPTIONS: { value: PostSortBy; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'trending', label: 'Trending' },
  { value: 'most_liked', label: 'Most Liked' },
  { value: 'most_commented', label: 'Most Commented' },
];

/**
 * Comment Sort Options
 */
export const COMMENT_SORT_OPTIONS: { value: CommentSortBy; label: string }[] = [
  { value: 'best', label: 'Best' },
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'most_liked', label: 'Most Liked' },
];

/**
 * User Roles
 */
export const USER_ROLES = {
  USER: 'USER',
  MODERATOR: 'MODERATOR',
  ADMIN: 'ADMIN',
} as const;

export const USER_ROLE_LABELS: Record<string, string> = {
  USER: 'User',
  MODERATOR: 'Moderator',
  ADMIN: 'Admin',
};

/**
 * Reaction Types
 */
export const REACTION_TYPES = {
  LIKE: 'LIKE',
  DISLIKE: 'DISLIKE',
} as const;

/**
 * Routes
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  FEED: '/feed',
  POSTS: '/posts',
  POST_DETAIL: (id: string) => `/posts/${id}`,
  CREATE_POST: '/posts/create',
  EDIT_POST: (id: string) => `/posts/${id}/edit`,
  PROFILE: (username: string) => `/profile/${username}`,
  SETTINGS: '/settings',
  BOOKMARKS: '/bookmarks',
  NOTIFICATIONS: '/notifications',
  SEARCH: '/search',
} as const;

/**
 * Error Messages
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You need to login to access this page.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred.',
} as const;

/**
 * Success Messages
 */
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  REGISTER_SUCCESS: 'Registration successful!',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  POST_CREATED: 'Post created successfully!',
  POST_UPDATED: 'Post updated successfully!',
  POST_DELETED: 'Post deleted successfully!',
  COMMENT_CREATED: 'Comment posted successfully!',
  COMMENT_UPDATED: 'Comment updated successfully!',
  COMMENT_DELETED: 'Comment deleted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
} as const;

/**
 * Local Storage Keys (in addition to those in env.ts)
 */
export const LOCAL_STORAGE_KEYS = {
  DRAFT_POST: 'codediscuss_draft_post',
  DRAFT_COMMENT: 'codediscuss_draft_comment',
  LAST_VISIT: 'codediscuss_last_visit',
  VIEWED_POSTS: 'codediscuss_viewed_posts',
} as const;

/**
 * Regex Patterns
 */
export const PATTERNS = {
  URL: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  USERNAME: /^[a-zA-Z0-9_-]{3,30}$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  HEX_COLOR: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
} as const;

/**
 * Animation Durations (in milliseconds)
 */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

/**
 * Debounce Delays (in milliseconds)
 */
export const DEBOUNCE_DELAY = {
  SEARCH: 300,
  INPUT: 500,
  SCROLL: 100,
} as const;
