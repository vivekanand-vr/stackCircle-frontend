/**
 * Comment Component
 * Displays a comment with replies, reactions, and actions
 */

'use client';

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, ThumbsDown, MoreVertical, Trash2, Flag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getImageUrl } from '@/lib/utils/helpers';
import { CommentDropdown } from '@/components/posts/CommentDropdown';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { useManageComment } from '@/hooks';
import { useAuth } from '@/lib/context/AuthContext';

interface CommentProps {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    profileImage?: string;
    reputation?: number;
  };
  likeCount: number;
  dislikeCount: number;
  createdAt: string;
  isAccepted?: boolean;
  replies?: CommentProps[];
  isReply?: boolean; // Indicates if this is a nested reply (1st level)
  onReply?: (commentId: string, content: string) => void;
  onVote?: (commentId: string, type: 'up' | 'down') => void;
  onDelete?: (commentId: string) => void;
  onEdit?: (commentId: string, content: string) => void;
}

export default function Comment({
  id,
  content,
  author,
  likeCount,
  dislikeCount,
  createdAt,
  isAccepted,
  replies = [],
  isReply = false,
  onReply,
  onVote,
  onDelete,
  onEdit,
}: CommentProps) {
  const { user } = useAuth();
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [deleteCommentId, setDeleteCommentId] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedContent, setEditedContent] = useState(content);
  const [reportCommentId, setReportCommentId] = useState<string | null>(null);

  const { userVote, isDeleting, isEditing, handleVote, handleDelete, handleEdit, handleReport } =
    useManageComment(id);

  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });
  const isOwnComment = user?.id === author.id;

  const handleVoteClick = (type: 'up' | 'down') => {
    handleVote(type);
    onVote?.(id, type);
  };

  const handleDeleteClick = () => {
    setDeleteCommentId(id);
  };

  const handleConfirmDelete = async () => {
    try {
      await handleDelete();
      onDelete?.(id);
      setDeleteCommentId(null); // Close modal on success
    } catch (error) {
      console.error('Failed to delete comment:', error);
      alert('Failed to delete comment. Please try again.');
    }
  };

  const handleEditClick = () => {
    setIsEditMode(true);
    setEditedContent(content);
    setOpenDropdownId(null);
  };

  const handleSaveEdit = async () => {
    if (editedContent.trim() && editedContent !== content) {
      try {
        await handleEdit(editedContent);
        onEdit?.(id, editedContent);
        setIsEditMode(false);
      } catch (error) {
        console.error('Failed to edit comment:', error);
        alert('Failed to edit comment. Please try again.');
      }
    } else {
      setIsEditMode(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditedContent(content);
  };

  const handleReportClick = () => {
    setReportCommentId(id);
  };

  const handleConfirmReport = async () => {
    try {
      await handleReport('User reported this comment');
      setReportCommentId(null);
      alert('Comment reported successfully. Our moderation team will review it.');
    } catch (error) {
      console.error('Failed to report comment:', error);
      alert('Failed to report comment. Please try again.');
    }
  };

  const handleReplySubmit = () => {
    if (replyContent.trim()) {
      onReply?.(id, replyContent);
      setReplyContent('');
      setShowReplyBox(false);
    }
  };

  // Highlight @mentions in rendered content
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

  return (
    <div className="group relative">
      <div className="bg-base-100 rounded-lg border border-base-300 p-3 sm:p-4 hover:border-primary/30 transition-all">
        {/* Header */}
        <div className="flex items-start justify-between mb-2 sm:mb-3 gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-primary flex items-center justify-center text-base-content text-xs font-semibold border border-img shrink-0">
              {getImageUrl(author.profileImage) ? (
                <img
                  src={getImageUrl(author.profileImage)!}
                  alt={author.username}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span>{author.username[0].toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="text-primary hover:text-primary/80 font-medium text-xs sm:text-sm cursor-pointer truncate">
                  {author.username}
                </span>
                {isAccepted && (
                  <span className="text-xs bg-success/10 text-success px-1.5 sm:px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                    ✓ Accepted
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-base-content/60 flex-wrap">
                {author.reputation !== undefined && (
                  <>
                    <span>{author.reputation} reputation</span>
                    <span>•</span>
                  </>
                )}
                <span>{timeAgo}</span>
              </div>
            </div>
          </div>

          {/* Three-dot Menu */}
          <div className="relative shrink-0">
            <button
              onClick={() => setOpenDropdownId(openDropdownId === id ? null : id)}
              className="text-base-content/60 hover:text-base-content transition-colors p-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {openDropdownId === id && (
              <CommentDropdown
                isOpen={true}
                onClose={() => setOpenDropdownId(null)}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onReport={handleReportClick}
                isOwnComment={isOwnComment}
              />
            )}
          </div>
        </div>

        {/* Comment Content */}
        {!isEditMode ? (
          <div className="text-base-content/80 text-xs sm:text-sm mb-2 sm:mb-3 leading-relaxed wrap-break-word whitespace-pre-wrap">
            {renderWithMentions(content)}
          </div>
        ) : (
          <div className="mb-2 sm:mb-3">
            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              rows={3}
              className="w-full px-2 sm:px-3 py-2 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none text-xs sm:text-sm"
            />
            <div className="flex gap-2 mt-2">
              <Button onClick={handleSaveEdit} variant="primary" size="sm" disabled={isEditing}>
                {isEditing ? 'Saving...' : 'Save'}
              </Button>
              <Button onClick={handleCancelEdit} variant="ghost" size="sm" disabled={isEditing}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Actions & Reactions */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Like Button */}
          <button
            onClick={() => handleVoteClick('up')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-medium ${
              userVote === 'up'
                ? 'bg-primary/10 text-primary border border-primary/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{likeCount}</span>
          </button>

          {/* Dislike Button */}
          <button
            onClick={() => handleVoteClick('down')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-medium ${
              userVote === 'down'
                ? 'bg-error/10 text-error border border-error/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            }`}
          >
            <ThumbsDown className="w-3.5 h-3.5" />
            <span>{dislikeCount}</span>
          </button>

          {/* Reply Button - Only show for top-level comments */}
          {!isReply && (
            <button
              onClick={() => setShowReplyBox(!showReplyBox)}
              className="text-base-content/60 hover:text-primary text-xs font-medium transition-colors px-2"
            >
              Reply
            </button>
          )}
        </div>

        {/* Reply Box */}
        {showReplyBox && (
          <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-base-200/50 rounded-lg border border-base-300">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write your reply..."
              rows={3}
              className="w-full px-2 sm:px-3 py-2 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-base-content/50 text-xs sm:text-sm"
            />
            <div className="flex gap-2 mt-2">
              <Button onClick={handleReplySubmit} variant="primary" size="sm">
                Post Reply
              </Button>
              <Button onClick={() => setShowReplyBox(false)} variant="ghost" size="sm">
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Nested Replies - Only render for top-level comments */}
      {!isReply && replies.length > 0 && (
        <div className="mt-2 sm:mt-3 ml-4 sm:ml-6 space-y-2 sm:space-y-3 border-l-2 border-base-300 pl-3 sm:pl-4">
          {replies.map((reply) => (
            <Comment
              key={reply.id}
              {...reply}
              isReply={true}
              onReply={onReply}
              onVote={onVote}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={deleteCommentId !== null}
        onClose={() => setDeleteCommentId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Comment"
        description="Are you sure you want to delete this comment? This action cannot be undone."
        confirmText="Delete Comment"
        cancelText="Cancel"
        variant="danger"
        icon={<Trash2 className="w-4 h-4" />}
        isLoading={isDeleting}
      />

      {/* Report Confirmation Modal */}
      <ConfirmationModal
        isOpen={reportCommentId !== null}
        onClose={() => setReportCommentId(null)}
        onConfirm={handleConfirmReport}
        title="Report Comment"
        description="Are you sure you want to report this comment? Our moderation team will review it."
        confirmText="Submit Report"
        cancelText="Cancel"
        variant="warning"
        icon={<Flag className="w-4 h-4" />}
        isLoading={false}
      />
    </div>
  );
}
