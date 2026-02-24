/**
 * useManageComment Hook
 * Manages comment actions like vote, delete, edit, and report
 */

import { useState } from 'react';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';

export function useManageComment(commentId: string) {
  const { user } = useAuth();
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');

  /**
   * Handle vote on comment
   */
  const handleVote = async (type: 'up' | 'down') => {
    if (!user) return;

    try {
      if (userVote === type) {
        // Remove vote
        await CommentService.removeReaction(commentId, user.id);
        setUserVote(null);
      } else {
        // Add or change vote
        const voteType = type === 'up' ? 'LIKE' : 'DISLIKE';
        await CommentService.reactToComment(commentId, voteType, user.id);
        setUserVote(type);
      }
    } catch (error) {
      console.error('Failed to vote on comment:', error);
    }
  };

  /**
   * Handle delete comment
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await CommentService.deleteComment(commentId);
      return true;
    } catch (error) {
      console.error('Failed to delete comment:', error);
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
      return true;
    } catch (error) {
      console.error('Failed to edit comment:', error);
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
      return true;
    } catch (error) {
      console.error('Failed to report comment:', error);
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
