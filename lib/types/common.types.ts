/**
 * Common TypeScript Types
 * 
 * Shared type definitions used across the application
 */

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: ApiError[];
}

export interface ApiError {
  field?: string;
  message: string;
  code?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}

// Sort and Filter Types
export type SortOrder = 'asc' | 'desc';
export type PostSortBy =
  | 'for-you'
  | 'newest'
  | 'oldest'
  | 'popularity'
  | 'trending'
  | 'most_liked'
  | 'most_commented';
export type CommentSortBy = 'newest' | 'oldest' | 'best' | 'most_liked';

// Status Types
export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

// Theme Types
export type ThemeMode = 'light' | 'dark' | 'system';

// File Upload Types
export interface UploadedFile {
  id: string;
  filename: string;
  filepath: string;
  url: string;
  size: number;
  mimeType: string;
  uploadedAt: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}
