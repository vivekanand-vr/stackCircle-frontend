/**
 * Notification Service
 *
 * Handles notification-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';
import type {
  Notification,
  NotificationResponse,
  UnreadCountResponse,
  NotificationType,
} from '@/lib/types/notification.types';

export interface GetNotificationsParams {
  page?: number;
  limit?: number;
  isRead?: boolean;
  type?: NotificationType;
}

export const NotificationService = {
  /**
   * Get paginated list of notifications
   * Endpoint: GET /notifications
   */
  async getNotifications(params?: GetNotificationsParams): Promise<NotificationResponse> {
    const response = await apiClient.get<ApiResponse<NotificationResponse>>(
      API_ENDPOINTS.NOTIFICATIONS.BASE,
      { params }
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch notifications');
  },

  /**
   * Get unread notifications count
   * Endpoint: GET /notifications/unread-count
   */
  async getUnreadCount(): Promise<number> {
    const response = await apiClient.get<ApiResponse<UnreadCountResponse>>(
      API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT
    );

    if (response.data.success && response.data.data) {
      return response.data.data.count;
    }

    throw new Error(response.data.message || 'Failed to fetch unread count');
  },

  /**
   * Mark a notification as read
   * Endpoint: PATCH /notifications/:id/read
   */
  async markAsRead(notificationId: string): Promise<Notification> {
    const response = await apiClient.patch<ApiResponse<{ notification: Notification }>>(
      API_ENDPOINTS.NOTIFICATIONS.READ(notificationId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data.notification;
    }

    throw new Error(response.data.message || 'Failed to mark notification as read');
  },

  /**
   * Mark all notifications as read
   * Endpoint: PATCH /notifications/read-all
   */
  async markAllAsRead(): Promise<{ updatedCount: number }> {
    const response = await apiClient.patch<ApiResponse<{ updatedCount: number }>>(
      API_ENDPOINTS.NOTIFICATIONS.READ_ALL
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to mark all notifications as read');
  },

  /**
   * Delete a notification
   * Endpoint: DELETE /notifications/:id
   */
  async deleteNotification(notificationId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse>(
      API_ENDPOINTS.NOTIFICATIONS.BY_ID(notificationId)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete notification');
    }
  },

  /**
   * Delete all read notifications
   * Endpoint: DELETE /notifications/read
   */
  async deleteAllRead(): Promise<{ deletedCount: number }> {
    const response = await apiClient.delete<ApiResponse<{ deletedCount: number }>>(
      `${API_ENDPOINTS.NOTIFICATIONS.BASE}/read`
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to delete read notifications');
  },

  /**
   * Create system announcement (system users only)
   * Endpoint: POST /notifications/system-announcement
   */
  async createSystemAnnouncement(message: string): Promise<{ sentCount: number }> {
    const response = await apiClient.post<ApiResponse<{ sentCount: number }>>(
      `${API_ENDPOINTS.NOTIFICATIONS.BASE}/system-announcement`,
      { message }
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to create system announcement');
  },
};
