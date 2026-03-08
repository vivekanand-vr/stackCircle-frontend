import { TourStep } from '@/components/feed/GuidedTour';
import { API_CONFIG, UPLOAD_CONFIG } from '@/config/env';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with conditional logic.
 * @param inputs Class names to merge.
 * @returns Merged class names.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Get the full URL for an image.
 * @param imagePath The path of the image.
 * @returns The full URL of the image or null if the imagePath is not provided.
 */
const getImageUrl = (imagePath: string | null | undefined): string | null => {
  if (!imagePath) return null;
  // If already a full URL, return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  // Remove /api from BASE_URL and append the image path
  const baseUrl = API_CONFIG.BASE_URL.replace('/api', '');
  return `${baseUrl}${imagePath}`;
};

/**
 * Get the initials of a user based on their first name, last name, or username.
 * @param firstName The first name of the user.
 * @param lastName The last name of the user.
 * @param username The username of the user.
 * @returns The initials of the user.
 */
const getInitials = (firstName?: string, lastName?: string, username?: string) => {
  if (firstName && lastName) {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  }
  if (username) {
    return username.slice(0, 2).toUpperCase();
  }
  return 'U';
};

/**
 * Generate markdown syntax for inserting an image.
 * @param url The URL of the image.
 * @param altText Optional alt text for the image.
 * @returns Markdown formatted image string.
 */
const createImageMarkdown = (url: string, altText: string = 'Image'): string => {
  return `\n![${altText}](${url})\n`;
};

/**
 * Creates a full URL from a potentially relative URL using the API base URL.
 * @param relativeUrl The relative or absolute URL.
 * @returns The full URL string.
 */
const createFullUrl = (relativeUrl: string): string => {
  const baseUrl = API_CONFIG.BASE_URL.replace('/api', '');
  return `${baseUrl}${relativeUrl}`;
};

/**
 * Calculate the score (upvotes - downvotes) for a post or comment.
 * @param likeCount Number of likes
 * @param dislikeCount Number of dislikes
 * @returns The calculated score
 */
const calculateScore = (likeCount: number, dislikeCount: number): number => {
  return likeCount - dislikeCount;
};

/**
 * Get the accept attribute string for image file inputs based on allowed types.
 * @returns Comma-separated string of allowed image MIME types.
 */
const getImageAcceptTypes = (): string => {
  return UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES.join(',');
};

/**
 * Format file size in bytes to human-readable format.
 * @param bytes File size in bytes
 * @returns Formatted file size string (e.g., "5 MB")
 */
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Filter tour steps based on screen size
 * Removes steps for elements hidden on mobile
 * @param steps Array of tour steps
 * @param isMobile Boolean indicating if the device is mobile
 * @returns Filtered array of tour steps
 */
export function getFilteredTourSteps(steps: TourStep[], isMobile: boolean): TourStep[] {
  if (!isMobile) return steps;

  // Filter out steps that target elements hidden on mobile
  return steps.filter((step) => {
    // Skip sidebar elements on mobile as they're hidden (lg:block)
    const sidebarTargets = ['user-badges', 'top-posts'];
    if (sidebarTargets.includes(step.target)) return false;
    return true;
  });
}

/**
 * Debounce function to delay execution
 * @param func The function to debounce
 * @param wait The delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function (this: any, ...args: Parameters<T>) {
    const context = this;
    
    if (timeout) clearTimeout(timeout);
    
    timeout = setTimeout(() => {
      func.apply(context, args);
    }, wait);
  };
}

export {
  getImageUrl,
  getInitials,
  createImageMarkdown,
  createFullUrl,
  calculateScore,
  getImageAcceptTypes,
  formatFileSize,
};
