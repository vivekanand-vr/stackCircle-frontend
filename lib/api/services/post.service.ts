/**
 * Post Service
 * 
 * Handles all post-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';
import type {
  Post,
  PostListItem,
  CreatePostData,
  UpdatePostData,
  PostFilters,
} from '@/lib/types/post.types';

export const PostService = {
  /**
   * Create a new post
   */
  async createPost(data: CreatePostData): Promise<Post> {
    const response = await apiClient.post<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BASE, data);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to create post');
  },

  /**
   * Get all posts with filters
   */
  async getPosts(filters?: PostFilters): Promise<PaginatedResponse<PostListItem>> {
    const params = new URLSearchParams();

    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.sort) params.append('sort', filters.sort);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.tags) params.append('tags', filters.tags);
    if (filters?.categoryId) params.append('categoryId', filters.categoryId);
    if (filters?.authorId) params.append('authorId', filters.authorId);
    if (filters?.search) params.append('search', filters.search);

    const response = await apiClient.get<
      ApiResponse<{ posts: PostListItem[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.POSTS.BASE}?${params.toString()}`);

    if (response.data.success && response.data.data) {
      const { posts, total, page, totalPages } = response.data.data;
      const limit = filters?.limit || 10;

      return {
        items: posts,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      };
    }

    throw new Error(response.data.message || 'Failed to fetch posts');
  },

  /**
   * Get a single post by ID
   */
  async getPostById(id: string): Promise<Post> {
    const response = await apiClient.get<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_ID(id));

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch post');
  },

  /**
   * Get a single post by slug
   */
  async getPostBySlug(slug: string): Promise<Post> {
    const response = await apiClient.get<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_SLUG(slug));

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch post');
  },

  /**
   * Update an existing post
   */
  async updatePost(id: string, data: UpdatePostData): Promise<Post> {
    const response = await apiClient.put<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_ID(id), data);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to update post');
  },

  /**
   * Delete a post
   */
  async deletePost(id: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(API_ENDPOINTS.POSTS.BY_ID(id));

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete post');
    }
  },

  /**
   * React to a post (like/dislike)
   */
  async reactToPost(postId: string, type: 'LIKE' | 'DISLIKE', userId: string): Promise<void> {
    const response = await apiClient.post<ApiResponse<void>>(API_ENDPOINTS.REACTIONS.POST(postId), {
      type,
      userId,
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to react to post');
    }
  },

  /**
   * Remove reaction from a post
   */
  async removeReaction(postId: string, userId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.REACTIONS.POST(postId),
      { data: { userId } }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to remove reaction');
    }
  },

  /**
   * Get top 5 liked posts
   */
  async getTopLikedPosts(): Promise<PostListItem[]> {
    const response = await apiClient.get<ApiResponse<PostListItem[]>>(
      API_ENDPOINTS.POSTS.TOP_LIKED
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch top liked posts');
  },

  /**
   * Get current user's posts with pagination
   */
  async getMyPosts(
    page: number = 1,
    limit: number = 10,
    sort: string = 'newest'
  ): Promise<PaginatedResponse<PostListItem>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    params.append('sort', sort);

    const response = await apiClient.get<
      ApiResponse<{ posts: PostListItem[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.POSTS.MY_POSTS}?${params.toString()}`);

    if (response.data.success && response.data.data) {
      const { posts, total, page: currentPage, totalPages } = response.data.data;

      return {
        items: posts,
        pagination: {
          page: currentPage,
          limit,
          total,
          totalPages,
          hasNext: currentPage < totalPages,
          hasPrev: currentPage > 1,
        },
      };
    }

    throw new Error(response.data.message || 'Failed to fetch my posts');
  },

  /**
   * Bookmark a post
   */
  async bookmarkPost(postId: string): Promise<void> {
    const response = await apiClient.post<ApiResponse<void>>(API_ENDPOINTS.POSTS.BOOKMARK(postId));

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to bookmark post');
    }
  },

  /**
   * Remove bookmark from a post
   */
  async removeBookmark(postId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.POSTS.BOOKMARK(postId)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to remove bookmark');
    }
  },

  /**
   * Get user's bookmarked posts
   */
  async getBookmarkedPosts(): Promise<PostListItem[]> {
    const response = await apiClient.get<ApiResponse<PostListItem[]>>(
      API_ENDPOINTS.USERS.BOOKMARKS
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch bookmarked posts');
  },

  /**
   * Get bookmarked posts with pagination
   */
  async getBookmarks(
    page: number = 1,
    limit: number = 10,
    sort: string = 'newest'
  ): Promise<PaginatedResponse<PostListItem>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    params.append('sort', sort);

    const response = await apiClient.get<
      ApiResponse<{ posts: PostListItem[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.POSTS.BOOKMARKS}?${params.toString()}`);

    if (response.data.success && response.data.data) {
      const { posts, total, page: currentPage, totalPages } = response.data.data;

      return {
        items: posts,
        pagination: {
          page: currentPage,
          limit,
          total,
          totalPages,
          hasNext: currentPage < totalPages,
          hasPrev: currentPage > 1,
        },
      };
    }

    throw new Error(response.data.message || 'Failed to fetch bookmarks');
  },

  /**
   * Check if a post is bookmarked by the current user
   */
  async isPostBookmarked(postId: string): Promise<boolean> {
    try {
      const response = await apiClient.get<ApiResponse<{ isBookmarked: boolean }>>(
        API_ENDPOINTS.POSTS.BOOKMARK_STATUS(postId)
      );

      if (response.data.success && response.data.data) {
        return response.data.data.isBookmarked;
      }

      return false;
    } catch (error) {
      console.error('Failed to check bookmark status:', error);
      return false;
    }
  },
};
