import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import { transformCommentTree, type CommentData } from '@/lib/utils/transformers';
import type { Comment as CommentType } from '@/lib/types/post.types';

/** Supported sort options for comments UI. */
export type SortOption = 'best' | 'newest' | 'oldest';

/**
 * Hook that owns fetching, transforming, and mutating comments for a post.
 * Provides optimistic voting and delegates network mutations to CommentService.
 */
export const usePostComments = (postId: string) => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('best');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch comments
  const fetchComments = useCallback(async () => {
    if (!postId) return;
    try {
      setIsLoading(true);
      const commentsData = await CommentService.getCommentsByPost(postId);
      setComments(commentsData);
    } catch (error: any) {
      console.error('Failed to fetch comments:', error);
      alert(error.message || 'Failed to load comments');
      router.push('/feed');
    } finally {
      setIsLoading(false);
    }
  }, [postId, router]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  // Handle comment submission
  const handleCommentSubmit = useCallback(async () => {
    if (!isAuthenticated || !user || !postId) {
      alert('Please login to comment');
      router.push('/login');
      return;
    }

    if (!newComment.trim()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const comment = await CommentService.createComment({
        content: newComment,
        postId,
        authorId: user.id,
      });

      setComments((prev) => [...prev, comment]);
      setNewComment('');
    } catch (error: any) {
      console.error('Failed to post comment:', error);
      alert(error.message || 'Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  }, [isAuthenticated, user, postId, newComment, router]);

  // Handle reply to comment
  const handleReply = useCallback(
    async (commentId: string, content: string) => {
      if (!isAuthenticated || !user || !postId) {
        alert('Please login to reply');
        router.push('/login');
        return;
      }

      try {
        await CommentService.createComment({
          content,
          postId,
          authorId: user.id,
          parentId: commentId,
        });

        // Refresh comments to show the new reply
        await fetchComments();
      } catch (error: any) {
        console.error('Failed to post reply:', error);
        alert(error.message || 'Failed to post reply');
      }
    },
    [isAuthenticated, user, postId, router, fetchComments]
  );

  /**
   * Handle comment vote with optimistic counts, collapsing add/remove into a single API call.
   */
  const handleCommentVote = useCallback(
    async (commentId: string, type: 'like' | 'dislike') => {
      if (!isAuthenticated || !user || !postId) {
        alert('Please login to vote');
        router.push('/login');
        return;
      }

      const findComment = (items: CommentType[]): CommentType | undefined => {
        for (const c of items) {
          if (c.id === commentId) return c;
          if (c.replies?.length) {
            const found = findComment(c.replies);
            if (found) return found;
          }
        }
        return undefined;
      };

      const target = findComment(comments);
      if (!target) return;

      const prevLike = !!target.isLiked;
      const prevDislike = !!target.isDisliked;

      const nextLike = type === 'like' ? !prevLike : false;
      const nextDislike = type === 'dislike' ? !prevDislike : false;

      const likeDelta = (nextLike ? 1 : 0) - (prevLike ? 1 : 0);
      const dislikeDelta = (nextDislike ? 1 : 0) - (prevDislike ? 1 : 0);

      const updateCommentsWithReaction = (items: CommentType[]): CommentType[] =>
        items.map((c) => {
          if (c.id === commentId) {
            return {
              ...c,
              likeCount: c.likeCount + likeDelta,
              dislikeCount: c.dislikeCount + dislikeDelta,
              isLiked: nextLike,
              isDisliked: nextDislike,
            };
          }

          if (c.replies?.length) {
            return { ...c, replies: updateCommentsWithReaction(c.replies) };
          }

          return c;
        });

      try {
        if (!nextLike && !nextDislike && (prevLike || prevDislike)) {
          await CommentService.removeReaction(commentId, user.id);
        } else if (nextLike || nextDislike) {
          await CommentService.reactToComment(commentId, nextLike ? 'LIKE' : 'DISLIKE', user.id);
        }

        // Optimistically update local state (handles top-level and nested replies)
        setComments((prev) => updateCommentsWithReaction(prev));
      } catch (error: any) {
        console.error('Failed to vote on comment:', error);
        alert(error.message || 'Failed to vote on comment');
      }
    },
    [isAuthenticated, user, postId, router, comments]
  );

  // Handle comment delete
  const handleCommentDelete = useCallback(
    async (commentId: string) => {
      if (!isAuthenticated || !user || !postId) {
        return;
      }

      try {
        // Comment is already deleted by the Comment component
        // Just refresh the comments list
        await fetchComments();
      } catch (error: any) {
        console.error('Failed to refresh comments:', error);
      }
    },
    [isAuthenticated, user, postId, fetchComments]
  );

  // Handle comment edit
  const handleCommentEdit = useCallback(
    async (commentId: string, content: string) => {
      if (!isAuthenticated || !user || !postId) {
        return;
      }

      try {
        // Comment is already updated by the Comment component
        // Just refresh the comments list to show the changes
        await fetchComments();
      } catch (error: any) {
        console.error('Failed to refresh comments:', error);
      }
    },
    [isAuthenticated, user, postId, fetchComments]
  );

  const transformedComments = comments
    .map((comment) => transformCommentTree(comment))
    .filter((comment): comment is CommentData => comment !== null);

  return {
    comments: transformedComments,
    newComment,
    sortBy,
    isLoading,
    isSubmitting,
    setNewComment,
    setSortBy,
    handleCommentSubmit,
    handleReply,
    handleCommentVote,
    handleCommentDelete,
    handleCommentEdit,
    refetch: fetchComments,
  };
};
