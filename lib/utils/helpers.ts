import { API_CONFIG } from '@/config/env';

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

export { getImageUrl };
