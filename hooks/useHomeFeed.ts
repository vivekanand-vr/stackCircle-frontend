/**
 * useHomeFeed Hook
 * Manages state and logic for the home page discussion feed
 */

import { useState, useEffect } from 'react';
import { PostService } from '@/lib/api/services/post.service';
import { PAGINATION } from '@/config/env';
import { useDebounce } from '@/lib/hooks/useDebounce';
import type { PostListItem } from '@/lib/types/post.types';
import type { PostSortBy } from '@/lib/types/common.types';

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

export function useHomeFeed() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<PostSortBy>('for-you');
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [topLikedPosts, setTopLikedPosts] = useState<PostListItem[]>([]);
  const [isLoadingTopPosts, setIsLoadingTopPosts] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Fetch top liked posts
  useEffect(() => {
    const fetchTopLiked = async () => {
      try {
        setIsLoadingTopPosts(true);
        const topPosts = await PostService.getTopLikedPosts();
        setTopLikedPosts(topPosts);
      } catch (error) {
        console.error('Failed to fetch top liked posts:', error);
      } finally {
        setIsLoadingTopPosts(false);
      }
    };

    fetchTopLiked();
  }, []);

  // Fetch posts from API
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        const response = await PostService.getPosts({
          page: currentPage,
          limit: PAGINATION.DEFAULT_LIMIT,
          // Only include sort if it's not 'for-you' (for-you means backend default)
          ...(sortBy !== 'for-you' && { sort: sortBy }),
          search: debouncedSearchTerm || undefined,
        });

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
        setHasMore(response.pagination.hasNext);
      } catch (error: any) {
        console.error('Failed to fetch posts:', error);
        // Keep existing posts or show empty state
        if (currentPage === 1) {
          setPosts([]);
          setHasMore(false);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [sortBy, currentPage, debouncedSearchTerm]);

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
    // Auto-switch to "For You" when searching
    if (search.trim() && sortBy !== 'for-you') {
      setSortBy('for-you');
    }
  };

  return {
    // State
    posts,
    isLoading,
    sortBy,
    currentPage,
    totalPages,
    hasMore,
    topLikedPosts,
    isLoadingTopPosts,
    searchTerm,

    // Handlers
    handleLoadMore,
    handleSortChange,
    handleSearchChange,
  };
}
