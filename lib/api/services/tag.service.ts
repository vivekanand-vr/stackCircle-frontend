/**
 * Tag API Service
 * Handles all tag-related API requests
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';

export interface Tag {
  id: string;
  name: string;
  postCount?: number;
  createdAt?: string;
}

export interface TagsParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'postCount' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface TagsResponse {
  tags: Tag[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export const TagService = {
  /**
   * Get all tags with pagination and filtering
   */
  async getTags(params?: TagsParams): Promise<TagsResponse> {
    const response = await apiClient.get<ApiResponse<TagsResponse>>(API_ENDPOINTS.TAGS.BASE, {
      params,
    });
    return response.data.data!;
  },

  /**
   * Get popular tags
   */
  async getPopularTags(): Promise<Tag[]> {
    const response = await apiClient.get<ApiResponse<{ tags: Tag[] }>>(API_ENDPOINTS.TAGS.POPULAR);
    return response.data.data!.tags;
  },

  /**
   * Get tag by ID
   */
  async getTagById(id: string): Promise<Tag> {
    const response = await apiClient.get<ApiResponse<{ tag: Tag }>>(API_ENDPOINTS.TAGS.BY_ID(id));
    return response.data.data!.tag;
  },

  /**
   * Search tags by query string
   * Returns matching tags for autocomplete
   */
  async searchTags(query: string, limit: number = 10): Promise<Tag[]> {
    const response = await apiClient.get<ApiResponse<{ tags: Tag[] }>>(API_ENDPOINTS.TAGS.SEARCH, {
      params: { q: query, limit },
    });
    return response.data.data?.tags || [];
  },
};
