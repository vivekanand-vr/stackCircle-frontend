/**
 * Notification-related TypeScript Types
 */

export enum NotificationType {
  FOLLOW = 'FOLLOW',
  POST_LIKE = 'POST_LIKE',
  POST_COMMENT = 'POST_COMMENT',
  COMMENT_REPLY = 'COMMENT_REPLY',
  COMMENT_LIKE = 'COMMENT_LIKE',
  SYSTEM_ANNOUNCEMENT = 'SYSTEM_ANNOUNCEMENT',
}

export interface NotificationSender {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  profileImage?: string | null;
}

export interface NotificationPost {
  id: string;
  title: string;
  slug: string;
}

export interface NotificationComment {
  id: string;
  content: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  sender: NotificationSender;
  post?: NotificationPost | null;
  comment?: NotificationComment | null;
  createdAt: string;
  readAt?: string | null;
}

export interface NotificationResponse {
  notifications: Notification[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface UnreadCountResponse {
  count: number;
}
