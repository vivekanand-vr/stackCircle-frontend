/**
 * useManageComment Hook
 * Manages comment actions like vote, delete, edit, and report
 */

import { useState } from 'react';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import { toast } from '@/lib/utils/toast';

export function useManageComment(
  commentId: string,
  initialIsLiked?: boolean,
  initialIsDisliked?: boolean
) {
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
   * Handle vote on comment
   */
  const handleVote = async (type: 'like' | 'dislike') => {
    if (!user) return;

    try {
      if (userVote === type) {
        // Remove vote
        await CommentService.removeReaction(commentId, user.id);
        setUserVote(null);
      } else {
        // Add or change vote
        const voteType = type === 'like' ? 'LIKE' : 'DISLIKE';
        await CommentService.reactToComment(commentId, voteType, user.id);
        setUserVote(type);
      }
    } catch (error) {
      console.error('Failed to vote on comment:', error);
      toast.error('Vote failed', 'Unable to register your vote. Please try again.');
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
