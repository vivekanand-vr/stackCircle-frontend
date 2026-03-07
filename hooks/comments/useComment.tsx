import { useMemo, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/lib/context/AuthContext';
import { useManageComment } from './useManageComment';
import { useReport } from '../reports/useReport';

interface UseCommentParams {
  id: string;
  content: string;
  authorId: string;
  createdAt: string;
  isLiked?: boolean;
  isDisliked?: boolean;
  onReply?: (commentId: string, content: string) => void;
  onVote?: (commentId: string, type: 'like' | 'dislike') => void;
  onDelete?: (commentId: string) => void;
  onEdit?: (commentId: string, content: string) => void;
}

export function useComment({
  id,
  content,
  authorId,
  createdAt,
  isLiked,
  isDisliked,
  onReply,
  onVote,
  onDelete,
  onEdit,
}: UseCommentParams) {
  const { user } = useAuth();
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedContent, setEditedContent] = useState(content);

  const { userVote, isDeleting, isEditing, handleVote, handleDelete, handleEdit } =
    useManageComment(id, isLiked, isDisliked);

  const {
    isModalOpen: isReportModalOpen,
    isSubmitting: isReportSubmitting,
    error: reportError,
    openModal: openReportModal,
    closeModal: closeReportModal,
    submitReport,
  } = useReport({ commentId: id });

  const timeAgo = useMemo(
    () => formatDistanceToNow(new Date(createdAt), { addSuffix: true }),
    [createdAt]
  );
  // User can manage comment if they own it OR if they are a system user
  const isOwnComment = user?.id === authorId || user?.isSystem === true;

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);
  const closeDropdown = () => setIsDropdownOpen(false);

  const toggleReplyBox = () => setShowReplyBox((prev) => !prev);
  const closeReplyBox = () => setShowReplyBox(false);

  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  const handleVoteClick = (type: 'like' | 'dislike') => {
    handleVote(type);
    onVote?.(id, type);
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
    closeDropdown();
  };

  const handleConfirmDelete = async () => {
    try {
      await handleDelete();
      onDelete?.(id);
      closeDeleteModal();
    } catch (error) {
      console.error('Failed to delete comment:', error);
    }
  };

  const handleEditClick = () => {
    setIsEditMode(true);
    setEditedContent(content);
    closeDropdown();
  };

  const handleSaveEdit = async () => {
    if (editedContent.trim() && editedContent !== content) {
      try {
        await handleEdit(editedContent);
        onEdit?.(id, editedContent);
        setIsEditMode(false);
      } catch (error) {
        console.error('Failed to edit comment:', error);
      }
    } else {
      setIsEditMode(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedContent(content);
    setIsEditMode(false);
  };

  const handleReportClick = () => {
    openReportModal();
    closeDropdown();
  };

  const handleReplySubmit = () => {
    if (replyContent.trim()) {
      onReply?.(id, replyContent);
      setReplyContent('');
      closeReplyBox();
    }
  };

  // TODO: This can be used in other places for posts and descriptions, consider moving to a separate hook or utility
  const renderWithMentions = (text: string) => {
    const parts = text.split(/(@[a-zA-Z0-9_-]+)/g);
    return parts.map((part, idx) => {
      const isMention = /^@[a-zA-Z0-9_-]+$/.test(part);
      if (isMention) {
        return (
          <span
            key={`mention-${idx}`}
            className="text-primary font-semibold bg-primary/10 px-1 rounded"
          >
            {part}
          </span>
        );
      }
      return <span key={`text-${idx}`}>{part}</span>;
    });
  };

  return {
    // derived state
    timeAgo,
    isOwnComment,
    userVote,

    // ui state
    showReplyBox,
    replyContent,
    isDropdownOpen,
    isDeleteModalOpen,
    isEditMode,
    editedContent,
    isReportModalOpen,

    // loading state
    isDeleting,
    isEditing,
    isReportSubmitting,

    // errors
    reportError,

    // state setters
    setReplyContent,
    setEditedContent,

    // actions
    toggleDropdown,
    closeDropdown,
    toggleReplyBox,
    closeReplyBox,
    handleVoteClick,
    handleDeleteClick,
    handleConfirmDelete,
    closeDeleteModal,
    handleEditClick,
    handleSaveEdit,
    handleCancelEdit,
    handleReportClick,
    submitReport,
    closeReportModal,
    handleReplySubmit,
    renderWithMentions,
  };
}
