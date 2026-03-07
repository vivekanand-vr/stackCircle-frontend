/**
 * useMentions Hook
 *
 * Handles user mention functionality with search, keyboard navigation, and selection
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { UserService } from '@/lib/api/services/user.service';
import type { User } from '@/lib/types/user.types';
import { useDebounce } from '../common/useDebounce';
import {
  detectMentionTrigger,
  insertMention,
  getNewCursorPosition,
  type MentionTrigger,
} from '@/lib/utils/mention';

interface UseMentionsProps {
  /** Minimum characters required after @ to trigger search */
  minChars?: number;
  /** Maximum number of suggestions to show */
  maxSuggestions?: number;
  /** Debounce delay in ms */
  debounceDelay?: number;
}

interface UseMentionsReturn {
  /** Whether mention dropdown should be shown */
  showDropdown: boolean;
  /** List of suggested users */
  suggestions: User[];
  /** Loading state for search */
  isLoading: boolean;
  /** Currently selected suggestion index */
  selectedIndex: number;
  /** Current mention trigger details */
  mentionTrigger: MentionTrigger | null;
  /** Handle text change in input */
  handleTextChange: (text: string, cursorPos: number) => void;
  /** Handle user selection from dropdown */
  handleUserSelect: (user: User, text: string) => { newText: string; newCursorPos: number };
  /** Handle keyboard navigation */
  handleKeyDown: (
    e: React.KeyboardEvent,
    text: string
  ) => { shouldPrevent: boolean; newText?: string; newCursorPos?: number };
  /** Reset mention state */
  reset: () => void;
}

export function useMentions({
  minChars = 2,
  maxSuggestions = 10,
  debounceDelay = 300,
}: UseMentionsProps = {}): UseMentionsReturn {
  const [showDropdown, setShowDropdown] = useState(false);
  const [suggestions, setSuggestions] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mentionTrigger, setMentionTrigger] = useState<MentionTrigger | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Debounce search query
  const debouncedQuery = useDebounce(searchQuery, debounceDelay);

  // Abort controller for canceling previous requests
  const abortControllerRef = useRef<AbortController | null>(null);

  // Search for users when debounced query changes
  useEffect(() => {
    const searchUsers = async () => {
      if (!debouncedQuery || debouncedQuery.length < minChars) {
        setSuggestions([]);
        // Keep skeleton visible when dropdown is showing but query is short
        setIsLoading(Boolean(mentionTrigger?.shouldShow));
        return;
      }

      try {
        // Cancel previous request
        if (abortControllerRef.current) {
          abortControllerRef.current.abort();
        }

        // Create new abort controller
        abortControllerRef.current = new AbortController();

        setIsLoading(true);

        const users = await UserService.searchUsersForMention({
          q: debouncedQuery,
          limit: maxSuggestions,
        });

        setSuggestions(users);
        setSelectedIndex(0);
      } catch (error: any) {
        // Ignore abort errors
        if (error.name !== 'AbortError') {
          console.error('Failed to search users for mention:', error);
          setSuggestions([]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    searchUsers();

    // Cleanup
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedQuery, minChars, maxSuggestions, mentionTrigger]);

  /**
   * Handle text change and detect mention triggers
   */
  const handleTextChange = useCallback(
    (text: string, cursorPos: number) => {
      const trigger = detectMentionTrigger(text, cursorPos, minChars);

      setMentionTrigger(trigger);

      if (trigger.shouldShow) {
        setSearchQuery(trigger.query);
        setShowDropdown(true);
        // Show skeleton immediately; search will populate once readyForSearch is true
        setIsLoading(true);
        if (!trigger.readyForSearch) {
          setSuggestions([]);
        }
      } else {
        setShowDropdown(false);
        setSearchQuery('');
        setSuggestions([]);
        setSelectedIndex(0);
      }
    },
    [minChars]
  );

  /**
   * Handle user selection from dropdown
   */
  const handleUserSelect = useCallback(
    (user: User, text: string) => {
      if (!mentionTrigger) {
        return { newText: text, newCursorPos: text.length };
      }

      const newText = insertMention(
        text,
        mentionTrigger.startPos,
        mentionTrigger.query,
        user.username
      );
      const newCursorPos = getNewCursorPosition(mentionTrigger.startPos, user.username);

      // Reset state
      setShowDropdown(false);
      setSuggestions([]);
      setMentionTrigger(null);
      setSearchQuery('');
      setSelectedIndex(0);

      return { newText, newCursorPos };
    },
    [mentionTrigger]
  );

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, text: string) => {
      // Only handle keys when dropdown is showing
      if (!showDropdown || suggestions.length === 0) {
        return { shouldPrevent: false };
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % suggestions.length);
          return { shouldPrevent: true };

        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
          return { shouldPrevent: true };

        case 'Enter':
          e.preventDefault();
          if (suggestions[selectedIndex]) {
            const result = handleUserSelect(suggestions[selectedIndex], text);
            return { shouldPrevent: true, ...result };
          }
          return { shouldPrevent: true };

        case 'Escape':
          e.preventDefault();
          setShowDropdown(false);
          setSuggestions([]);
          setMentionTrigger(null);
          setSearchQuery('');
          setSelectedIndex(0);
          return { shouldPrevent: true };

        default:
          return { shouldPrevent: false };
      }
    },
    [showDropdown, suggestions, selectedIndex, handleUserSelect]
  );

  /**
   * Reset mention state
   */
  const reset = useCallback(() => {
    setShowDropdown(false);
    setSuggestions([]);
    setIsLoading(false);
    setSelectedIndex(0);
    setMentionTrigger(null);
    setSearchQuery('');

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  return {
    showDropdown,
    suggestions,
    isLoading,
    selectedIndex,
    mentionTrigger,
    handleTextChange,
    handleUserSelect,
    handleKeyDown,
    reset,
  };
}
