/**
 * usePostFilters Hook
 * Manages post filter state and logic for tags, authors, and types
 */

import { useState, useEffect } from 'react';
import { TagService, type Tag } from '@/lib/api/services/tag.service';
import { UserService } from '@/lib/api/services/user.service';
import type { User } from '@/lib/types/user.types';
import { useDebounce } from '@/hooks/common/useDebounce';

interface PostFilters {
  tags?: string[];
  authorId?: string;
  type?: string;
}

interface UsePostFiltersProps {
  initialFilters?: PostFilters;
  isOpen: boolean;
}

export const usePostFilters = ({ initialFilters = {}, isOpen }: UsePostFiltersProps) => {
  // Filter states
  const [selectedTags, setSelectedTags] = useState<string[]>(initialFilters.tags || []);
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | undefined>(
    initialFilters.authorId
  );
  const [selectedAuthor, setSelectedAuthor] = useState<User | null>(null);
  const [selectedType, setSelectedType] = useState<string | undefined>(initialFilters.type);

  // Tag dropdown states
  const [tagSearch, setTagSearch] = useState('');
  const [tags, setTags] = useState<Tag[]>([]);
  const [isLoadingTags, setIsLoadingTags] = useState(false);
  const [showTagDropdown, setShowTagDropdown] = useState(false);

  // Author dropdown states
  const [authorSearch, setAuthorSearch] = useState('');
  const [authors, setAuthors] = useState<User[]>([]);
  const [isLoadingAuthors, setIsLoadingAuthors] = useState(false);
  const [showAuthorDropdown, setShowAuthorDropdown] = useState(false);

  // Debounced search terms
  const debouncedTagSearch = useDebounce(tagSearch, 300);
  const debouncedAuthorSearch = useDebounce(authorSearch, 300);

  // Sync local state when modal opens or initial filters change
  useEffect(() => {
    if (!isOpen) return;

    setSelectedTags(initialFilters.tags || []);
    setSelectedAuthorId(initialFilters.authorId);
    setSelectedAuthor((prev) =>
      initialFilters.authorId && prev?.id === initialFilters.authorId ? prev : null
    );
    setSelectedType(initialFilters.type);
  }, [initialFilters.authorId, initialFilters.tags, initialFilters.type, isOpen]);

  // Close dropdowns when modal closes
  useEffect(() => {
    if (!isOpen) {
      setShowTagDropdown(false);
      setShowAuthorDropdown(false);
    }
  }, [isOpen]);

  // Close tag dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (showTagDropdown && !target.closest('.tag-dropdown-container')) {
        setShowTagDropdown(false);
      }
    };

    if (showTagDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showTagDropdown]);

  // Close author dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (showAuthorDropdown && !target.closest('.author-dropdown-container')) {
        setShowAuthorDropdown(false);
      }
    };

    if (showAuthorDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAuthorDropdown]);

  // Fetch tags
  useEffect(() => {
    const fetchTags = async () => {
      try {
        setIsLoadingTags(true);
        const response = await TagService.getTags({
          page: 1,
          limit: 20,
          search: debouncedTagSearch || undefined,
          sortBy: 'postCount',
          sortOrder: 'desc',
        });
        setTags(response.tags);
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      } finally {
        setIsLoadingTags(false);
      }
    };

    if (showTagDropdown) {
      fetchTags();
    }
  }, [debouncedTagSearch, showTagDropdown]);

  // Fetch authors
  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        setIsLoadingAuthors(true);
        const response = await UserService.getAllUsers({
          page: 1,
          limit: 10,
          search: debouncedAuthorSearch || undefined,
        });
        setAuthors(response.users);
      } catch (error) {
        console.error('Failed to fetch authors:', error);
      } finally {
        setIsLoadingAuthors(false);
      }
    };

    if (showAuthorDropdown) {
      fetchAuthors();
    }
  }, [debouncedAuthorSearch, showAuthorDropdown]);

  // Tag actions
  const toggleTag = (tagName: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagName) ? prev.filter((t) => t !== tagName) : [...prev, tagName]
    );
  };

  const removeTag = (tagName: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tagName));
  };

  // Author actions
  const selectAuthor = (author: User) => {
    setSelectedAuthor(author);
    setSelectedAuthorId(author.id);
    setAuthorSearch('');
    setShowAuthorDropdown(false);
  };

  const clearAuthor = () => {
    setSelectedAuthor(null);
    setSelectedAuthorId(undefined);
    setAuthorSearch('');
  };

  // Clear all filters
  const clearAllFilters = (): PostFilters => {
    setSelectedTags([]);
    setSelectedAuthorId(undefined);
    setSelectedAuthor(null);
    setSelectedType(undefined);
    setTagSearch('');
    setAuthorSearch('');

    return {
      tags: undefined,
      authorId: undefined,
      type: undefined,
    };
  };

  // Get current filters
  const getCurrentFilters = (): PostFilters => ({
    tags: selectedTags.length > 0 ? selectedTags : undefined,
    authorId: selectedAuthorId,
    type: selectedType,
  });

  return {
    // Tag state
    selectedTags,
    tagSearch,
    tags,
    isLoadingTags,
    showTagDropdown,
    setTagSearch,
    setShowTagDropdown,
    toggleTag,
    removeTag,

    // Author state
    selectedAuthor,
    selectedAuthorId,
    authorSearch,
    authors,
    isLoadingAuthors,
    showAuthorDropdown,
    setAuthorSearch,
    setShowAuthorDropdown,
    selectAuthor,
    clearAuthor,

    // Type state
    selectedType,
    setSelectedType,

    // Actions
    clearAllFilters,
    getCurrentFilters,
  };
};
