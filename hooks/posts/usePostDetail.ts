import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { PostService } from '@/lib/api/services/post.service';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import type { Post, Comment as CommentType } from '@/lib/types/post.types';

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

export const usePostDetail = (postId: string) => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  // State
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('best');
  const [userVote, setUserVote] = useState<'like' | 'dislike' | null>(null);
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

  // Fetch post and comments
  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);

      // Fetch post
      const postData = await PostService.getPostById(postId);
      setPost(postData);

      // Set user vote based on backend attributes
      if (postData.isLiked) {
        setUserVote('like');
      } else if (postData.isDisliked) {
        setUserVote('dislike');
      } else {
        setUserVote(null);
      }

      // Fetch comments
      const commentsData = await CommentService.getCommentsByPost(postId);
      setComments(commentsData);
    } catch (error: any) {
      console.error('Failed to fetch post:', error);
      alert(error.message || 'Failed to load post');
      router.push('/feed');
    } finally {
      setIsLoading(false);
    }
  }, [postId, router]);

  // Fetch data on mount
  useEffect(() => {
    if (postId) {
      fetchData();
    }
  }, [postId, fetchData]);

  // Handle post vote
  const handleVote = useCallback(
    async (type: 'like' | 'dislike') => {
      if (!isAuthenticated || !user || !post) {
        alert('Please login to vote');
        router.push('/login');
        return;
      }

      try {
        if (userVote === type) {
          // Remove reaction
          await PostService.removeReaction(post.id, user.id);
          setUserVote(null);
          // Update local state
          setPost({
            ...post,
            likeCount: type === 'like' ? post.likeCount - 1 : post.likeCount,
            dislikeCount: type === 'dislike' ? post.dislikeCount - 1 : post.dislikeCount,
            isLiked: false,
            isDisliked: false,
          });
        } else {
          // Add or change reaction
          await PostService.reactToPost(post.id, type === 'like' ? 'LIKE' : 'DISLIKE', user.id);
          const prevVote = userVote;
          setUserVote(type);
          // Update local state
          setPost({
            ...post,
            likeCount:
              type === 'like'
                ? post.likeCount + 1
                : prevVote === 'like'
                  ? post.likeCount - 1
                  : post.likeCount,
            dislikeCount:
              type === 'dislike'
                ? post.dislikeCount + 1
                : prevVote === 'dislike'
                  ? post.dislikeCount - 1
                  : post.dislikeCount,
            isLiked: type === 'like',
            isDisliked: type === 'dislike',
          });
        }
      } catch (error: any) {
        console.error('Failed to vote:', error);
        alert(error.message || 'Failed to vote');
      }
    },
    [isAuthenticated, user, post, userVote, router]
  );

  // Handle comment submission
  const handleCommentSubmit = useCallback(async () => {
    if (!isAuthenticated || !user || !post) {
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
        postId: post.id,
        authorId: user.id,
      });

      setComments([...comments, comment]);
      setNewComment('');

      // Update comment count
      setPost({
        ...post,
        commentCount: post.commentCount + 1,
      });
    } catch (error: any) {
      console.error('Failed to post comment:', error);
      alert(error.message || 'Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  }, [isAuthenticated, user, post, newComment, comments, router]);

  // Handle reply to comment
  const handleReply = useCallback(
    async (commentId: string, content: string) => {
      if (!isAuthenticated || !user || !post) {
        alert('Please login to reply');
        router.push('/login');
        return;
      }

      try {
        await CommentService.createComment({
          content,
          postId: post.id,
          authorId: user.id,
          parentId: commentId,
        });

        // Refresh comments to show the new reply
        const updatedComments = await CommentService.getCommentsByPost(post.id);
        setComments(updatedComments);
      } catch (error: any) {
        console.error('Failed to post reply:', error);
        alert(error.message || 'Failed to post reply');
      }
    },
    [isAuthenticated, user, post, router]
  );

  // Handle comment vote
  const handleCommentVote = useCallback(
    async (commentId: string, type: 'like' | 'dislike') => {
      if (!isAuthenticated || !user || !post) {
        alert('Please login to vote');
        router.push('/login');
        return;
      }

      // Find the current comment to decide add vs remove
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
      const isRemoving = (type === 'like' && alreadyLiked) || (type === 'dislike' && alreadyDisliked);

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
    [isAuthenticated, user, post, router]
  );

  // Handle comment delete
  const handleCommentDelete = useCallback(
    async (commentId: string) => {
      if (!isAuthenticated || !user || !post) {
        return;
      }

      try {
        // Comment is already deleted by the Comment component
        // Just refresh the comments list
        const updatedComments = await CommentService.getCommentsByPost(post.id);
        setComments(updatedComments);

        // Update comment count
        setPost({
          ...post,
          commentCount: Math.max(0, post.commentCount - 1),
        });
      } catch (error: any) {
        console.error('Failed to refresh comments:', error);
      }
    },
    [isAuthenticated, user, post]
  );

  // Handle comment edit
  const handleCommentEdit = useCallback(
    async (commentId: string, content: string) => {
      if (!isAuthenticated || !user || !post) {
        return;
      }

      try {
        // Comment is already updated by the Comment component
        // Just refresh the comments list to show the changes
        const updatedComments = await CommentService.getCommentsByPost(post.id);
        setComments(updatedComments);
      } catch (error: any) {
        console.error('Failed to refresh comments:', error);
      }
    },
    [isAuthenticated, user, post]
  );

  // Get transformed comments for display
  const transformedComments = comments
    .map(transformComment)
    .filter((comment): comment is CommentData => comment !== null);

  return {
    // State
    post,
    comments: transformedComments,
    newComment,
    sortBy,
    userVote,
    isLoading,
    isSubmitting,

    // Setters
    setNewComment,
    setSortBy,

    // Handlers
    handleVote,
    handleCommentSubmit,
    handleReply,
    handleCommentVote,
    handleCommentDelete,
    handleCommentEdit,
  };
};;
