/**
 * useBookmark Hook
 * Manages bookmark state and actions for a post
 */

import { useState, useCallback } from 'react';
import { PostService } from '@/lib/api/services/post.service';
import { toast } from '@/lib/utils/toast';

interface UseBookmarkProps {
  postId: string;
  initialIsBookmarked?: boolean;
}

interface UseBookmarkReturn {
  isBookmarked: boolean;
  isLoading: boolean;
  toggleBookmark: () => Promise<void>;
}

export function useBookmark({
  postId,
  initialIsBookmarked = false,
}: UseBookmarkProps): UseBookmarkReturn {
  const [isBookmarked, setIsBookmarked] = useState(initialIsBookmarked);
  const [isLoading, setIsLoading] = useState(false);

  const toggleBookmark = useCallback(async () => {
    setIsLoading(true);

    try {
      if (isBookmarked) {
        await PostService.removeBookmark(postId);
        setIsBookmarked(false);
        toast.success('Bookmark removed');
      } else {
        await PostService.bookmarkPost(postId);
        setIsBookmarked(true);
        toast.success('Post bookmarked');
      }
    } catch (error: any) {
      console.error('Failed to toggle bookmark:', error);

      // Handle 409 Conflict error (already bookmarked)
      if (error.response?.status === 409) {
        toast.error(error.response?.data?.message || 'Post already bookmarked');
        // Sync state with server
        setIsBookmarked(true);
      } else {
        toast.error(error.response?.data?.message || 'Failed to update bookmark');
      }
    } finally {
      setIsLoading(false);
    }
  }, [postId, isBookmarked]);

  return {
    isBookmarked,
    isLoading,
    toggleBookmark,
  };
}
