/**
 * useBadges Hook
 *
 * Manages badge list fetching, filtering, and pagination
 */

import { useState, useEffect, useCallback } from 'react';
import { BadgeService } from '@/lib/api/services/badge.service';
import type { Badge, BadgeFilters, BadgeTier } from '@/lib/types/badge.types';
import { toast } from '@/lib/utils/toast';

interface UseBadgesReturn {
  badges: Badge[];
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
  filters: BadgeFilters;
  setFilters: (filters: BadgeFilters) => void;
  goToPage: (page: number) => void;
  refresh: () => void;
  deleteBadge: (id: string) => Promise<void>;
  hardDeleteBadge: (id: string) => Promise<void>;
}

export function useBadges(): UseBadgesReturn {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<BadgeFilters>({});

  const limit = 20;

  const fetchBadges = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await BadgeService.getBadges({
        page,
        limit,
        ...filters,
      });

      setBadges(response.items);
      setTotal(response.pagination.total);
      setTotalPages(response.pagination.totalPages);
    } catch (err) {
      console.error('Failed to fetch badges:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch badges');
      setBadges([]);
    } finally {
      setIsLoading(false);
    }
  }, [page, filters, limit]);

  useEffect(() => {
    fetchBadges();
  }, [fetchBadges]);

  const goToPage = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const refresh = useCallback(() => {
    fetchBadges();
  }, [fetchBadges]);

  const deleteBadge = useCallback(
    async (id: string) => {
      try {
        await BadgeService.deleteBadge(id);
        toast.success('Badge deleted', 'Badge has been deactivated successfully');
        refresh();
      } catch (err) {
        console.error('Failed to delete badge:', err);
        const message = err instanceof Error ? err.message : 'Failed to delete badge';
        toast.error('Delete failed', message);
        throw err;
      }
    },
    [refresh]
  );

  const hardDeleteBadge = useCallback(
    async (id: string) => {
      try {
        await BadgeService.hardDeleteBadge(id);
        toast.success('Badge permanently deleted', 'Badge has been removed from all users');
        refresh();
      } catch (err) {
        console.error('Failed to permanently delete badge:', err);
        const message = err instanceof Error ? err.message : 'Failed to permanently delete badge';
        toast.error('Delete failed', message);
        throw err;
      }
    },
    [refresh]
  );

  const hasMore = page < totalPages;

  return {
    badges,
    isLoading,
    error,
    total,
    page,
    totalPages,
    hasMore,
    filters,
    setFilters,
    goToPage,
    refresh,
    deleteBadge,
    hardDeleteBadge,
  };
}
