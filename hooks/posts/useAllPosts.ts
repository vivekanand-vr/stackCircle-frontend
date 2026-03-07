/**
 * useAllPosts Hook
 * Manages state and logic for the all posts management page (system users only)
 * Includes advanced filtering by tags, author, category, and search
 */

import { useState, useEffect } from 'react';
import { PostService } from '@/lib/api/services/post.service';
import { PAGINATION } from '@/config/env';
import { useDebounce } from '@/hooks/common/useDebounce';
import { transformPostListItems, type PostCardData } from '@/lib/utils/transformers';
import type { PostSortBy } from '@/lib/types/common.types';

export interface PostFilters {
  tags?: string[]; // Array of tag names
  authorId?: string;
  categoryId?: string;
  type?: string;
  search?: string;
}

export function useAllPosts() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<PostSortBy>('newest');
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [filters, setFilters] = useState<PostFilters>({});
  const [searchTerm, setSearchTerm] = useState('');

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Fetch posts from API with filters
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        const response = await PostService.getPosts({
          page: currentPage,
          limit: PAGINATION.DEFAULT_LIMIT,
          sort: sortBy,
          search: debouncedSearchTerm || undefined,
          tags: filters.tags?.join(','), // Convert array to comma-separated string
          authorId: filters.authorId,
          categoryId: filters.categoryId,
          type: filters.type as any,
        });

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
        console.error('Failed to fetch posts:', error);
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

    fetchPosts();
  }, [sortBy, currentPage, debouncedSearchTerm, filters]);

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

  const handleSearchChange = (search: string) => {
    setSearchTerm(search);
    setCurrentPage(1);
    setPosts([]);
  };

  const handleFilterChange = (newFilters: Partial<PostFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
    setPosts([]);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
    setCurrentPage(1);
    setPosts([]);
  };

  const hasActiveFilters = () => {
    return (
      (filters.tags && filters.tags.length > 0) ||
      !!filters.authorId ||
      !!filters.categoryId ||
      !!filters.type ||
      !!searchTerm
    );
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
    searchTerm,
    filters,

    // Handlers
    handleLoadMore,
    handleSortChange,
    handleSearchChange,
    handleFilterChange,
    clearFilters,
    hasActiveFilters,
  };
}
