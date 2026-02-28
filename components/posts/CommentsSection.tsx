'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import Comment from '@/components/posts/Comment';
import MentionDropdown from '@/components/posts/MentionDropdown';
import { useMentions } from '@/hooks';
import { computeCaretDropdownPosition } from '@/lib/utils/mention';
import type { CommentData } from '@/hooks/usePostDetail';
import type { SortOption } from '@/hooks/usePostDetail';
import type { PostType } from '@/lib/types/post.types';

interface CommentsSectionProps {
  comments: CommentData[];
  commentsCount: number;
  postType: PostType;
  newComment: string;
  sortBy: SortOption;
  isSubmitting: boolean;
  onNewCommentChange: (value: string) => void;
  onSortChange: (sort: SortOption) => void;
  onCommentSubmit: () => void;
  onReply: (commentId: string, content: string) => void;
  onVote: (commentId: string, type: 'up' | 'down') => void;
  onDelete: (commentId: string) => void;
  onEdit: (commentId: string, content: string) => void;
}

export default function CommentsSection({
  comments,
  commentsCount,
  postType,
  newComment,
  sortBy,
  isSubmitting,
  onNewCommentChange,
  onSortChange,
  onCommentSubmit,
  onReply,
  onVote,
  onDelete,
  onEdit,
}: CommentsSectionProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: -12, left: 0 });

  // Initialize mentions hook
  const {
    showDropdown,
    suggestions,
    isLoading,
    selectedIndex,
    handleTextChange,
    handleUserSelect,
    handleKeyDown,
  } = useMentions({
    minChars: 2,
    maxSuggestions: 5,
    debounceDelay: 300,
  });

  /**
   * Handle text change with mention detection
   */
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const cursorPos = e.target.selectionStart;

    onNewCommentChange(value);
    handleTextChange(value, cursorPos);
  };

  // Compute caret position to align dropdown horizontally with the current @ mention
  const updateDropdownPosition = () => {
    if (!textareaRef.current) return;

    const pos = computeCaretDropdownPosition(textareaRef.current, 256, 0);
    setDropdownPosition(pos);
  };

  useEffect(() => {
    if (showDropdown) {
      updateDropdownPosition();
    }
  }, [showDropdown, newComment]);

  /**
   * Handle keyboard events for mention navigation
   */
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const result = handleKeyDown(e, newComment);

    if (result.shouldPrevent) {
      if (result.newText !== undefined && result.newCursorPos !== undefined) {
        // User selected a mention
        onNewCommentChange(result.newText);

        // Set cursor position after state update
        setTimeout(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = result.newCursorPos!;
            textareaRef.current.selectionEnd = result.newCursorPos!;
            textareaRef.current.focus();
          }
        }, 0);
      }
    }
  };

  /**
   * Handle user selection from dropdown
   */
  const handleMentionSelect = (user: any) => {
    const result = handleUserSelect(user, newComment);
    onNewCommentChange(result.newText);

    // Set cursor position after state update
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = result.newCursorPos;
        textareaRef.current.selectionEnd = result.newCursorPos;
        textareaRef.current.focus();
      }
    }, 0);
  };

  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl">
      <h2 className="text-base sm:text-lg md:text-xl font-bold text-base-content mb-3 sm:mb-4">
        {commentsCount} {postType === 'QUESTION' ? 'Answers' : 'Comments'}
      </h2>

      {/* Sort Options */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-base-300 overflow-x-auto">
        {(['best', 'newest', 'oldest'] as const).map((sort) => (
          <Button
            key={sort}
            onClick={() => onSortChange(sort)}
            variant={sortBy === sort ? 'primary' : 'ghost'}
            size="sm"
            className="capitalize whitespace-nowrap"
          >
            {sort}
          </Button>
        ))}
      </div>

      {/* Add Comment */}
      <div className="mb-4 sm:mb-6 relative">
        <textarea
          ref={textareaRef}
          value={newComment}
          onChange={handleChange}
          onKeyDown={handleKeyPress}
          placeholder={`Write your ${postType === 'QUESTION' ? 'answer' : 'comment'}... (Type @ to mention users)`}
          rows={4}
          className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-base-200 text-base-content text-sm sm:text-base rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-base-content/50"
        />

        {/* Mention Dropdown */}
        {showDropdown && (
          <MentionDropdown
            users={suggestions}
            isLoading={isLoading}
            selectedIndex={selectedIndex}
            position={dropdownPosition}
            onSelect={handleMentionSelect}
            query=""
          />
        )}

        <div className="flex justify-end gap-2 sm:gap-3 mt-2 sm:mt-3">
          <Button
            onClick={onCommentSubmit}
            disabled={isSubmitting || !newComment.trim()}
            variant="primary"
            loading={isSubmitting}
          >
            {isSubmitting ? 'Posting...' : `Post ${postType === 'QUESTION' ? 'Answer' : 'Comment'}`}
          </Button>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4 sm:space-y-6">
        {comments.map((comment) => (
          <Comment
            key={comment.id}
            id={comment.id}
            content={comment.content}
            author={comment.author}
            likeCount={comment.likeCount}
            dislikeCount={comment.dislikeCount}
            createdAt={comment.createdAt}
            isAccepted={comment.isAccepted}
            replies={comment.replies}
            onReply={onReply}
            onVote={onVote}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}
