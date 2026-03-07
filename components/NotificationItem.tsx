/**
 * Notification Item Component
 *
 * Individual notification card with actions
 */

'use client';

import { formatDistanceToNow } from '@/lib/utils/formatting';
import { type Notification } from '@/lib/types/notification.types';
import { CheckCheck, Trash2 } from 'lucide-react';
import { NotificationAvatar } from './notifications/NotificationAvatar';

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
  return (
    <div
      className={`group relative border border-base-300 rounded-xl p-2.5 shadow-lg hover:bg-base-200 transition-all duration-200 cursor-pointer ${
        !notification.isRead ? 'bg-primary/5' : ''
      }`}
      onClick={() => onClick(notification)}
    >
      <div className="flex gap-3">
        {/* Sender Avatar with Icon Badge */}
        <NotificationAvatar sender={notification.sender} notificationType={notification.type} />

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
