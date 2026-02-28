/**
 * useNotifications Hook
 *
 * Manages notification state, fetching, and operations
 */

import { useState, useEffect, useCallback } from 'react';
import { useNotificationSocket } from '@/lib/context/NotificationContext';
import { NotificationService } from '@/lib/api/services/notification.service';
import { NOTIFICATION_POLLING_CONFIG } from '@/config/env';
import type { Notification } from '@/lib/types/notification.types';
import { toast } from '@/lib/utils/toast';

export interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  currentPage: number;
  totalPages: number;
  hasFetched: boolean;
  fetchNotifications: () => Promise<void>;
  loadMore: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  deleteAllRead: () => Promise<void>;
  refreshUnreadCount: () => Promise<void>;
}

export function useNotifications(): UseNotificationsReturn {
  const {
    unreadCount,
    setUnreadCount,
    onNotificationReceived,
    offNotificationReceived,
    isConnected: isSocketConnected,
    isEnabled: isSocketEnabled,
  } = useNotificationSocket();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  /**
   * Fetch notifications
   */
  const fetchNotifications = useCallback(async (page = 1) => {
    try {
      if (page === 1) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }
      setError(null);

      const response = await NotificationService.getNotifications({
        page,
        limit: 20,
      });

      if (page === 1) {
        setNotifications(response.notifications);
      } else {
        setNotifications((prev) => [...prev, ...response.notifications]);
      }

      setCurrentPage(response.pagination.page);
      setTotalPages(response.pagination.totalPages);
      setHasMore(response.pagination.hasNext);
      setHasFetched(true); // Mark as fetched
    } catch (err: any) {
      console.error('Failed to fetch notifications:', err);
      setError(err.message || 'Failed to load notifications');
      toast.error('Failed to load notifications');
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, []);

  /**
   * Load more notifications
   */
  const loadMore = useCallback(async () => {
    if (!hasMore || isLoadingMore) return;
    await fetchNotifications(currentPage + 1);
  }, [hasMore, isLoadingMore, currentPage, fetchNotifications]);

  /**
   * Refresh unread count
   */
  const refreshUnreadCount = useCallback(async () => {
    try {
      const count = await NotificationService.getUnreadCount();
      setUnreadCount(count);
    } catch (err) {
      console.error('Failed to fetch unread count:', err);
    }
  }, [setUnreadCount]);

  /**
   * Mark a notification as read
   */
  const markAsRead = useCallback(
    async (notificationId: string) => {
      try {
        await NotificationService.markAsRead(notificationId);

        // Update local state
        setNotifications((prev) =>
          prev.map((notif) =>
            notif.id === notificationId
              ? { ...notif, isRead: true, readAt: new Date().toISOString() }
              : notif
          )
        );

        // Decrement unread count
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch (err: any) {
        console.error('Failed to mark notification as read:', err);
        toast.error('Failed to mark notification as read');
      }
    },
    [setUnreadCount]
  );

  /**
   * Mark all notifications as read
   */
  const markAllAsRead = useCallback(async () => {
    try {
      const result = await NotificationService.markAllAsRead();

      // Update local state - mark all as read
      setNotifications((prev) =>
        prev.map((notif) => ({
          ...notif,
          isRead: true,
          readAt: new Date().toISOString(),
        }))
      );

      // Reset unread count
      setUnreadCount(0);

      toast.success(`${result.updatedCount} notification(s) marked as read`);
    } catch (err: any) {
      console.error('Failed to mark all as read:', err);
      toast.error('Failed to mark all as read');
    }
  }, [setUnreadCount]);

  /**
   * Delete a notification
   */
  const deleteNotification = useCallback(
    async (notificationId: string) => {
      try {
        await NotificationService.deleteNotification(notificationId);

        // Find if the deleted notification was unread
        const deletedNotification = notifications.find((n) => n.id === notificationId);
        const wasUnread = deletedNotification && !deletedNotification.isRead;

        // Remove from local state
        setNotifications((prev) => prev.filter((notif) => notif.id !== notificationId));

        // Decrement unread count if it was unread
        if (wasUnread) {
          setUnreadCount((prev) => Math.max(0, prev - 1));
        }

        toast.success('Notification deleted');
      } catch (err: any) {
        console.error('Failed to delete notification:', err);
        toast.error('Failed to delete notification');
      }
    },
    [notifications, setUnreadCount]
  );

  /**
   * Delete all read notifications
   */
  const deleteAllRead = useCallback(async () => {
    try {
      const result = await NotificationService.deleteAllRead();

      // Remove read notifications from local state
      setNotifications((prev) => prev.filter((notif) => !notif.isRead));

      toast.success(`${result.deletedCount} notification(s) deleted`);
    } catch (err: any) {
      console.error('Failed to delete read notifications:', err);
      toast.error('Failed to delete read notifications');
    }
  }, []);

  /**
   * Handle real-time notifications
   */
  useEffect(() => {
    const handleNewNotification = (notification: Notification) => {
      // Add to the beginning of the list
      setNotifications((prev) => [notification, ...prev]);

      // Show toast notification
      toast.info(
        `New notification: ${notification.sender.firstName} ${notification.sender.lastName} ${notification.message}`
      );
    };

    onNotificationReceived(handleNewNotification);

    return () => {
      offNotificationReceived(handleNewNotification);
    };
  }, [onNotificationReceived, offNotificationReceived]);

  /**
   * Smart Polling for Unread Count
   * - Only polls when WebSocket is disabled or disconnected
   * - Pauses when tab is hidden (Page Visibility API)
   * - Refetches when tab becomes visible
   * - Configurable via NOTIFICATION_POLLING_CONFIG
   */
  useEffect(() => {
    // Check if polling is enabled
    if (!NOTIFICATION_POLLING_CONFIG.ENABLED) {
      return;
    }

    // Don't poll if WebSocket is connected and working
    if (isSocketEnabled && isSocketConnected) return;

    let intervalId: NodeJS.Timeout | null = null;

    // Poll function
    const poll = () => refreshUnreadCount();

    // Start polling
    const startPolling = () => {
      if (intervalId) return; // Already polling
      poll(); // Initial fetch
      intervalId = setInterval(poll, NOTIFICATION_POLLING_CONFIG.INTERVAL);
    };

    // Stop polling
    const stopPolling = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    // Handle tab visibility changes
    const handleVisibilityChange = () => {
      if (!NOTIFICATION_POLLING_CONFIG.PAUSE_WHEN_HIDDEN) return;

      if (document.hidden) {
        stopPolling();
      } else {
        if (NOTIFICATION_POLLING_CONFIG.REFETCH_ON_VISIBLE) {
          poll(); // Immediate fetch
        }
        startPolling();
      }
    };

    // Start polling immediately
    startPolling();

    // Listen for visibility changes
    if (NOTIFICATION_POLLING_CONFIG.PAUSE_WHEN_HIDDEN) {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    // Cleanup
    return () => {
      stopPolling();
      if (NOTIFICATION_POLLING_CONFIG.PAUSE_WHEN_HIDDEN) {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, [isSocketEnabled, isSocketConnected, refreshUnreadCount]);

  /**
   * Initial fetch - only fetch unread count, not notifications
   * Notifications will be fetched when dropdown is opened
   */
  useEffect(() => {
    refreshUnreadCount();
  }, [refreshUnreadCount]);

  return {
    notifications,
    unreadCount,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    currentPage,
    totalPages,
    hasFetched,
    fetchNotifications: () => fetchNotifications(1),
    loadMore,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllRead,
    refreshUnreadCount,
  };
}
