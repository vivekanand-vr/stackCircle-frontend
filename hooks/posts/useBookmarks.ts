/**
 * useBookmarks Hook
 * Manages state and logic for the bookmarks page
 * Includes pagination and sorting
 */

import { useState, useEffect } from 'react';
import { PostService } from '@/lib/api/services/post.service';
import { PAGINATION } from '@/config/env';
import { transformPostListItems, type PostCardData } from '@/lib/utils/transformers';
import type { PostSortBy } from '@/lib/types/common.types';

export function useBookmarks() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<PostSortBy>('newest');
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Fetch bookmarks from API
  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        setIsLoading(true);
        const response = await PostService.getBookmarks(
          currentPage,
          PAGINATION.DEFAULT_LIMIT,
          sortBy
        );

        // Transform API response to match PostCard props
        const transformedPosts = transformPostListItems(response.items);

        if (currentPage === 1) {
          setPosts(transformedPosts);
        } else {
          setPosts((prev) => [...prev, ...transformedPosts]);
        }

        setTotal(response.pagination.total);
        setTotalPages(response.pagination.totalPages);
        setHasMore(response.pagination.hasNext);
      } catch (error: any) {
        console.error('Failed to fetch bookmarks:', error);
        // Keep existing posts or show empty state
        if (currentPage === 1) {
          setPosts([]);
          setTotal(0);
          setHasMore(false);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookmarks();
  }, [sortBy, currentPage]);

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleSortChange = (newSort: PostSortBy) => {
    setSortBy(newSort);
    setCurrentPage(1);
    setPosts([]);
  };

  return {
    // State
    posts,
    isLoading,
    sortBy,
    currentPage,
    totalPages,
    total,
    hasMore,

    // Handlers
    handleLoadMore,
    handleSortChange,
  };
}
