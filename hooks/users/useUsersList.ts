/**
 * useUsersList Hook
 *
 * Manages user list state (all users, followers, following) with pagination and search
 */

import { useState, useEffect, useCallback } from 'react';
import { UserService } from '@/lib/api/services/user.service';
import type { User } from '@/lib/types/user.types';

export type UserListType = 'all' | 'followers' | 'following';

interface UseUsersListProps {
  type: UserListType;
  username?: string; // Required for 'followers' and 'following'
  initialPage?: number;
  initialLimit?: number;
}

interface UseUsersListReturn {
  users: User[];
  total: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  search: string;
  setSearch: (search: string) => void;
  goToPage: (page: number) => void;
  refresh: () => void;
}

export function useUsersList({
  type,
  username,
  initialPage = 1,
  initialLimit = 20,
}: UseUsersListProps): UseUsersListReturn {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [resolvedUserId, setResolvedUserId] = useState<string | null>(null);

  // Resolve username to userId if needed
  useEffect(() => {
    const resolveUsername = async () => {
      if ((type === 'followers' || type === 'following') && username) {
        try {
          const user = await UserService.getUserByUsername(username);
          setResolvedUserId(user.id);
        } catch (err) {
          console.error('Failed to resolve username:', err);
          setError('Failed to resolve user');
          setResolvedUserId(null);
        }
      }
    };

    resolveUsername();
  }, [type, username]);

  const fetchUsers = useCallback(async () => {
    // Validate username is provided for followers/following
    if ((type === 'followers' || type === 'following') && !username) {
      setError('Username is required for followers/following list');
      setIsLoading(false);
      return;
    }

    // Wait for userId to be resolved for followers/following
    if ((type === 'followers' || type === 'following') && !resolvedUserId) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      let response;
      const params = {
        page,
        limit: initialLimit,
        search: search || undefined,
      };

      if (type === 'followers' && resolvedUserId) {
        response = await UserService.getFollowers(resolvedUserId, params);
        setUsers(response.followers);
      } else if (type === 'following' && resolvedUserId) {
        response = await UserService.getFollowing(resolvedUserId, params);
        setUsers(response.following);
      } else {
        response = await UserService.getAllUsers(params);
        setUsers(response.users);
      }

      setTotal(response.total);
      setTotalPages(response.totalPages);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch users');
      setUsers([]);
      setTotal(0);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [type, resolvedUserId, page, initialLimit, search]);

  // Fetch users on mount and when dependencies change
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reset to page 1 when search changes (but not on initial mount)
  useEffect(() => {
    if (search !== '' || page !== 1) {
      setPage(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const goToPage = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const refresh = () => {
    fetchUsers();
  };

  return {
    users,
    total,
    page,
    totalPages,
    isLoading,
    error,
    search,
    setSearch,
    goToPage,
    refresh,
  };
}
