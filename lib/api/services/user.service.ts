/**
 * User Service
 * 
 * Handles user-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse } from '@/lib/types/common.types';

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

export const UserService = {
  /**
   * Get user statistics
   * Endpoint: GET /users/{userId}/stats
   */
  async getUserStats(userId: string): Promise<UserStats> {
    const response = await apiClient.get<ApiResponse<UserStats>>(
      API_ENDPOINTS.USERS.STATS(userId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch user stats');
  },
};
