/**
 * User Service
 * 
 * Handles user-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';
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

  /**
   * Get user by ID
   * Endpoint: GET /users/{userId}
   */
  async getUserById(userId: string): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(API_ENDPOINTS.USERS.BY_ID(userId));

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch user');
  },

  /**
   * Get user by username
   * Endpoint: GET /users/username/{username}
   */
  async getUserByUsername(username: string): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(
      API_ENDPOINTS.USERS.BY_USERNAME(username)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch user');
  },

  /**
   * Get all users with pagination and search
   * Endpoint: GET /users?page=1&limit=20&search=query
   */
  async getAllUsers(params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<{ users: User[]; total: number; page: number; totalPages: number }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const response = await apiClient.get<
      ApiResponse<{ users: User[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.USERS.BASE}?${queryParams.toString()}`);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch users');
  },

  /**
   * Get user followers
   * Endpoint: GET /users/{userId}/followers?page=1&limit=20&search=query
   */
  async getFollowers(
    userId: string,
    params?: { page?: number; limit?: number; search?: string }
  ): Promise<{ followers: User[]; total: number; page: number; totalPages: number }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const response = await apiClient.get<
      ApiResponse<{ followers: User[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.USERS.FOLLOWERS(userId)}?${queryParams.toString()}`);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch followers');
  },

  /**
   * Get user following
   * Endpoint: GET /users/{userId}/following?page=1&limit=20&search=query
   */
  async getFollowing(
    userId: string,
    params?: { page?: number; limit?: number; search?: string }
  ): Promise<{ following: User[]; total: number; page: number; totalPages: number }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const response = await apiClient.get<
      ApiResponse<{ following: User[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.USERS.FOLLOWING(userId)}?${queryParams.toString()}`);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch following');
  },

  /**
   * Follow a user
   * Endpoint: POST /users/{userId}/follow
   */
  async followUser(userId: string): Promise<void> {
    const response = await apiClient.post<ApiResponse<void>>(API_ENDPOINTS.USERS.FOLLOW(userId));

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to follow user');
    }
  },

  /**
   * Unfollow a user
   * Endpoint: DELETE /users/{userId}/follow
   */
  async unfollowUser(userId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(API_ENDPOINTS.USERS.FOLLOW(userId));

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to unfollow user');
    }
  },

  /**
   * Toggle post notifications for a followed user
   * Endpoint: PATCH /users/{userId}/follow/notifications
   */
  async toggleFollowNotifications(
    userId: string,
    notifyOnPosts: boolean
  ): Promise<{ notifyOnPosts: boolean }> {
    const response = await apiClient.patch<
      ApiResponse<{
        notifyOnPosts: boolean;
        id: string;
        followerId: string;
        followingId: string;
        createdAt: string;
      }>
    >(API_ENDPOINTS.USERS.FOLLOW_NOTIFICATIONS(userId), { notifyOnPosts });

    if (response.data.success && response.data.data) {
      return { notifyOnPosts: response.data.data.notifyOnPosts };
    }

    throw new Error(response.data.message || 'Failed to toggle notifications');
  },

  /**
   * Check if currently authenticated user is following another user
   * Endpoint: GET /users/{userId}/is-following
   */
  async checkFollowStatus(userId: string): Promise<boolean> {
    const response = await apiClient.get<ApiResponse<{ isFollowing: boolean }>>(
      API_ENDPOINTS.USERS.IS_FOLLOWING(userId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data.isFollowing;
    }

    return false;
  },

  /**
   * Search users for mentioning
   * Endpoint: GET /users/search/mention?q=query&limit=10
   */
  async searchUsersForMention(params: { q: string; limit?: number }): Promise<User[]> {
    const queryParams = new URLSearchParams();
    queryParams.append('q', params.q);
    if (params.limit) queryParams.append('limit', params.limit.toString());

    const response = await apiClient.get<ApiResponse<User[]>>(
      `${API_ENDPOINTS.USERS.MENTION_SEARCH}?${queryParams.toString()}`
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to search users for mention');
  },

  /**
   * Delete user account
   * Endpoint: DELETE /users/{userId}
   */
  async deleteAccount(userId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(API_ENDPOINTS.USERS.BY_ID(userId));

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete account');
    }
  },

  /**
   * Get all my badges
   * Endpoint: GET /users/my-badges
   */
  async getMyBadges(): Promise<User['badges']> {
    const response = await apiClient.get<ApiResponse<{ badges: User['badges'] }>>(
      API_ENDPOINTS.USERS.MY_BADGES
    );

    if (response.data.success && response.data.data) {
      return response.data.data.badges || [];
    }

    throw new Error(response.data.message || 'Failed to fetch badges');
  },
};
