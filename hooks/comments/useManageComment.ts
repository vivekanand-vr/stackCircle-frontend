/**
 * useManageComment Hook
 * Manages comment actions like vote, delete, edit, and report
 */

import { useEffect, useState } from 'react';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import { toast } from '@/lib/utils/toast';

export function useManageComment(
  commentId: string,
  initialIsLiked?: boolean,
  initialIsDisliked?: boolean
) {
  /**
   * State and handlers for a single comment's management actions. Voting stays UI-only
   * to avoid duplicate network requests; parent hooks own persistence.
   */
  const { user } = useAuth();
  const [userVote, setUserVote] = useState<'like' | 'dislike' | null>(() => {
    if (initialIsLiked) return 'like';
    if (initialIsDisliked) return 'dislike';
    return null;
  });
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');

  /**
   * Sync userVote with latest props (from parent optimistic updates)
   */
  useEffect(() => {
    if (initialIsLiked) {
      setUserVote('like');
    } else if (initialIsDisliked) {
      setUserVote('dislike');
    } else {
      setUserVote(null);
    }
  }, [initialIsLiked, initialIsDisliked]);

  /**
   * Handle vote on comment (UI state only). API is handled by parent hook to avoid double calls.
   */
  const handleVote = (type: 'like' | 'dislike') => {
    if (!user) return;

    if (userVote === type) {
      setUserVote(null);
    } else {
      setUserVote(type);
    }
  };

  /**
   * Handle delete comment
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await CommentService.deleteComment(commentId);
      toast.success('Comment deleted', 'Your comment has been removed');
      return true;
    } catch (error) {
      console.error('Failed to delete comment:', error);
      toast.error('Delete failed', 'Failed to delete comment. Please try again.');
      throw error;
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * Handle edit comment
   */
  const handleEdit = async (content: string) => {
    if (!content.trim() || !user) return;

    setIsEditing(true);
    try {
      await CommentService.updateComment(commentId, {
        content,
        authorId: user.id,
      });
      setEditContent('');
      toast.success('Comment updated', 'Your comment has been updated');
      return true;
    } catch (error) {
      console.error('Failed to edit comment:', error);
      toast.error('Update failed', 'Failed to update comment. Please try again.');
      throw error;
    } finally {
      setIsEditing(false);
    }
  };

  /**
   * Handle report comment
   */
  const handleReport = async (reason: string) => {
    try {
      // TODO: Implement report API when available
      console.log('Report comment:', commentId, reason);
      toast.info('Report submitted', 'Thank you for reporting. We will review this comment.');
      return true;
    } catch (error) {
      console.error('Failed to report comment:', error);
      toast.error('Report failed', 'Failed to submit report. Please try again.');
      throw error;
    }
  };

  return {
    userVote,
    isDeleting,
    isEditing,
    editContent,
    setEditContent,
    handleVote,
    handleDelete,
    handleEdit,
    handleReport,
  };
}
