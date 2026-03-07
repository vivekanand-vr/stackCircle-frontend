/**
 * CommentInput Component
 * Reusable textarea with mention support for comments, replies, and edits
 */

'use client';

import React, { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import MentionDropdown from '@/components/posts/MentionDropdown';
import { useMentionInput } from '@/hooks/mentions/useMentionInput';
import { MENTION_INPUT_CONFIG } from '@/config/env';

interface CommentInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onCancel?: () => void;
  placeholder?: string;
  rows?: number;
  submitText?: string;
  submitDisabled?: boolean;
  submitLoading?: boolean;
  showCancel?: boolean;
  minChars?: number;
  maxSuggestions?: number;
  debounceDelay?: number;
  dropdownWidth?: number;
  verticalOffset?: number;
  className?: string;
  wrapperClassName?: string;
}

export default function CommentInput({
  value,
  onChange,
  onSubmit,
  onCancel,
  placeholder = 'Write your comment...',
  rows = 4,
  submitText = 'Submit',
  submitDisabled = false,
  submitLoading = false,
  showCancel = false,
  minChars = MENTION_INPUT_CONFIG.MIN_CHARS,
  maxSuggestions = MENTION_INPUT_CONFIG.MAX_SUGGESTIONS,
  debounceDelay = MENTION_INPUT_CONFIG.DEBOUNCE_DELAY,
  dropdownWidth = MENTION_INPUT_CONFIG.DROPDOWN_WIDTH,
  verticalOffset = MENTION_INPUT_CONFIG.VERTICAL_OFFSET,
  className = '',
  wrapperClassName = '',
}: CommentInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const {
    showDropdown,
    suggestions,
    isLoading,
    selectedIndex,
    dropdownPosition,
    handleChange,
    handleKeyPress,
    handleMentionSelect,
    updateDropdownPosition,
  } = useMentionInput({
    textareaRef,
    value,
    onChange,
    minChars,
    maxSuggestions,
    debounceDelay,
    dropdownWidth,
    verticalOffset,
  });

  return (
    <div className={`relative ${wrapperClassName}`}>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyPress}
        onClick={updateDropdownPosition}
        onKeyUp={updateDropdownPosition}
        placeholder={placeholder}
        rows={rows}
        className={
          className ||
          'w-full px-3 sm:px-4 py-2 sm:py-3 bg-base-200 text-base-content text-sm sm:text-base rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-base-content/50'
        }
      />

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

      <div className="flex gap-2 mt-2 justify-end">
        <Button
          onClick={onSubmit}
          variant="primary"
          size="sm"
          disabled={submitDisabled}
          loading={submitLoading}
        >
          {submitText}
        </Button>
        {showCancel && onCancel && (
          <Button onClick={onCancel} variant="ghost" size="sm" disabled={submitLoading}>
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
