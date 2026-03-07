/**
 * Comment Service
 * 
 * Handles all comment-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse } from '@/lib/types/common.types';
import type {
  Comment,
  CreateCommentData,
  UpdateCommentData,
} from '@/lib/types/post.types';

export const CommentService = {
  /**
   * Get all comments for a post
   */
  async getCommentsByPost(postId: string): Promise<Comment[]> {
    const response = await apiClient.get<ApiResponse<{ comments: Comment[]; total: number; page: number; totalPages: number }>>(
      API_ENDPOINTS.COMMENTS.BY_POST(postId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data.comments;
    }

    throw new Error(response.data.message || 'Failed to fetch comments');
  },

  /**
   * Get a single comment by ID
   */
  async getCommentById(id: string): Promise<Comment> {
    const response = await apiClient.get<ApiResponse<Comment>>(
      API_ENDPOINTS.COMMENTS.BY_ID(id)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch comment');
  },

  /**
   * Create a new comment
   */
  async createComment(data: CreateCommentData): Promise<Comment> {
    const response = await apiClient.post<ApiResponse<Comment>>(
      API_ENDPOINTS.COMMENTS.BASE,
      data
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to create comment');
  },

  /**
   * Update an existing comment
   */
  async updateComment(id: string, data: UpdateCommentData): Promise<Comment> {
    const response = await apiClient.put<ApiResponse<Comment>>(
      API_ENDPOINTS.COMMENTS.BY_ID(id),
      data
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to update comment');
  },

  /**
   * Delete a comment
   */
  async deleteComment(id: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.COMMENTS.BY_ID(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete comment');
    }
  },

  /**
   * React to a comment (like/dislike)
   */
  async reactToComment(commentId: string, type: 'LIKE' | 'DISLIKE', userId: string): Promise<void> {
    const response = await apiClient.post<ApiResponse<void>>(
      API_ENDPOINTS.REACTIONS.COMMENT_ADD(commentId),
      { type, userId }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to react to comment');
    }
  },

  /**
   * Remove reaction from a comment
   */
  async removeReaction(commentId: string, userId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.REACTIONS.COMMENT_REMOVE(commentId),
      { data: { userId } }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to remove reaction');
    }
  },
};
