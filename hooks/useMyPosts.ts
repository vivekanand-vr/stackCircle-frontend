/**
 * useMyPosts Hook
 * Manages state and logic for the my-posts page
 */

import { useState, useEffect } from 'react';
import { PostService } from '@/lib/api/services/post.service';
import { PAGINATION } from '@/config/env';
import { toast } from '@/lib/utils/toast';
import type { PostListItem } from '@/lib/types/post.types';

interface PostCardData {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    username: string;
    profileImage?: string;
  };
  type: string;
  upvotes: number;
  views: number;
  commentCount: number;
  createdAt: string;
  tags?: string[];
}

export function useMyPosts() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Fetch posts from API
  useEffect(() => {
    const fetchMyPosts = async () => {
      try {
        setIsLoading(true);
        const response = await PostService.getMyPosts(
          currentPage,
          PAGINATION.DEFAULT_LIMIT,
          'newest'
        );

        // Transform API response to match PostCard props
        const transformedPosts: PostCardData[] = response.items.map((post: PostListItem) => ({
          id: post.id,
          title: post.title,
          content: post.content,
          author: post.author,
          type: post.type,
          upvotes: post.likeCount - post.dislikeCount,
          views: post.viewCount,
          commentCount: post.commentCount,
          createdAt: post.createdAt,
          tags: post.tags?.map((pt) => pt.tag.name),
        }));

        if (currentPage === 1) {
          setPosts(transformedPosts);
        } else {
          setPosts((prev) => [...prev, ...transformedPosts]);
        }

        setTotalPages(response.pagination.totalPages);
        setTotal(response.pagination.total);
        setHasMore(response.pagination.hasNext);
      } catch (error: any) {
        console.error('Failed to fetch my posts:', error);
        // Keep existing posts or show empty state
        if (currentPage === 1) {
          setPosts([]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyPosts();
  }, [currentPage]);

  // Load more posts
  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Delete a post
  const handleDeletePost = async (postId: string) => {
    try {
      await PostService.deletePost(postId);
      // Remove the post from the list
      setPosts((prev) => prev.filter((post) => post.id !== postId));
      setTotal((prev) => prev - 1);
      toast.success('Post deleted', 'Your post has been deleted successfully');
    } catch (error: any) {
      console.error('Failed to delete post:', error);
      toast.error('Delete failed', error.message || 'Failed to delete post. Please try again.');
      throw error;
    }
  };

  // Refresh posts list
  const refreshPosts = () => {
    setCurrentPage(1);
  };

  return {
    posts,
    isLoading,
    currentPage,
    totalPages,
    total,
    hasMore,
    handleLoadMore,
    handleDeletePost,
    refreshPosts,
  };
}
