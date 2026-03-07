/**
 * useBadgeForm Hook
 *
 * Manages badge creation and editing logic
 */

import { useState, useCallback } from 'react';
import { BadgeService } from '@/lib/api/services/badge.service';
import type {
  CreateBadgeData,
  UpdateBadgeData,
  Badge,
  BadgeTier,
  BadgeRequirementType,
} from '@/lib/types/badge.types';
import { toast } from '@/lib/utils/toast';

interface UseBadgeFormReturn {
  isSubmitting: boolean;
  error: string | null;
  createBadge: (data: CreateBadgeData) => Promise<Badge>;
  updateBadge: (id: string, data: UpdateBadgeData) => Promise<Badge>;
  awardBadge: (badgeId: string, userId: string) => Promise<void>;
  clearError: () => void;
}

export function useBadgeForm(): UseBadgeFormReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createBadge = useCallback(async (data: CreateBadgeData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const badge = await BadgeService.createBadge(data);
      toast.success('Badge created', 'New badge has been created successfully');
      return badge;
    } catch (err) {
      console.error('Failed to create badge:', err);
      const message = err instanceof Error ? err.message : 'Failed to create badge';
      setError(message);
      toast.error('Creation failed', message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const updateBadge = useCallback(async (id: string, data: UpdateBadgeData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const badge = await BadgeService.updateBadge(id, data);
      toast.success('Badge updated', 'Badge has been updated successfully');
      return badge;
    } catch (err) {
      console.error('Failed to update badge:', err);
      const message = err instanceof Error ? err.message : 'Failed to update badge';
      setError(message);
      toast.error('Update failed', message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const awardBadge = useCallback(async (badgeId: string, userId: string) => {
    try {
      setIsSubmitting(true);
      setError(null);

      await BadgeService.awardBadge(badgeId, { userId });
      toast.success('Badge awarded', 'Badge has been awarded to the user');
    } catch (err) {
      console.error('Failed to award badge:', err);
      const message = err instanceof Error ? err.message : 'Failed to award badge';
      setError(message);
      toast.error('Award failed', message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isSubmitting,
    error,
    createBadge,
    updateBadge,
    awardBadge,
    clearError,
  };
}
