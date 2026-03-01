/**
 * PostFilterModal Component
 * Advanced filter modal for posts with tags, author, category, and type filters
 */

'use client';

import { useState, useEffect } from 'react';
import {
  X,
  Search,
  Check,
  Tag as TagIcon,
  User as UserIcon,
  FileType as FileTypeIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Chip from '@/components/ui/Chip';
import { Dropdown } from '@/components/ui/Dropdown';
import { TagService, type Tag } from '@/lib/api/services/tag.service';
import { UserService } from '@/lib/api/services/user.service';
import type { User } from '@/lib/types/user.types';
import { useDebounce } from '@/hooks/useDebounce';

interface PostFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: { tags?: string[]; authorId?: string; type?: string }) => void;
  currentFilters: {
    tags?: string[];
    authorId?: string;
    type?: string;
  };
}

const POST_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'QUESTION', label: 'Question' },
  { value: 'PROBLEM', label: 'Problem' },
  { value: 'IDEA', label: 'Idea' },
  { value: 'TUTORIAL', label: 'Tutorial' },
  { value: 'DISCUSSION', label: 'Discussion' },
  { value: 'SHOWCASE', label: 'Showcase' },
  { value: 'ANNOUNCEMENT', label: 'Announcement' },
];

export default function PostFilterModal({
  isOpen,
  onClose,
  onApply,
  currentFilters,
}: PostFilterModalProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>(currentFilters.tags || []);
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | undefined>(
    currentFilters.authorId
  );
  const [selectedAuthor, setSelectedAuthor] = useState<User | null>(null);
  const [selectedType, setSelectedType] = useState<string | undefined>(currentFilters.type);

  const [tagSearch, setTagSearch] = useState('');
  const [tags, setTags] = useState<Tag[]>([]);
  const [isLoadingTags, setIsLoadingTags] = useState(false);
  const [showTagDropdown, setShowTagDropdown] = useState(false);

  const [authorSearch, setAuthorSearch] = useState('');
  const [authors, setAuthors] = useState<User[]>([]);
  const [isLoadingAuthors, setIsLoadingAuthors] = useState(false);
  const [showAuthorDropdown, setShowAuthorDropdown] = useState(false);

  const debouncedTagSearch = useDebounce(tagSearch, 300);
  const debouncedAuthorSearch = useDebounce(authorSearch, 300);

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

  const toggleTag = (tagName: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagName) ? prev.filter((t) => t !== tagName) : [...prev, tagName]
    );
  };

  const removeTag = (tagName: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tagName));
  };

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

  const handleApply = () => {
    onApply({
      tags: selectedTags.length > 0 ? selectedTags : undefined,
      authorId: selectedAuthorId,
      type: selectedType,
    });
    onClose();
  };

  const handleClear = () => {
    setSelectedTags([]);
    setSelectedAuthorId(undefined);
    setSelectedAuthor(null);
    setSelectedType(undefined);
    setTagSearch('');
    setAuthorSearch('');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-lg bg-base-100 rounded-xl shadow-2xl z-50 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-base-300">
          <h2 className="text-lg sm:text-xl font-bold text-base-content">Filter Posts</h2>
          <button
            onClick={onClose}
            className="text-base-content/60 hover:text-base-content transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Tags Filter */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <TagIcon className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold text-base-content">Tags</h3>
            </div>
            {/* Selected Tags */}
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedTags.map((tag) => (
                  <Chip key={tag} variant="primary" size="sm" onRemove={() => removeTag(tag)}>
                    #{tag}
                  </Chip>
                ))}
              </div>
            )}
            {/* Tag Search */}
            <div className="tag-dropdown-container relative">
              <Input
                type="text"
                value={tagSearch}
                onChange={(e) => setTagSearch(e.target.value)}
                onFocus={() => setShowTagDropdown(true)}
                onBlur={(e) => {
                  // Delay to allow click on dropdown items
                  setTimeout(() => {
                    if (!e.currentTarget.contains(document.activeElement)) {
                      setShowTagDropdown(false);
                    }
                  }, 200);
                }}
                placeholder="Search tags..."
                leftIcon={<Search className="w-4 h-4" />}
                fullWidth
              />
              {/* Tags Dropdown */}
              {showTagDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-base-100 border border-base-300 rounded-lg shadow-xl max-h-60 overflow-y-auto z-50">
                  {isLoadingTags ? (
                    <div className="p-4 text-center text-base-content/60 text-sm">
                      Loading tags...
                    </div>
                  ) : tags.length === 0 ? (
                    <div className="p-4 text-center text-base-content/60 text-sm">
                      No tags found
                    </div>
                  ) : (
                    tags.map((tag) => (
                      <button
                        key={tag.id}
                        onClick={() => {
                          toggleTag(tag.name);
                          setTagSearch('');
                        }}
                        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-base-200 transition-colors text-left"
                      >
                        <span className="text-sm text-base-content">
                          #{tag.name}
                          {tag.postCount !== undefined && (
                            <span className="text-base-content/50 ml-2">({tag.postCount})</span>
                          )}
                        </span>
                        {selectedTags.includes(tag.name) && (
                          <Check className="w-4 h-4 text-primary" />
                        )}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Author Filter */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold text-base-content">Author</h3>
            </div>
            {selectedAuthor ? (
              <div className="flex items-center gap-2 p-3 bg-base-200/50 rounded-lg border border-base-300">
                <UserIcon className="w-4 h-4 text-base-content/60" />
                <span className="text-sm text-base-content flex-1">@{selectedAuthor.username}</span>
                <button
                  onClick={clearAuthor}
                  className="text-base-content/60 hover:text-error transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="author-dropdown-container relative">
                <Input
                  type="text"
                  value={authorSearch}
                  onChange={(e) => setAuthorSearch(e.target.value)}
                  onFocus={() => setShowAuthorDropdown(true)}
                  onBlur={(e) => {
                    // Delay to allow click on dropdown items
                    setTimeout(() => {
                      if (!e.currentTarget.contains(document.activeElement)) {
                        setShowAuthorDropdown(false);
                      }
                    }, 200);
                  }}
                  placeholder="Search by username..."
                  leftIcon={<Search className="w-4 h-4" />}
                  fullWidth
                />
                {/* Authors Dropdown */}
                {showAuthorDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-base-100 border border-base-300 rounded-lg shadow-xl max-h-60 overflow-y-auto z-50">
                    {isLoadingAuthors ? (
                      <div className="p-4 text-center text-base-content/60 text-sm">
                        Loading users...
                      </div>
                    ) : authors.length === 0 ? (
                      <div className="p-4 text-center text-base-content/60 text-sm">
                        No users found
                      </div>
                    ) : (
                      authors.map((author) => (
                        <button
                          key={author.id}
                          onClick={() => selectAuthor(author)}
                          className="w-full flex items-center gap-2 px-4 py-2.5 hover:bg-base-200 transition-colors text-left"
                        >
                          <UserIcon className="w-3.5 h-3.5 text-base-content/50" />
                          <span className="text-sm text-base-content">
                            @{author.username}
                            {author.firstName && author.lastName && (
                              <span className="text-base-content/50 ml-2">
                                ({author.firstName} {author.lastName})
                              </span>
                            )}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Post Type Filter */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FileTypeIcon className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold text-base-content">Type</h3>
            </div>
            <Dropdown
              value={selectedType || ''}
              onChange={(value) => setSelectedType(value || undefined)}
              className="w-full"
              options={POST_TYPES.map((type) => ({ value: type.value, label: type.label }))}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 p-4 sm:p-6 border-t border-base-300">
          <Button onClick={handleClear} variant="ghost" size="md">
            Clear All
          </Button>
          <div className="flex gap-2">
            <Button onClick={onClose} variant="outline" size="md">
              Cancel
            </Button>
            <Button onClick={handleApply} variant="primary" size="md">
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
