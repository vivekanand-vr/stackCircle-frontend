/**
 * TagAutocomplete Component
 * Provides autocomplete functionality for tags with dropdown showing available options
 * and ability to create new tags
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { useTagAutocomplete } from '@/hooks/tags/useTagAutocomplete';
import { Button } from '@/components/ui/Button';
import TagDropdownSkeleton from '@/components/shimmer/TagDropdownSkeleton';
import { Plus, Hash, TrendingUp } from 'lucide-react';
import type { Tag } from '@/lib/api/services/tag.service';

interface TagAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelectTag: (tagName: string) => void;
  selectedTags: string[];
  placeholder?: string;
  disabled?: boolean;
  maxTags?: number;
}

export default function TagAutocomplete({
  value,
  onChange,
  onSelectTag,
  selectedTags,
  placeholder = 'Add tags...',
  disabled = false,
  maxTags = 5,
}: TagAutocompleteProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { suggestions, isLoading, setQuery } = useTagAutocomplete({
    minQueryLength: 1,
    debounceMs: 300,
    limit: 10,
  });

  // Filter out already selected tags from suggestions
  const filteredSuggestions = suggestions.filter(
    (tag) => !selectedTags.includes(tag.name.toLowerCase())
  );

  // Check if the current input exactly matches an existing tag
  const exactMatch = suggestions.find((tag) => tag.name.toLowerCase() === value.toLowerCase());

  // Show "Create" option only if:
  // 1. There's input
  // 2. No exact match exists
  // 3. Not already selected
  const showCreateOption =
    value.trim() && !exactMatch && !selectedTags.includes(value.trim().toLowerCase());

  // Update query when value changes
  useEffect(() => {
    setQuery(value);
    if (value.length > 0) {
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  }, [value, setQuery]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectTag = (tagName: string) => {
    onSelectTag(tagName);
    onChange('');
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      // If there's an exact match, select it
      if (exactMatch) {
        handleSelectTag(exactMatch.name);
      }
      // Otherwise, create the new tag
      else if (value.trim()) {
        handleSelectTag(value.trim());
      }
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
    } else if (e.key === 'ArrowDown' && filteredSuggestions.length > 0) {
      e.preventDefault();
      // Focus first suggestion
      const firstItem = dropdownRef.current?.querySelector('[role="option"]') as HTMLElement;
      firstItem?.focus();
    }
  };

  const handleInputFocus = () => {
    if (value.length > 0) {
      setShowDropdown(true);
    }
  };

  const isMaxTagsReached = selectedTags.length >= maxTags;

  return (
    <div className="relative flex items-center gap-2 flex-1">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleInputKeyPress}
        onFocus={handleInputFocus}
        placeholder={isMaxTagsReached ? 'Max tags reached' : placeholder}
        disabled={disabled || isMaxTagsReached}
        className="flex-1 px-3 py-2 text-sm bg-transparent text-base-content outline-none placeholder:text-base-content/30 disabled:opacity-50 disabled:cursor-not-allowed"
      />

      {/* Manual Add Button */}
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => handleSelectTag(value.trim())}
          disabled={isMaxTagsReached}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Add
        </Button>
      )}

      {/* Dropdown */}
      {showDropdown && (value.length > 0 || isLoading) && (
        <div
          ref={dropdownRef}
          className="w-64 sm:w-72 md:w-80 absolute top-full left-0 mt-1 bg-base-100 border border-base-300 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto overflow-x-auto"
        >
          {isLoading ? (
            <TagDropdownSkeleton count={3} />
          ) : (
            <>
              {/* Existing Tag Suggestions */}
              {filteredSuggestions.length > 0 && (
                <div className="py-1">
                  {filteredSuggestions.map((tag) => (
                    <button
                      key={tag.id}
                      type="button"
                      role="option"
                      onClick={() => handleSelectTag(tag.name)}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-base-200 text-left transition-colors focus:bg-base-200 focus:outline-none whitespace-nowrap"
                      tabIndex={0}
                    >
                      <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-primary" />
                        <span className="text-xs sm:text-sm text-base-content font-medium">
                          {tag.name}
                        </span>
                        {tag.postCount !== undefined && tag.postCount > 0 && (
                          <span className="text-xs text-base-content/50">
                            {tag.postCount} {tag.postCount === 1 ? 'post' : 'posts'}
                          </span>
                        )}
                      </div>
                      {tag.postCount !== undefined && tag.postCount > 10 && (
                        <TrendingUp className="w-4 h-4 text-success" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Create New Tag Option */}
              {showCreateOption && (
                <>
                  {filteredSuggestions.length > 0 && <div className="border-t border-base-300" />}
                  <button
                    type="button"
                    role="option"
                    onClick={() => handleSelectTag(value.trim())}
                    className="w-full flex items-center gap-2 px-4 py-2.5 hover:bg-base-200 text-left transition-colors focus:bg-base-200 focus:outline-none"
                    tabIndex={0}
                  >
                    <Plus className="w-4 h-4 text-success" />
                    <span className="text-sm text-base-content">
                      Create <span className="font-medium text-primary">#{value.trim()}</span>
                    </span>
                  </button>
                </>
              )}

              {/* No Results */}
              {filteredSuggestions.length === 0 && !showCreateOption && (
                <div className="px-4 py-3 text-sm text-base-content/50 text-center">
                  No tags found
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
