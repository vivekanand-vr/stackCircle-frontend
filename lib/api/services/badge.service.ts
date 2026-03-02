/**
 * Badge Service
 *
 * Handles badge-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/lib/types/common.types';
import type {
  Badge,
  UserBadge,
  CreateBadgeData,
  UpdateBadgeData,
  BadgeFilters,
  AwardBadgeData,
  BadgeRequirementType,
} from '@/lib/types/badge.types';

/**
 * Badge API response (matches backend structure)
 */
interface BadgeApiResponse {
  id: string;
  name: string;
  description: string;
  icon?: string | null;
  tier: string;
  requirement: {
    type: string;
    count: number;
  };
  isActive: boolean;
  createdBy?: string;
  updatedBy?: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    users: number;
  };
}

/**
 * Badge list response from API
 */
interface BadgeListResponse {
  badges: BadgeApiResponse[];
  total: number;
  page: number;
  totalPages: number;
}

/**
 * Single badge response from API (create/update operations)
 */
interface BadgeSingleResponse {
  badge: BadgeApiResponse;
}

/**
 * Transform API badge response to frontend Badge type
 */
function transformBadge(apiBadge: BadgeApiResponse): Badge {
  return {
    id: apiBadge.id,
    name: apiBadge.name,
    description: apiBadge.description,
    icon: apiBadge.icon || null,
    tier: apiBadge.tier as Badge['tier'],
    requirement: {
      type: apiBadge.requirement.type as BadgeRequirementType,
      count: apiBadge.requirement.count,
    },
    isActive: apiBadge.isActive,
    createdAt: apiBadge.createdAt,
    updatedAt: apiBadge.updatedAt,
  };
}

export const BadgeService = {
  /**
   * Get all badges with pagination and filters
   * Endpoint: GET /badges
   */
  async getBadges(params?: PaginationParams & BadgeFilters): Promise<PaginatedResponse<Badge>> {
    const response = await apiClient.get<ApiResponse<BadgeListResponse>>(
      API_ENDPOINTS.BADGES.BASE,
      { params }
    );

    if (response.data.success && response.data.data) {
      const { badges, total, page, totalPages } = response.data.data;

      // Transform to PaginatedResponse format
      return {
        items: badges.map(transformBadge),
        pagination: {
          page,
          limit: params?.limit || 20,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      };
    }

    throw new Error(response.data.message || 'Failed to fetch badges');
  },

  /**
   * Get badge by ID
   * Endpoint: GET /badges/:id
   */
  async getBadgeById(id: string): Promise<Badge> {
    const response = await apiClient.get<ApiResponse<BadgeApiResponse>>(
      API_ENDPOINTS.BADGES.BY_ID(id)
    );

    if (response.data.success && response.data.data) {
      return transformBadge(response.data.data);
    }

    throw new Error(response.data.message || 'Failed to fetch badge');
  },

  /**
   * Create a new badge (System users only)
   * Endpoint: POST /badges
   */
  async createBadge(data: CreateBadgeData): Promise<Badge> {
    const response = await apiClient.post<ApiResponse<BadgeSingleResponse>>(
      API_ENDPOINTS.BADGES.BASE,
      data
    );

    if (response.data.success && response.data.data?.badge) {
      return transformBadge(response.data.data.badge);
    }

    throw new Error(response.data.message || 'Failed to create badge');
  },

  /**
   * Update a badge (System users only)
   * Endpoint: PATCH /badges/:id
   */
  async updateBadge(id: string, data: UpdateBadgeData): Promise<Badge> {
    const response = await apiClient.patch<ApiResponse<BadgeSingleResponse>>(
      API_ENDPOINTS.BADGES.BY_ID(id),
      data
    );

    if (response.data.success && response.data.data?.badge) {
      return transformBadge(response.data.data.badge);
    }

    throw new Error(response.data.message || 'Failed to update badge');
  },

  /**
   * Soft delete a badge (System users only)
   * Endpoint: DELETE /badges/:id
   */
  async deleteBadge(id: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(API_ENDPOINTS.BADGES.BY_ID(id));

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete badge');
    }
  },

  /**
   * Hard delete a badge (System users only)
   * Endpoint: DELETE /badges/:id/hard
   */
  async hardDeleteBadge(id: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.BADGES.HARD_DELETE(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to permanently delete badge');
    }
  },

  /**
   * Award a badge to a user (System users only)
   * Endpoint: POST /badges/:badgeId/award
   */
  async awardBadge(badgeId: string, data: AwardBadgeData): Promise<void> {
    const response = await apiClient.post<ApiResponse<void>>(
      API_ENDPOINTS.BADGES.AWARD(badgeId),
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to award badge');
    }
  },

  /**
   * Get user badges
   * Endpoint: GET /users/:userId/badges
   */
  async getUserBadges(userId: string): Promise<UserBadge[]> {
    const response = await apiClient.get<ApiResponse<UserBadge[]>>(
      API_ENDPOINTS.BADGES.USER_BADGES(userId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch user badges');
  },

  /**
   * Upload badge icon
   * Endpoint: POST /badges/icon
   */
  async uploadBadgeIcon(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('icon', file);

    const response = await apiClient.post<ApiResponse<{ iconUrl: string }>>(
      API_ENDPOINTS.BADGES.ICON,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data.iconUrl;
    }

    throw new Error(response.data.message || 'Failed to upload badge icon');
  },

  /**
   * Update badge icon
   * Endpoint: PATCH /badges/icon
   */
  async updateBadgeIcon(file: File, oldIconUrl: string): Promise<string> {
    const formData = new FormData();
    formData.append('icon', file);
    formData.append('oldIconUrl', oldIconUrl);

    const response = await apiClient.patch<ApiResponse<{ iconUrl: string }>>(
      API_ENDPOINTS.BADGES.ICON,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data.iconUrl;
    }

    throw new Error(response.data.message || 'Failed to update badge icon');
  },

  /**
   * Delete badge icon
   * Endpoint: DELETE /badges/icon
   */
  async deleteBadgeIcon(iconUrl: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(API_ENDPOINTS.BADGES.ICON, {
      data: { iconUrl },
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete badge icon');
    }
  },
};
