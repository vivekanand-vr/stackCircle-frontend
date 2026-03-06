/**
 * useBadgesModal Hook
 * Manages badges modal state and fetching all user badges
 */

import { useState } from 'react';
import { UserService } from '@/lib/api/services/user.service';
import type { UserBadge } from '@/lib/types/user.types';
import { toast } from 'sonner';

export function useBadgesModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [badges, setBadges] = useState<UserBadge[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openModal = async () => {
    setIsOpen(true);
    setIsLoading(true);
    setError(null);

    try {
      const allBadges = await UserService.getMyBadges();
      setBadges(allBadges || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load badges';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setError(null);
  };

  return {
    isOpen,
    badges,
    isLoading,
    error,
    openModal,
    closeModal,
  };
}
