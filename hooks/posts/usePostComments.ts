import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import type { Comment as CommentType } from '@/lib/types/post.types';

export interface CommentData {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    profileImage?: string;
    reputation?: number;
  };
  likeCount: number;
  dislikeCount: number;
  createdAt: string;
  isAccepted?: boolean;
  isLiked?: boolean;
  isDisliked?: boolean;
  replies?: CommentData[];
}

export type SortOption = 'best' | 'newest' | 'oldest';

export const usePostComments = (postId: string) => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('best');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Transform Comment to CommentData for UI
  const transformComment = useCallback((comment: CommentType): CommentData | null => {
    if (!comment.author) return null;

    return {
      id: comment.id,
      content: comment.content,
      author: {
        id: comment.author.id,
        username: comment.author.username,
        profileImage: comment.author.profileImage || undefined,
        reputation: comment.author.reputation,
      },
      likeCount: comment.likeCount,
      dislikeCount: comment.dislikeCount,
      createdAt: comment.createdAt,
      isLiked: comment.isLiked,
      isDisliked: comment.isDisliked,
      replies: comment.replies?.map(transformComment).filter((r): r is CommentData => r !== null),
    };
  }, []);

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

  // Handle comment vote with optimistic update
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
      const alreadyLiked = !!target?.isLiked;
      const alreadyDisliked = !!target?.isDisliked;
      const isRemoving =
        (type === 'like' && alreadyLiked) || (type === 'dislike' && alreadyDisliked);

      const updateCommentsWithReaction = (items: CommentType[]): CommentType[] =>
        items.map((c) => {
          if (c.id === commentId) {
            let likeCount = c.likeCount;
            let dislikeCount = c.dislikeCount;
            let isLiked = !!c.isLiked;
            let isDisliked = !!c.isDisliked;

            if (type === 'like') {
              if (isLiked) {
                likeCount = Math.max(0, likeCount - 1);
                isLiked = false;
              } else if (isDisliked) {
                likeCount += 1;
                dislikeCount = Math.max(0, dislikeCount - 1);
                isLiked = true;
                isDisliked = false;
              } else {
                likeCount += 1;
                isLiked = true;
                isDisliked = false;
              }
            } else {
              if (isDisliked) {
                dislikeCount = Math.max(0, dislikeCount - 1);
                isDisliked = false;
              } else if (isLiked) {
                dislikeCount += 1;
                likeCount = Math.max(0, likeCount - 1);
                isLiked = false;
                isDisliked = true;
              } else {
                dislikeCount += 1;
                isDisliked = true;
                isLiked = false;
              }
            }

            return {
              ...c,
              likeCount,
              dislikeCount,
              isLiked,
              isDisliked,
            };
          }

          if (c.replies?.length) {
            return { ...c, replies: updateCommentsWithReaction(c.replies) };
          }

          return c;
        });

      try {
        if (isRemoving) {
          await CommentService.removeReaction(commentId, user.id);
        } else {
          await CommentService.reactToComment(
            commentId,
            type === 'like' ? 'LIKE' : 'DISLIKE',
            user.id
          );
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
    .map(transformComment)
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
