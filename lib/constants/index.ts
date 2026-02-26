/**
 * Constants
 *
 * Application-wide constants and enums
 */
import { PostType } from '../types/post.types';

// Post type options
export const POST_TYPE_OPTIONS: Array<{ value: PostType; label: string }> = [
  { value: 'QUESTION' as PostType, label: 'Question' },
  { value: 'PROBLEM' as PostType, label: 'Problem' },
  { value: 'IDEA' as PostType, label: 'Idea' },
  { value: 'TUTORIAL' as PostType, label: 'Tutorial' },
  { value: 'DISCUSSION' as PostType, label: 'Discussion' },
  { value: 'SHOWCASE' as PostType, label: 'Showcase' },
  { value: 'ANNOUNCEMENT' as PostType, label: 'Announcement' },
];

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