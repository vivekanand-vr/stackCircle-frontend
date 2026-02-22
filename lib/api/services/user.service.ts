/**
 * User Service
 * 
 * Handles user-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse } from '@/lib/types/common.types';
import type { User } from '@/lib/types/user.types';

/**
 * Expected response format from GET /users/{userId}/stats:
 * {
 *   "success": true,
 *   "message": "User stats retrieved successfully",
 *   "data": {
 *     "postCount": 42,
 *     "commentCount": 156,
 *     "likesReceived": 89,
 *     "followerCount": 25,
 *     "followingCount": 18
 *   }
 * }
 */
export interface UserStats {
  postCount: number;
  commentCount: number;
  likesReceived: number;
  followerCount: number;
  followingCount: number;
}

/**
 * User update data interface
 */
export interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string | null;
  bio?: string | null;
  location?: string | null;
  website?: string | null;
  githubProfile?: string | null;
  linkedinProfile?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  skills?: string[] | null;
}

export const UserService = {
  /**
   * Get user statistics
   * Endpoint: GET /users/{userId}/stats
   */
  async getUserStats(userId: string): Promise<UserStats> {
    const response = await apiClient.get<ApiResponse<UserStats>>(API_ENDPOINTS.USERS.STATS(userId));

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch user stats');
  },

  /**
   * Update user profile
   * Endpoint: PUT /users/{userId}
   */
  async updateUser(userId: string, data: UpdateUserData): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      API_ENDPOINTS.USERS.BY_ID(userId),
      data
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to update user profile');
  },

  /**
   * Upload profile image
   * Endpoint: POST /users/{userId}/profile-image
   */
  async uploadProfileImage(userId: string, file: File): Promise<User> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<ApiResponse<User>>(
      API_ENDPOINTS.USERS.PROFILE_IMAGE(userId),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to upload profile image');
  },

  /**
   * Delete profile image
   * Endpoint: DELETE /users/{userId}/profile-image
   */
  async deleteProfileImage(userId: string): Promise<User> {
    const response = await apiClient.delete<ApiResponse<User>>(
      API_ENDPOINTS.USERS.PROFILE_IMAGE(userId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to delete profile image');
  },
};
