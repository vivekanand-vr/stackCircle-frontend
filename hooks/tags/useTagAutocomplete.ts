/**
 * useTagAutocomplete Hook
 * Provides tag autocomplete functionality with search and debouncing
 */

import { useState, useEffect, useCallback } from 'react';
import { TagService, type Tag } from '@/lib/api/services/tag.service';
import { debounce } from '@/lib/utils/helpers';

interface UseTagAutocompleteOptions {
  minQueryLength?: number; // Minimum characters before searching
  debounceMs?: number; // Debounce delay in milliseconds
  limit?: number; // Maximum number of results
}

export function useTagAutocomplete({
  minQueryLength = 1,
  debounceMs = 300,
  limit = 10,
}: UseTagAutocompleteOptions = {}) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounced search function
  const searchTags = useCallback(
    debounce(async (searchQuery: string) => {
      if (!searchQuery || searchQuery.length < minQueryLength) {
        setSuggestions([]);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const results = await TagService.searchTags(searchQuery, limit);
        setSuggestions(results);
      } catch (err: any) {
        console.error('Failed to search tags:', err);
        setError(err.message || 'Failed to search tags');
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, debounceMs),
    [minQueryLength, limit, debounceMs]
  );

  useEffect(() => {
    if (query.length >= minQueryLength) {
      setIsLoading(true);
      searchTags(query);
    } else {
      setSuggestions([]);
      setIsLoading(false);
    }
  }, [query, minQueryLength, searchTags]);

  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
    setQuery('');
  }, []);

  return {
    query,
    setQuery,
    suggestions,
    isLoading,
    error,
    clearSuggestions,
  };
}
