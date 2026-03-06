/**
 * useUserProfile Hook
 *
 * Manages viewing another user's profile and follow/unfollow actions
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { UserService, type UserStats } from '@/lib/api/services/user.service';
import { toast } from '@/lib/utils/toast';
import type { User } from '@/lib/types/user.types';

interface UseUserProfileReturn {
  // User data
  user: User | null;
  stats: UserStats | null;
  isLoading: boolean;
  isLoadingStats: boolean;
  error: string | null;
  statsError: string | null;

  // Follow state
  isFollowing: boolean;
  isFollowLoading: boolean;
  followError: string | null;

  // Notification state
  notifyOnPosts: boolean;
  isNotificationLoading: boolean;

  // Actions
  toggleFollow: () => Promise<void>;
  toggleNotifications: () => Promise<void>;
  refresh: () => void;
}

export function useUserProfile(username: string): UseUserProfileReturn {
  const router = useRouter();
  const { user: currentUser, isAuthenticated } = useAuth();

  // User data state
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Follow state
  const [isFollowing, setIsFollowing] = useState(false);
  const [isFollowLoading, setIsFollowLoading] = useState(false);
  const [followError, setFollowError] = useState<string | null>(null);

  // Notification state
  const [notifyOnPosts, setNotifyOnPosts] = useState(false);
  const [isNotificationLoading, setIsNotificationLoading] = useState(false);

  // Check if viewing own profile
  const isOwnProfile = currentUser?.username === username;

  // Redirect to /profile if viewing own profile
  useEffect(() => {
    if (isOwnProfile) {
      router.push('/profile');
    }
  }, [isOwnProfile, router]);

  // Fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const userData = await UserService.getUserByUsername(username);
        setUser(userData);
      } catch (err) {
        console.error('Failed to fetch user:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch user');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (username && !isOwnProfile) {
      fetchUser();
    }
  }, [username, isOwnProfile]);

  // Fetch user stats
  useEffect(() => {
    const fetchStats = async () => {
      if (!user?.id) return;

      try {
        setIsLoadingStats(true);
        setStatsError(null);
        const userStats = await UserService.getUserStats(user.id);
        setStats(userStats);
      } catch (err) {
        console.error('Failed to fetch user stats:', err);
        setStatsError('Failed to load statistics');
        setStats({
          postCount: 0,
          commentCount: 0,
          likesReceived: 0,
          followerCount: 0,
          followingCount: 0,
        });
      } finally {
        setIsLoadingStats(false);
      }
    };

    if (user && !isOwnProfile) {
      fetchStats();
    }
  }, [user, isOwnProfile]);

  // Fetch follow status
  useEffect(() => {
    const fetchFollowStatus = async () => {
      if (!user?.id || !isAuthenticated || isOwnProfile) {
        setIsFollowing(false);
        return;
      }

      try {
        const status = await UserService.checkFollowStatus(user.id);
        setIsFollowing(status);
      } catch (err) {
        console.error('Failed to fetch follow status:', err);
        setIsFollowing(false);
      }
    };

    if (user) {
      fetchFollowStatus();
    }
  }, [user, isAuthenticated, isOwnProfile]);

  // Toggle follow/unfollow
  const toggleFollow = async () => {
    if (!user?.id) return;

    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    try {
      setIsFollowLoading(true);
      setFollowError(null);

      if (isFollowing) {
        await UserService.unfollowUser(user.id);
        setIsFollowing(false);
        toast.success('Unfollowed', `You have unfollowed ${user.username}`);
        // Update follower count
        if (stats) {
          setStats({
            ...stats,
            followerCount: Math.max(0, stats.followerCount - 1),
          });
        }
      } else {
        await UserService.followUser(user.id);
        setIsFollowing(true);
        toast.success('Following', `You are now following ${user.username}`);
        // Update follower count
        if (stats) {
          setStats({
            ...stats,
            followerCount: stats.followerCount + 1,
          });
        }
      }
    } catch (err) {
      console.error('Failed to toggle follow:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to update follow status';
      setFollowError(errorMessage);
      toast.error('Follow action failed', errorMessage);
    } finally {
      setIsFollowLoading(false);
    }
  };

  // Toggle notifications
  const toggleNotifications = async () => {
    if (!user?.id || !isFollowing) return;

    try {
      setIsNotificationLoading(true);
      const newNotifyState = !notifyOnPosts;
      const result = await UserService.toggleFollowNotifications(user.id, newNotifyState);
      setNotifyOnPosts(result.notifyOnPosts);
      toast.success(
        result.notifyOnPosts ? 'Notifications enabled' : 'Notifications disabled',
        result.notifyOnPosts
          ? `You'll be notified when ${user.username} posts`
          : `Notifications disabled for ${user.username}`
      );
    } catch (err) {
      console.error('Failed to toggle notifications:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to toggle notifications';
      toast.error('Notification toggle failed', errorMessage);
    } finally {
      setIsNotificationLoading(false);
    }
  };

  const refresh = () => {
    // Trigger re-fetch by updating a dependency
    setIsLoading(true);
    setIsLoadingStats(true);
  };

  return {
    user,
    stats,
    isLoading,
    isLoadingStats,
    error,
    statsError,
    isFollowing,
    isFollowLoading,
    followError,
    notifyOnPosts,
    isNotificationLoading,
    toggleFollow,
    toggleNotifications,
    refresh,
  };
}
