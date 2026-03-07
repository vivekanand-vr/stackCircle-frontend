'use client';

import { useEffect, useState } from 'react';
import { useMentions } from '@/hooks';
import { computeCaretDropdownPosition } from '@/lib/utils/mention';

interface UseMentionInputParams {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (val: string) => void;
  minChars?: number;
  maxSuggestions?: number;
  debounceDelay?: number;
  dropdownWidth?: number;
  verticalOffset?: number;
}

export function useMentionInput({
  textareaRef,
  value,
  onChange,
  minChars = 2,
  maxSuggestions = 5,
  debounceDelay = 300,
  dropdownWidth = 256,
  verticalOffset = 0,
}: UseMentionInputParams) {
  const [dropdownPosition, setDropdownPosition] = useState({ top: -12, left: 0 });

  const {
    showDropdown,
    suggestions,
    isLoading,
    selectedIndex,
    handleTextChange,
    handleUserSelect,
    handleKeyDown,
  } = useMentions({ minChars, maxSuggestions, debounceDelay });

  // Update dropdown position when it becomes visible or when the input value changes
  const updateDropdownPosition = () => {
    if (!textareaRef.current) return;
    const pos = computeCaretDropdownPosition(textareaRef.current, dropdownWidth, verticalOffset);
    setDropdownPosition(pos);
  };

  useEffect(() => {
    if (showDropdown) {
      updateDropdownPosition();
    }
  }, [showDropdown, value]);

  // Handle text change in textarea
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = e.target.value;
    const cursorPos = e.target.selectionStart;
    onChange(next);
    handleTextChange(next, cursorPos);
  };

  // Handle keyboard navigation and selection
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const result = handleKeyDown(e, value);
    if (result.shouldPrevent) {
      if (result.newText !== undefined && result.newCursorPos !== undefined) {
        onChange(result.newText);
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

  // Handle user selection from dropdown
  const handleMentionSelect = (user: any) => {
    const result = handleUserSelect(user, value);
    onChange(result.newText);
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = result.newCursorPos;
        textareaRef.current.selectionEnd = result.newCursorPos;
        textareaRef.current.focus();
      }
    }, 0);
  };

  return {
    showDropdown,
    suggestions,
    isLoading,
    selectedIndex,
    dropdownPosition,
    handleChange,
    handleKeyPress,
    handleMentionSelect,
    updateDropdownPosition,
  };
}
