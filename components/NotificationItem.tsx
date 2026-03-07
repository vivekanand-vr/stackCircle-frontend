/**
 * Notification Item Component
 *
 * Individual notification card with actions
 */

'use client';

import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import { formatDistanceToNow } from '@/lib/utils/formatting';
import { NotificationType, type Notification } from '@/lib/types/notification.types';
import {
  Bell,
  Heart,
  MessageSquare,
  UserPlus,
  Reply,
  CheckCheck,
  Trash2,
  Megaphone,
} from 'lucide-react';

interface NotificationItemProps {
  notification: Notification;
  onClick: (notification: Notification) => void;
  onMarkAsRead: (notificationId: string) => void;
  onDelete: (notificationId: string) => void;
}

export function NotificationItem({
  notification,
  onClick,
  onMarkAsRead,
  onDelete,
}: NotificationItemProps) {
  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.FOLLOW:
        return <UserPlus className="h-3 w-3 text-blue-500" />;
      case NotificationType.POST_LIKE:
        return <Heart className="h-3 w-3 text-red-500 fill-red-500" />;
      case NotificationType.POST_COMMENT:
        return <MessageSquare className="h-3 w-3 text-green-500" />;
      case NotificationType.COMMENT_REPLY:
        return <Reply className="h-3 w-3 text-purple-500" />;
      case NotificationType.COMMENT_LIKE:
        return <Heart className="h-3 w-3 text-pink-500 fill-pink-500" />;
      case NotificationType.SYSTEM_ANNOUNCEMENT:
        return <Megaphone className="h-3 w-3 text-primary" />;
      default:
        return <Bell className="h-3 w-3 text-gray-500" />;
    }
  };

  return (
    <div
      className={`group relative border border-base-300 rounded-xl p-2.5 shadow-lg hover:bg-base-200 transition-all duration-200 cursor-pointer ${
        !notification.isRead ? 'bg-primary/5' : ''
      }`}
      onClick={() => onClick(notification)}
    >
      <div className="flex gap-3">
        {/* Sender Avatar with Icon Badge */}
        <div className="relative shrink-0">
          {getImageUrl(notification.sender.profileImage) ? (
            <img
              src={getImageUrl(notification.sender.profileImage)!}
              alt={notification.sender.username}
              className="w-10 h-10 rounded-full object-cover border border-base-300"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary/20 to-secondary/20 text-primary flex items-center justify-center text-sm font-semibold border border-base-300">
              {getInitials(
                notification.sender.firstName,
                notification.sender.lastName,
                notification.sender.username
              )}
            </div>
          )}
          {/* Notification Type Icon Badge */}
          <div className="absolute rounded-full bottom-0 right-0 p-1 bg-base-100 shadow-md">
            {getNotificationIcon(notification.type)}
          </div>
        </div>

        {/* Notification Content */}
        <div className="flex-1 min-w-0 space-y-0.5">
          {/* Message Text */}
          <div className="flex items-start gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-sm leading-snug">
                <span className="font-semibold text-base-content">
                  {notification.sender.firstName && notification.sender.lastName
                    ? `${notification.sender.firstName} ${notification.sender.lastName}`
                    : notification.sender.username}
                </span>{' '}
                <span className="text-base-content/70 line-clamp-1">{notification.message}</span>
              </p>
            </div>
            {!notification.isRead && (
              <div className="shrink-0 w-2 h-2 bg-info rounded-full mt-0.5" />
            )}
          </div>
          {/* Post/Comment Preview */}
          {/* {notification.post && (
            <div className="bg-base-200/70 px-2 py-1 rounded-md">
              <p className="text-xs text-base-content/60 line-clamp-1">{notification.post.title}</p>
            </div>
          )} */}
          {/* Footer with time and actions */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] text-base-content/50">
              {formatDistanceToNow(notification.createdAt)}
            </p>

            {/* Quick Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {!notification.isRead && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMarkAsRead(notification.id);
                  }}
                  className="p-1 hover:bg-primary/10 rounded transition-colors group/btn"
                  title="Mark as read"
                  aria-label="Mark as read"
                >
                  <CheckCheck className="h-4 w-4 text-base-content/60 group-hover/btn:text-primary" />
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(notification.id);
                }}
                className="p-1 hover:bg-error/10 rounded transition-colors group/btn"
                title="Delete"
                aria-label="Delete notification"
              >
                <Trash2 className="h-4 w-4 text-base-content/60 group-hover/btn:text-error" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
